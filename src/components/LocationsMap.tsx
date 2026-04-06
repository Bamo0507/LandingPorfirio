import { useState, useRef, useEffect } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import { locations, type Location } from "../data/locations";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GEO_URL =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const BLUE = "#4A9EFF";
const NAVY = "#192330";

export default function LocationsMap() {
  const [hovered, setHovered] = useState<Location | null>(null);
  const [cardHovered, setCardHovered] = useState(false);
  const [search, setSearch] = useState("");
  const carouselRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const rafRef = useRef<number>(0);

  // Auto-scroll: always active, resets on search change
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    // Reset scroll position when filter changes
    el.scrollLeft = 0;

    let pos = 0;
    const speed = 0.5;

    const tick = () => {
      if (!pausedRef.current && el) {
        pos += speed;
        if (pos >= el.scrollWidth / 2) pos = 0;
        el.scrollLeft = pos;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [search]); // re-run when search changes

  // GSAP: stagger dots in on scroll
  useEffect(() => {
    // Wait a tick for react-simple-maps to render the SVG circles
    const timeout = setTimeout(() => {
      const dots = document.querySelectorAll(".location-dot");
      if (!dots.length) return;

      gsap.set(dots, { opacity: 0, scale: 0, transformOrigin: "center center", transformBox: "fill-box" });

      ScrollTrigger.create({
        trigger: "#sucursales",
        start: "top 65%",
        once: true,
        onEnter: () => {
          gsap.to(dots, {
            opacity: 0.85,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.7)",
            stagger: { amount: 1.2, from: "random" },
          });
        },
      });
    }, 600);

    return () => {
      clearTimeout(timeout);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const filtered = search.trim()
    ? locations.filter(
        (l) =>
          l.name.toLowerCase().includes(search.toLowerCase()) ||
          l.state.toLowerCase().includes(search.toLowerCase()) ||
          l.country.toLowerCase().includes(search.toLowerCase())
      )
    : locations;

  return (
    <section id="sucursales" style={{ background: NAVY, padding: "64px 0 48px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 11,
          letterSpacing: "0.32em",
          color: BLUE,
          textTransform: "uppercase",
          margin: "0 0 12px",
        }}>
          — Nuestras Sucursales —
        </p>
        <h2 style={{
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(36px, 4vw, 56px)",
          letterSpacing: "-0.02em",
          color: "#FAFAF5",
          margin: "0 0 12px",
          lineHeight: 1,
        }}>
          Encuéntranos
        </h2>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 15,
          color: "rgba(230,218,203,0.65)",
          margin: 0,
        }}>
          Más de 170 puntos de venta en México y el mundo.
        </p>
      </div>

      {/* Search */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div style={{
          position: "relative",
          width: "min(420px, 90vw)",
        }}>
          <svg
            style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", opacity: 0.5 }}
            width="16" height="16" viewBox="0 0 16 16" fill="none"
          >
            <circle cx="7" cy="7" r="5" stroke={BLUE} strokeWidth="1.5"/>
            <path d="M11 11l3 3" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Buscar sucursal o ciudad..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "12px 16px 12px 42px",
              background: "rgba(255,255,255,0.05)",
              border: `1px solid rgba(74,158,255,0.25)`,
              borderRadius: 100,
              color: "#FAFAF5",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>
      </div>

      {/* Map */}
      <div style={{ position: "relative", width: "100%", maxWidth: 1200, margin: "0 auto" }}>
        <ComposableMap
          projection="geoNaturalEarth1"
          projectionConfig={{ scale: 153, center: [0, 20] }}
          width={800}
          height={400}
          style={{ width: "100%", height: "auto" }}
        >
          <defs>
            <pattern id="dots" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.9" fill="rgba(250,250,245,0.52)" />
            </pattern>
            <filter id="neon-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.5" result="blur1" />
              <feGaussianBlur stdDeviation="5" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="url(#dots)"
                  stroke="none"
                  style={{
                    default: { outline: "none" },
                    hover: { outline: "none" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {/* Non-hovered dots — hidden when hovering a carousel card */}
          {!cardHovered && filtered.filter((loc) => hovered?.name !== loc.name).map((loc) => (
            <Marker
              key={`${loc.name}-${loc.lat}`}
              coordinates={[loc.lng, loc.lat]}
              onMouseEnter={() => setHovered(loc)}
              onMouseLeave={() => setHovered(null)}
            >
              <circle
                r={4}
                fill={BLUE}
                opacity={0.75}
                className="location-dot"
                style={{ cursor: "pointer" }}
              />
            </Marker>
          ))}

          {/* Hovered dot rendered last — always on top */}
          {hovered && filtered.find((loc) => loc.name === hovered.name) && (
            <Marker
              key={`hovered-${hovered.name}`}
              coordinates={[hovered.lng, hovered.lat]}
              onMouseEnter={() => setHovered(hovered)}
              onMouseLeave={() => setHovered(null)}
            >
              <circle r={12} fill="#00EAFF" opacity={0.15} filter="url(#neon-glow)" />
              <circle r={5} fill="#00EAFF" opacity={1} filter="url(#neon-glow)" style={{ cursor: "pointer" }} />
            </Marker>
          )}
        </ComposableMap>

        {/* Tooltip */}
        {hovered && (
          <div style={{
            position: "absolute",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(20,32,44,0.94)",
            backdropFilter: "blur(16px)",
            border: `1px solid rgba(74,158,255,0.3)`,
            borderRadius: 14,
            padding: "16px 22px",
            minWidth: 240,
            textAlign: "center",
            pointerEvents: "none",
          }}>
            <p style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 700,
              fontSize: 15,
              color: "#FAFAF5",
              margin: "0 0 2px",
            }}>
              {hovered.name}
            </p>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 11,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: BLUE,
              margin: "0 0 10px",
            }}>
              {hovered.state} · {hovered.country}
            </p>

            {/* Divider */}
            <div style={{ borderTop: "1px solid rgba(74,158,255,0.12)", margin: "0 0 10px" }} />

            {/* Hours */}
            <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
              <div style={{ textAlign: "left" }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(230,218,203,0.45)", margin: "0 0 3px" }}>
                  Lun – Vie
                </p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, color: "#FAFAF5", margin: 0 }}>
                  {hovered.hoursWeekday}
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(230,218,203,0.45)", margin: "0 0 3px" }}>
                  Sáb – Dom
                </p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, color: "#FAFAF5", margin: 0 }}>
                  {hovered.hoursWeekend}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Carousel — auto-scrolls, pauses on hover */}
      <div
        ref={carouselRef}
        style={{
          overflowX: "hidden",
          paddingLeft: search.trim() ? 24 : "max(24px, calc((100vw - 1200px) / 2))",
          paddingRight: search.trim() ? 24 : 0,
          paddingBottom: 8,
          marginTop: 20,
          display: "flex",
          justifyContent: search.trim() ? "center" : "flex-start",
          flexWrap: search.trim() ? "wrap" : "nowrap",
          gap: 12,
          scrollbarWidth: "none",
        }}
      >
        {(search.trim() ? filtered : [...filtered, ...filtered]).map((loc, i) => (
          <div
            key={`card-${loc.name}-${i}`}
            onMouseEnter={() => { pausedRef.current = true; setHovered(loc); setCardHovered(true); }}
            onMouseLeave={() => { pausedRef.current = false; setHovered(null); setCardHovered(false); }}
            style={{
              flexShrink: 0,
              width: 210,
              background: hovered?.name === loc.name
                ? "rgba(74,158,255,0.08)"
                : "rgba(255,255,255,0.04)",
              border: `1px solid ${hovered?.name === loc.name ? "rgba(74,158,255,0.35)" : "rgba(74,158,255,0.12)"}`,
              borderRadius: 12,
              padding: "16px",
              cursor: "pointer",
              transition: "background 200ms ease, border-color 200ms ease",
            }}
          >
            {/* Name */}
            <p style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 700,
              fontSize: 15,
              color: "#FAFAF5",
              margin: "0 0 3px",
              letterSpacing: "-0.01em",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}>
              {loc.name}
            </p>
            {/* State */}
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 10,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: BLUE,
              opacity: 0.75,
              margin: "0 0 8px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}>
              {loc.state}
            </p>

            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              color: "rgba(230,218,203,0.6)",
              margin: 0,
              lineHeight: 1.4,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical" as const,
              overflow: "hidden",
            }}>
              {loc.address}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

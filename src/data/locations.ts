export interface Location {
  name: string;
  state: string;
  country: string;
  address: string;
  lat: number;
  lng: number;
  isNew?: boolean;
  hoursWeekday: string;
  hoursWeekend: string;
}

export const locations: Location[] = [
  // ── Ciudad de México ──────────────────────────
  { name: "Bucareli",                lat: 19.432, lng: -99.156, state: "Ciudad de México", country: "México", address: "Bucareli 35",                     hoursWeekday: "8:00 – 22:00", hoursWeekend: "9:00 – 23:00" },
  { name: "Cibeles",                 lat: 19.398, lng: -99.171, state: "Ciudad de México", country: "México", address: "Av. Insurgentes Sur 216",          hoursWeekday: "8:00 – 22:00", hoursWeekend: "8:00 – 23:00" },
  { name: "Cobre",                   lat: 19.420, lng: -99.145, state: "Ciudad de México", country: "México", address: "Cobre 19",                         hoursWeekday: "9:00 – 21:00", hoursWeekend: "9:00 – 22:00", isNew: true },
  { name: "Dr. Lavista",             lat: 19.405, lng: -99.160, state: "Ciudad de México", country: "México", address: "Dr. Lavista 106",                  hoursWeekday: "8:30 – 21:30", hoursWeekend: "9:00 – 22:00" },
  { name: "Escandón",                lat: 19.410, lng: -99.178, state: "Ciudad de México", country: "México", address: "Astrónomos 62 Local C",            hoursWeekday: "9:00 – 21:00", hoursWeekend: "9:00 – 22:30" },
  { name: "Galerías Insurgentes",    lat: 19.390, lng: -99.165, state: "Ciudad de México", country: "México", address: "Oso 51",                           hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Izazaga",                 lat: 19.426, lng: -99.140, state: "Ciudad de México", country: "México", address: "José María Izazaga 35",            hoursWeekday: "8:00 – 21:00", hoursWeekend: "8:00 – 22:00" },
  { name: "La Raza",                 lat: 19.465, lng: -99.145, state: "Ciudad de México", country: "México", address: "Tollan 68 Local 4",                hoursWeekday: "9:00 – 21:00", hoursWeekend: "9:00 – 22:00" },
  { name: "Monumento a la Revolución", lat: 19.440, lng: -99.153, state: "Ciudad de México", country: "México", address: "Ezequiel Montes 87",            hoursWeekday: "8:00 – 22:00", hoursWeekend: "8:00 – 23:00" },
  { name: "Portales",                lat: 19.380, lng: -99.150, state: "Ciudad de México", country: "México", address: "Eje 7A Sur 173",                   hoursWeekday: "9:00 – 21:30", hoursWeekend: "9:00 – 22:30" },
  { name: "Roma Sur",                lat: 19.405, lng: -99.163, state: "Ciudad de México", country: "México", address: "Campeche 174",                     hoursWeekday: "8:30 – 22:00", hoursWeekend: "8:30 – 23:00" },
  { name: "Torre Diana",             lat: 19.430, lng: -99.175, state: "Ciudad de México", country: "México", address: "C. Río Lerma 323",                 hoursWeekday: "8:00 – 21:00", hoursWeekend: "9:00 – 21:00" },
  { name: "Torre Mexicana",          lat: 19.395, lng: -99.155, state: "Ciudad de México", country: "México", address: "Eje 4 Sur 535",                    hoursWeekday: "8:00 – 21:00", hoursWeekend: "9:00 – 22:00" },
  { name: "Nueva Carpa Geodésica",   lat: 19.360, lng: -99.172, state: "Ciudad de México", country: "México", address: "Av. Insurgentes 2135",             hoursWeekday: "9:00 – 22:00", hoursWeekend: "9:00 – 23:00", isNew: true },
  { name: "Fórum Buenavista",        lat: 19.450, lng: -99.150, state: "Ciudad de México", country: "México", address: "Eje 1 Nte. 259",                   hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Patio Revolución",        lat: 19.355, lng: -99.188, state: "Ciudad de México", country: "México", address: "Av. Revolución 1817",              hoursWeekday: "9:00 – 21:30", hoursWeekend: "9:00 – 22:30" },
  // ── Estado de México ──────────────────────────
  { name: "Galerías Perinorte",      lat: 19.551, lng: -99.081, state: "Estado de México", country: "México", address: "Hacienda de Sierra Vieja 2",      hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Galerías Toluca",         lat: 19.292, lng: -99.653, state: "Estado de México", country: "México", address: "Av. Primero de Mayo 1700",         hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Galerías Metepec",        lat: 19.250, lng: -99.620, state: "Estado de México", country: "México", address: "Blvrd Toluca Metepec 400 Nte",     hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00", isNew: true },
  { name: "Centtral Interlomas",     lat: 19.402, lng: -99.285, state: "Estado de México", country: "México", address: "Blvd. Palmas Hills 1",             hoursWeekday: "10:00 – 21:30", hoursWeekend: "10:00 – 22:30", isNew: true },
  { name: "Multiplaza Aragón",       lat: 19.480, lng: -99.063, state: "Estado de México", country: "México", address: "Av. Carlos Hank González 120",     hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  // ── Nacional ──────────────────────────────────
  { name: "Central Guadalajara",     lat: 20.677, lng: -103.346, state: "Jalisco",          country: "México", address: "Carreta Zapotlanejo km 1.5",      hoursWeekday: "9:00 – 21:00",  hoursWeekend: "9:00 – 22:00" },
  { name: "Galerías Monterrey",      lat: 25.686, lng: -100.316, state: "Nuevo León",        country: "México", address: "Av Insurgentes 2500",             hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Explanada Puebla",        lat: 19.041, lng: -98.206,  state: "Puebla",            country: "México", address: "Ignacio Allende 2",               hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "El Refugio Querétaro",    lat: 20.593, lng: -100.390, state: "Querétaro",         country: "México", address: "Peña de Bernal 5167",             hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Patio Santa Fe",          lat: 19.367, lng: -99.259,  state: "Ciudad de México",  country: "México", address: "Prol. P.º de la Reforma 400",     hoursWeekday: "10:00 – 21:30", hoursWeekend: "10:00 – 22:30", isNew: true },
  { name: "Centro Mérida",           lat: 20.967, lng: -89.623,  state: "Yucatán",           country: "México", address: "C. 61 516",                       hoursWeekday: "9:00 – 22:00",  hoursWeekend: "9:00 – 23:00" },
  { name: "Explanada Pachuca",       lat: 20.117, lng: -98.734,  state: "Hidalgo",           country: "México", address: "Autopista México-Pachuca 6201",   hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Juan Zertuche BC",        lat: 32.506, lng: -117.028, state: "Baja California",   country: "México", address: "Blvd. Gral. Juan Zertuche 335",   hoursWeekday: "9:00 – 21:00",  hoursWeekend: "9:00 – 22:00" },
  { name: "Galerías Mall Sonora",    lat: 29.073, lng: -110.955, state: "Sonora",            country: "México", address: "Av Cultura 55 Ote",               hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00", isNew: true },
  { name: "Playa del Carmen",        lat: 20.630, lng: -87.080,  state: "Quintana Roo",      country: "México", address: "Quinta Avenida 119",              hoursWeekday: "9:00 – 23:00",  hoursWeekend: "9:00 – 00:00" },
  { name: "San Cristóbal de las Casas", lat: 16.736, lng: -92.637, state: "Chiapas",        country: "México", address: "Real de Guadalupe 37",             hoursWeekday: "9:00 – 21:00",  hoursWeekend: "9:00 – 22:00" },
  { name: "San Miguel de Allende",   lat: 20.915, lng: -100.745, state: "Guanajuato",        country: "México", address: "Relox 3",                         hoursWeekday: "9:00 – 22:00",  hoursWeekend: "9:00 – 23:00" },
  { name: "Costera Acapulco",        lat: 16.853, lng: -99.883,  state: "Guerrero",          country: "México", address: "Av Costera Miguel Alemán 125",    hoursWeekday: "9:00 – 23:00",  hoursWeekend: "9:00 – 00:00" },
  // ── Internacional ─────────────────────────────
  { name: "Mallplaza NQS",           lat: 4.627,  lng: -74.082,  state: "Bogotá",            country: "Colombia",     address: "Ave Cra 30 # 19",           hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Plaza Imperial",          lat: 4.750,  lng: -74.095,  state: "Bogotá",            country: "Colombia",     address: "Cra. 104 148-07",            hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Oakland Place Guatemala", lat: 14.601, lng: -90.506,  state: "Guatemala City",    country: "Guatemala",    address: "Diag. 6 13-01",              hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Plaza Varietá",           lat: 14.616, lng: -90.512,  state: "Guatemala City",    country: "Guatemala",    address: "Blv. Rafael Landivar Z.16",  hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "City Mall Tegucigalpa",   lat: 14.099, lng: -87.206,  state: "Tegucigalpa",       country: "Honduras",     address: "1 Calle Frente A Farmacia Kielsa", hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Unimall Honduras",        lat: 15.504, lng: -88.025,  state: "Honduras",          country: "Honduras",     address: "Blvr. Chorotega",            hoursWeekday: "10:00 – 20:00", hoursWeekend: "10:00 – 21:00" },
  { name: "Plaza Madero",            lat: 13.700, lng: -89.224,  state: "Santa Tecla",       country: "El Salvador",  address: "Boulevard Santa Elena #7",   hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Plaza New York Panamá",   lat: 8.994,  lng: -79.519,  state: "Panamá City",       country: "Panamá",       address: "C. 53 Este 1",               hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Mercado Gastronómico CR", lat: 9.994,  lng: -84.112,  state: "Heredia",           country: "Costa Rica",   address: "Av. 2, Heredia",             hoursWeekday: "9:00 – 21:00",  hoursWeekend: "9:00 – 22:00" },
  { name: "Woodlands TX",            lat: 30.158, lng: -95.504,  state: "Texas",             country: "Estados Unidos", address: "25750 Kuykendahl Rd suite e", hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
  { name: "Centro Vidére Guatemala", lat: 14.565, lng: -90.550,  state: "Guatemala City",    country: "Guatemala",    address: "Blvd. Vista Hermosa 19",     hoursWeekday: "10:00 – 21:00", hoursWeekend: "10:00 – 22:00" },
];

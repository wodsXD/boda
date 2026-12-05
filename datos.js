/* ====== EDITA AQUÍ ====== */
const BODA = {
  fecha: "12 · Dic · 2026",
  limite: "6 de diciembre",
  // URL de tu Apps Script (ver instrucciones). Mientras diga PEGA_AQUI, las confirmaciones no se guardan.
  api: "https://script.google.com/macros/s/AKfycbz7-lJQKe_phgmt43haxxX7si4qhZYuTDNPw3F0xIMu6TzUY77tXct_AhD_wQ8lkNA5/exec",
  ceremonia: { hora: "1:00 p. m.", lugar: "Parroquia El Convento", mapa: "https://maps.app.goo.gl/ruMhuEgQHidUgySV9" },
  recepcion: { hora: "3:00 p. m.", lugar: "Hortencias no. 9, en El Márquez", mapa: "https://maps.app.goo.gl/JX45nnmXtrpC9cFM6" },
  padrinos: ["Raúl Antonio Zaragoza Gutiérrez", "Alma Patricia Zaragoza Gutiérrez"]
};

// Formato: Nombre|lugares
const GUESTS = `Aurelia García|2
Héctor Zaragoza|3
Roque Zaragoza|3
Guillermo Zaragoza|2
Juan Zaragoza|3
David Zaragoza|2
Luis Zaragoza|2
Rodrigo Zaragoza|2
Adriana Zaragoza|4
Raúl Zaragoza|4
Comadre Blanca|5
Soledad Gutiérrez|2
Sanjuana Gutiérrez|3
Verónica Gutiérrez|1
Sarahí Gutiérrez|4
Yohana Gutiérrez|4
Karla Gutiérrez|3
Randy Gutiérrez|4
Irene Comadre|2
María Luz|4
Fátima|6
Rosa y Rubén|2
Comadre Juanita|7
Tito Zaragoza|4
Doctora Azel|4
Tío Luis y Laty|4
Fabiola Zaragoza|4
Alejandro Zaragoza|4
Martha Andrea|4
Silvia Comadre|2
Martha|2
Marcela Enrique|2
Panchito|2
Lulo Leyegui|2
Perita Canchola|3
Luz Ma.|2
Carlos y Mago|2
Madrina Remedios|2
Silvia|4
Daniel Zaragoza|2
Renata Zaragoza|2
Nancy|4
Roxy Zaragoza|3
Nena|2
Panchito - Jimena|2
Rodolfo Zaragoza|2 
Juanito Zaragoza|5
Comadre Maru|3
Lopita Zaragoza|2
Adriana Zaragoza Lte.|4
Alexa Zaragoza|2
Miguel Zaragoza|3`.split("\n").map(l => {
  const [nombre, p] = l.split("|");
  return { id: slug(nombre), nombre, pases: +p };
});
/* ========================= */

function slug(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

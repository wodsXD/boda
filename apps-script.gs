// Pega esto en Extensiones → Apps Script de una Google Sheet nueva.
const CLAVE = "HOLA123S"; // la que vas a escribir en admin.html

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let h = ss.getSheetByName("Respuestas");
  if (!h) { h = ss.insertSheet("Respuestas"); h.appendRow(["Fecha", "ID", "Invitado", "Asiste", "Personas", "Mensaje"]); }
  return h;
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  hoja_().appendRow([new Date(), d.id, d.nombre, d.asiste, d.personas, d.mensaje || ""]);
  return ContentService.createTextOutput("ok");
}

function doGet(e) {
  const out = ContentService.createTextOutput().setMimeType(ContentService.MimeType.JSON);
  if (e.parameter.key !== CLAVE) return out.setContent(JSON.stringify({ error: "clave" }));
  const filas = hoja_().getDataRange().getValues().slice(1).map(r => ({
    fecha: r[0], id: r[1], nombre: r[2], asiste: r[3], personas: r[4], mensaje: r[5]
  }));
  return out.setContent(JSON.stringify(filas));
}

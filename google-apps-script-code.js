/**
 * Código de Google Apps Script para recibir datos del formulario
 * 
 * INSTRUCCIONES:
 * 1. Ve a tu Google Sheet
 * 2. Haz clic en Extensiones → Apps Script
 * 3. Pega este código en el editor
 * 4. Guarda el proyecto
 * 5. Despliega como Aplicación Web (ver INSTRUCCIONES_GOOGLE_SHEETS.md)
 */

/**
 * Función para manejar peticiones GET (cuando alguien accede directamente a la URL)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      'result': 'success',
      'message': 'Google Apps Script está funcionando correctamente. Usa POST para enviar datos del formulario.',
      'timestamp': new Date().toISOString()
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Función para manejar peticiones POST (envío de datos del formulario)
 */
function doPost(e) {
  try {
    // Obtener la hoja activa
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Obtener los datos del formulario
    var nombreCompleto = e.parameter.nombreCompleto || '';
    var contacto = e.parameter.contacto || '';
    var correo = e.parameter.correo || '';
    var direccion = e.parameter.direccion || '';
    var fecha = e.parameter.fecha || new Date();
    
    // Validar que los campos requeridos no estén vacíos
    if (!nombreCompleto || !contacto || !correo || !direccion) {
      return ContentService
        .createTextOutput(JSON.stringify({
          'result': 'error',
          'message': 'Faltan campos requeridos'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Agregar una nueva fila con los datos
    sheet.appendRow([
      nombreCompleto,
      contacto,
      correo,
      direccion,
      fecha
    ]);
    
    // Retornar una respuesta exitosa
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'success',
        'message': 'Datos guardados correctamente'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // En caso de error, retornar el mensaje de error
    Logger.log('Error: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Función opcional para probar el script localmente
 * Puedes ejecutar esta función desde el editor para probar
 */
function testDoPost() {
  var mockEvent = {
    parameter: {
      nombreCompleto: 'Juan Pérez',
      contacto: '3001234567',
      correo: 'juan@ejemplo.com',
      direccion: 'Calle 123 #45-67',
      fecha: new Date().toLocaleString('es-CO')
    }
  };
  
  var result = doPost(mockEvent);
  Logger.log(result.getContent());
}


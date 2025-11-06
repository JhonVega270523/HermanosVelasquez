// Script para manejar el formulario de participación y envío a Google Sheets

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formParticipar');
    const btnEnviar = document.getElementById('btnEnviarFormulario');
    const btnTexto = document.getElementById('btnTexto');
    const btnSpinner = document.getElementById('btnSpinner');
    const mensajeResultado = document.getElementById('mensajeResultado');
    const modalElement = document.getElementById('modalParticipar');
    let modalParticipar = null;
    
    // Inicializar modal de Bootstrap si existe
    if (modalElement && typeof bootstrap !== 'undefined') {
        modalParticipar = new bootstrap.Modal(modalElement);
    }

    // Validar formulario antes de enviar
    if (form && btnEnviar) {
        btnEnviar.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Validar formulario
            if (!form.checkValidity()) {
                form.classList.add('was-validated');
                return;
            }

            // Obtener datos del formulario
            const formData = {
                nombreCompleto: document.getElementById('nombreCompleto').value.trim(),
                contacto: document.getElementById('contacto').value.trim(),
                correo: document.getElementById('correo').value.trim(),
                direccion: document.getElementById('direccion').value.trim(),
                fecha: new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' })
            };

            // Mostrar spinner
            btnEnviar.disabled = true;
            btnTexto.textContent = 'Enviando...';
            btnSpinner.classList.remove('d-none');
            mensajeResultado.classList.add('d-none');

            // URL de Google Apps Script para enviar los datos
            const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz0xQNv9Oh8b3dzYO6I7aHPvGgx1Bq2VZ07O4AsxLq-HzdBMhSmot44DqdfwrQ_Wmk9/exec';

            // Preparar datos para enviar (Google Apps Script espera datos como formulario)
            const formDataToSend = new FormData();
            formDataToSend.append('nombreCompleto', formData.nombreCompleto);
            formDataToSend.append('contacto', formData.contacto);
            formDataToSend.append('correo', formData.correo);
            formDataToSend.append('direccion', formData.direccion);
            formDataToSend.append('fecha', formData.fecha);

            // Enviar datos a Google Sheets usando FormData (método más compatible)
            fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                body: formDataToSend
            })
            .then(response => {
                if (response.ok || response.status === 0) {
                    // Éxito
                    mostrarMensaje('success', '✅ ¡Formulario enviado exitosamente! Pronto nos pondremos en contacto contigo.');
                    form.reset();
                    form.classList.remove('was-validated');
                    
                    // Cerrar modal después de 2 segundos
                    if (modalParticipar) {
                        setTimeout(() => {
                            modalParticipar.hide();
                        }, 2000);
                    }
                } else {
                    throw new Error('Error en la respuesta del servidor');
                }
            })
            .catch((error) => {
                console.error('Error:', error);
                mostrarMensaje('danger', '❌ Hubo un error al enviar el formulario. Por favor, inténtalo de nuevo o contáctanos directamente.');
            })
            .finally(() => {
                // Restaurar botón
                btnEnviar.disabled = false;
                btnTexto.textContent = 'Enviar';
                btnSpinner.classList.add('d-none');
            });
        });
    }

    // Función para mostrar mensajes
    function mostrarMensaje(tipo, mensaje) {
        mensajeResultado.className = 'alert alert-' + tipo;
        mensajeResultado.textContent = mensaje;
        mensajeResultado.classList.remove('d-none');
        
        // Hacer scroll al mensaje
        mensajeResultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Limpiar formulario al cerrar el modal
    if (modalElement) {
        modalElement.addEventListener('hidden.bs.modal', function() {
            if (form) {
                form.reset();
                form.classList.remove('was-validated');
            }
            if (mensajeResultado) {
                mensajeResultado.classList.add('d-none');
            }
            if (btnEnviar) {
                btnEnviar.disabled = false;
            }
            if (btnTexto) {
                btnTexto.textContent = 'Enviar';
            }
            if (btnSpinner) {
                btnSpinner.classList.add('d-none');
            }
        });
    }
});


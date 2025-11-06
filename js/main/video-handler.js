// ============================================
// VIDEO HANDLER - Manejo de previsualización de videos
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const videoCards = document.querySelectorAll('.video-card-wrapper');
    
    videoCards.forEach(function(wrapper) {
        const video = wrapper.querySelector('.video-ganadores');
        if (!video) return;
        
        // Obtener la imagen del poster desde el atributo o el background del wrapper
        let posterUrl = video.getAttribute('poster');
        
        // Si no hay poster en el atributo, intentar obtenerlo del estilo inline
        if (!posterUrl) {
            const bgImage = wrapper.style.backgroundImage;
            if (bgImage) {
                const match = bgImage.match(/url\(["']?([^"']+)["']?\)/);
                if (match) {
                    posterUrl = match[1];
                }
            }
        }
        
        // Establecer el fondo del wrapper y del ::before con el poster
        if (posterUrl) {
            wrapper.style.backgroundImage = `url('${posterUrl}')`;
            // Asegurar que el ::before también tenga la imagen
            const style = document.createElement('style');
            style.textContent = `
                .video-card-wrapper::before {
                    background-image: url('${posterUrl}') !important;
                }
            `;
            document.head.appendChild(style);
        }
        
        // Marcar como cargando inicialmente
        wrapper.classList.add('video-loading');
        
        // Cuando el video carga sus metadatos, mostrar el primer frame
        video.addEventListener('loadedmetadata', function() {
            // Ir al primer frame (0 segundos)
            video.currentTime = 0.1; // Pequeño offset para asegurar que se muestre el frame
            wrapper.classList.remove('video-loading');
        });
        
        video.addEventListener('loadeddata', function() {
            wrapper.classList.remove('video-loading');
        });
        
        video.addEventListener('canplay', function() {
            wrapper.classList.remove('video-loading');
            // Asegurar que el video muestre el primer frame
            if (video.paused && video.currentTime === 0) {
                video.currentTime = 0.1;
            }
        });
        
        // Función para actualizar el estado del video
        function updateVideoState() {
            if (video.paused && video.currentTime === 0) {
                wrapper.classList.remove('video-playing');
                // Asegurar que se muestre el primer frame
                if (video.readyState >= 2) {
                    video.currentTime = 0.1;
                }
            } else if (!video.paused) {
                wrapper.classList.add('video-playing');
            }
        }
        
        // Ocultar el overlay cuando el video se reproduce
        video.addEventListener('play', function() {
            wrapper.classList.add('video-playing');
            wrapper.classList.remove('video-loading');
        });
        
        video.addEventListener('playing', function() {
            wrapper.classList.add('video-playing');
            wrapper.classList.remove('video-loading');
        });
        
        video.addEventListener('pause', function() {
            wrapper.classList.remove('video-playing');
            // Si vuelve al inicio, mostrar el primer frame
            if (video.currentTime === 0 || video.currentTime < 0.5) {
                video.currentTime = 0.1;
            }
        });
        
        video.addEventListener('ended', function() {
            wrapper.classList.remove('video-playing');
            // Volver al primer frame cuando termina
            video.currentTime = 0.1;
        });
        
        video.addEventListener('loadstart', function() {
            wrapper.classList.add('video-loading');
            wrapper.classList.remove('video-playing');
        });
        
        // Permitir clicks en el área del video para reproducir
        wrapper.addEventListener('click', function(e) {
            // Si se hace click en el wrapper (no en los controles), reproducir el video
            if (e.target === wrapper || e.target === wrapper.querySelector('::before')) {
                if (video.paused) {
                    video.play();
                }
            }
        });
        
        // Verificar estado inicial
        if (video.readyState >= 2) {
            video.currentTime = 0.1;
            wrapper.classList.remove('video-loading');
        }
        
        updateVideoState();
        
        // Verificar periódicamente el estado del video
        setInterval(function() {
            updateVideoState();
        }, 100);
    });
});


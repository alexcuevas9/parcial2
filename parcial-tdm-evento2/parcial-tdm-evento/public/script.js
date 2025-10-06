// Espera a que todo el contenido del DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {

    // Selecciona todas las secciones que tienen la clase 'hidden'
    const sections = document.querySelectorAll('.hidden');

    // Configuración del Intersection Observer
    // Esta API moderna es muy eficiente para detectar visibilidad de elementos
    const observerOptions = {
        root: null, // El viewport del navegador
        threshold: 0.1 // Se activa cuando el 10% del elemento es visible
    };

    // Crea una nueva instancia del observador
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Si el elemento está intersectando (visible en la pantalla)
            if (entry.isIntersecting) {
                // Añade la clase 'show' para activar la animación CSS
                entry.target.classList.add('show');
                // Deja de observar este elemento para que la animación no se repita
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Itera sobre cada sección y le dice al observador que la vigile
    sections.forEach(section => {
        observer.observe(section);
    });
});
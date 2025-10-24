/* ===============================================================
   SCRIPT PARA SCROLL SUAVE (SMOOTH SCROLL)
   Esto hace que al hacer clic en un enlace del menú,
   la página se deslice suavemente a la sección en lugar de saltar.
   =============================================================== */

document.addEventListener('DOMContentLoaded', function () {

    // 1. Selecciona todos los enlaces del menú que empiezan con '#'
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    // 2. Itera sobre cada enlace
    navLinks.forEach(anchor => {

        // 3. Añade un "escuchador de clics" a cada uno
        anchor.addEventListener('click', function (e) {

            // 4. Previene el comportamiento por defecto (el salto brusco)
            e.preventDefault();

            // 5. Obtiene el ID de la sección (ej: "#servicios")
            const targetId = this.getAttribute('href');

            // 6. Selecciona el elemento de la sección en el HTML
            const targetElement = document.querySelector(targetId);

            // 7. Calcula la posición del elemento, restando la altura del nav
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.offsetTop - navHeight;

            // 8. Desliza la ventana a esa posición
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth' // ¡La magia del scroll suave!
            });
        });
    });

    // Bonus: Scroll suave también para el logo y el botón "Conversemos"
    // (Cualquier enlace con href="#id" que queramos animar)
    const extraLinks = document.querySelectorAll('.logo, .cta-button');

    extraLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });

});
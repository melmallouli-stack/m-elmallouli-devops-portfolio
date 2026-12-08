// Script spécifique à la page d'accueil
document.addEventListener('DOMContentLoaded', function() {
    // Animation des logos
    const toolItems = document.querySelectorAll('.tool-item, .category-tool');
    toolItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';

        setTimeout(() => {
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // Logo animation
    const logo = document.getElementById('main-logo');
    const hexagon = document.getElementById('hexagon');

    if (logo && hexagon) {
        logo.addEventListener('mouseenter', function() {
            hexagon.style.transform = 'rotate(15deg) scale(1.1)';
            hexagon.style.transition = 'transform 0.3s ease';
        });

        logo.addEventListener('mouseleave', function() {
            hexagon.style.transform = 'rotate(0deg) scale(1)';
        });

        // Animation pulsante
        setInterval(() => {
            hexagon.classList.add('logo-pulse');
            setTimeout(() => {
                hexagon.classList.remove('logo-pulse');
                setTimeout(() => {
                    hexagon.classList.add('logo-pulse');
                }, 100);
            }, 500);
        }, 3000);
    }
});

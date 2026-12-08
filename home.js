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

    // Rotation des mots-clés sous le H1
    const rotator = document.getElementById('roleRotator');
    if (rotator) {
        const words = ['CI/CD', 'Kubernetes', 'Cloud Native', 'Terraform', 'Ansible', "Coordination d'équipes"];
        let wordIndex = 0;

        setInterval(() => {
            rotator.classList.add('fading');
            setTimeout(() => {
                wordIndex = (wordIndex + 1) % words.length;
                rotator.textContent = words[wordIndex];
            }, 200);
            setTimeout(() => {
                rotator.classList.remove('fading');
            }, 400);
        }, 2600);
    }

    // Compteur animé pour le bandeau de statistiques
    const statNumbers = document.querySelectorAll('.stat-number');

    if (statNumbers.length) {
        const animateCount = (el) => {
            const target = parseInt(el.getAttribute('data-count'), 10) || 0;
            const duration = 1500;
            const start = performance.now();

            const step = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.round(eased * target);
                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    el.textContent = target;
                }
            };

            requestAnimationFrame(step);
        };

        const statsObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        statNumbers.forEach(el => statsObserver.observe(el));
    }
});

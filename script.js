// script.js - Gestion des animations et interactions avec logo animé

document.addEventListener('DOMContentLoaded', function() {
    // Animation des éléments au défilement
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    document.querySelectorAll('.service-card, .projet-card, .astuce-card').forEach(card => {
        observer.observe(card);
    });
    
    // Année dynamique dans le footer
    document.querySelectorAll('#current-year').forEach(el => {
        el.textContent = new Date().getFullYear();
    });
    
    // Navigation mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
    
    // Fermer le menu en cliquant sur un lien
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    });
    
    // Smooth scroll pour les ancres
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Effet de chargement pour les boutons de soumission
    const submitButtons = document.querySelectorAll('button[type="submit"]');
    
    submitButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (!this.form.checkValidity()) return;
            
            const originalText = this.innerHTML;
            this.innerHTML = '<span class="loading"></span> Traitement...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 2000);
        });
    });
    
    // Animation du logo hexagon
    const animateLogo = () => {
        const logo = document.getElementById('main-logo');
        const hexagon = document.getElementById('hexagon');
        
        if (!logo || !hexagon) return;
        
        // Effet au survol
        logo.addEventListener('mouseenter', () => {
            hexagon.style.transform = 'rotate(15deg) scale(1.1)';
        });
        
        logo.addEventListener('mouseleave', () => {
            hexagon.style.transform = 'rotate(0deg) scale(1)';
        });
        
        // Animation pulsante toutes les 3 secondes
        setInterval(() => {
            hexagon.style.filter = 'drop-shadow(0 0 6px rgba(139, 92, 246, 0.5))';
            setTimeout(() => {
                hexagon.style.filter = 'drop-shadow(0 0 2px rgba(37, 99, 235, 0.3))';
            }, 500);
        }, 3000);
    };
    
    // Initialiser l'animation du logo
    animateLogo();
    
    // Prévenir le clic droit sur le logo (optionnel)
    const mainLogo = document.getElementById('main-logo');
    if (mainLogo) {
        mainLogo.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            alert('Logo protégé - M.ELMALLOULI © 2024');
        });
    }
});
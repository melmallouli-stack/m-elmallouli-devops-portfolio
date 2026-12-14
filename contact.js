// Script spécifique à la page Contact
document.addEventListener('DOMContentLoaded', function() {
    // Année actuelle dans le footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // FAQ Toggle
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            faqItem.classList.toggle('active');
        });
    });

    // Gestion du formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            // Récupération des valeurs du formulaire
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const company = document.getElementById('company').value || 'Non spécifiée';
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Validation basique
            if (!name || !email || !subject || !message) {
                alert('Veuillez remplir tous les champs obligatoires (*)');
                return;
            }

            // Création du lien mailto (solution Free.fr compatible)
            const subjectText = {
                'consulting': 'Demande de consulting DevOps',
                'mission': 'Proposition de mission freelance',
                'collaboration': 'Demande de collaboration',
                'training': 'Demande de formation/coaching',
                'technical': 'Question technique',
                'other': 'Autre demande'
            }[subject] || 'Contact depuis https://melmallouli-stack.github.io/m-elmallouli-devops-portfolio/index.html';

            const body = `Bonjour Mohamed,

Je vous contacte via votre site web https://melmallouli-stack.github.io/m-elmallouli-devops-portfolio/index.html :

Nom : ${name}
Email : ${email}
Entreprise : ${company}
Sujet : ${subjectText}

Message :
${message}

---
Ce message a été envoyé depuis le formulaire de contact de votre site web.`;

            // Encodage pour mailto
            const mailtoLink = `mailto:m.elmallouli@outlook.com?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(body)}`;

            // Ouverture du client mail
            window.location.href = mailtoLink;

            // Message de confirmation
            setTimeout(() => {
                alert(`Merci ${name} !\n\nVotre message a été préparé dans votre client email.\nIl ne reste plus qu'à l'envoyer pour me contacter directement.`);

                // Réinitialisation du formulaire (optionnel)
                contactForm.reset();
            }, 500);
        });
    }

    // Animation des éléments au chargement
    const contactItems = document.querySelectorAll('.contact-info-item, .meta-card, .faq-item');
    contactItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // Smooth scroll pour les ancres
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Détection du sujet pour pré-remplir le sujet si présent dans l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const subjectParam = urlParams.get('subject');
    if (subjectParam && document.getElementById('subject')) {
        const subjectSelect = document.getElementById('subject');
        const option = Array.from(subjectSelect.options).find(opt => opt.value === subjectParam);
        if (option) {
            subjectSelect.value = subjectParam;
        }
    }
});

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
    document.querySelectorAll('.service-card, .projet-card, .astuce-card, .tool-category, .cert-badge, .process-step, .stat-item, .cv-card').forEach(card => {
        observer.observe(card);
    });

    // Barre de progression de lecture + bouton retour en haut (sur toutes les pages)
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Retour en haut de page');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTop);

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const navbarEl = document.querySelector('.navbar');

    const onScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = progress + '%';

        backToTop.classList.toggle('visible', scrollTop > 500);

        if (navbarEl) {
            navbarEl.classList.toggle('scrolled', scrollTop > 40);
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    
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

    // ---- Assistant IA (widget de chat) ----
    // Remplacer par l'URL du Worker Cloudflare une fois déployé (voir cloudflare-worker/README.md).
    const CHAT_API_URL = 'https://REMPLACER-PAR-VOTRE-WORKER.workers.dev';
    const chatHistory = [];

    const chatWidget = document.createElement('div');
    chatWidget.className = 'chat-widget';
    chatWidget.innerHTML = `
        <button class="chat-toggle" id="chatToggle" aria-label="Ouvrir l'assistant">
            <i class="fas fa-comment-dots"></i>
        </button>
        <div class="chat-panel" id="chatPanel" aria-hidden="true">
            <div class="chat-header">
                <div class="chat-header-info">
                    <span class="chat-avatar"><i class="fas fa-robot"></i></span>
                    <div>
                        <strong>Assistant de Mohamed</strong>
                        <span class="chat-status"><span class="chat-status-dot"></span>En ligne</span>
                    </div>
                </div>
                <button class="chat-close" id="chatClose" aria-label="Fermer l'assistant"><i class="fas fa-times"></i></button>
            </div>
            <div class="chat-messages" id="chatMessages">
                <div class="chat-bubble chat-bubble-bot">Bonjour ! Je peux répondre à vos questions sur le profil de Mohamed (compétences, disponibilité, contact...). Que voulez-vous savoir ?</div>
            </div>
            <div class="chat-suggestions" id="chatSuggestions">
                <button type="button" data-q="Quelles sont tes compétences principales ?">Compétences</button>
                <button type="button" data-q="Es-tu disponible pour une mission ?">Disponibilité</button>
                <button type="button" data-q="Comment te contacter ?">Contact</button>
            </div>
            <form class="chat-input-form" id="chatForm">
                <input type="text" id="chatInput" placeholder="Posez votre question..." maxlength="500" autocomplete="off" required>
                <button type="submit" aria-label="Envoyer"><i class="fas fa-paper-plane"></i></button>
            </form>
        </div>
    `;
    document.body.appendChild(chatWidget);

    const chatToggle = document.getElementById('chatToggle');
    const chatPanel = document.getElementById('chatPanel');
    const chatClose = document.getElementById('chatClose');
    const chatMessages = document.getElementById('chatMessages');
    const chatForm = document.getElementById('chatForm');
    const chatInput = document.getElementById('chatInput');
    const chatSuggestions = document.getElementById('chatSuggestions');

    const openChat = () => {
        chatPanel.classList.add('open');
        chatPanel.setAttribute('aria-hidden', 'false');
        chatToggle.classList.add('chat-open');
        chatInput.focus();
    };

    const closeChat = () => {
        chatPanel.classList.remove('open');
        chatPanel.setAttribute('aria-hidden', 'true');
        chatToggle.classList.remove('chat-open');
    };

    chatToggle.addEventListener('click', () => {
        if (chatPanel.classList.contains('open')) {
            closeChat();
        } else {
            openChat();
        }
    });

    chatClose.addEventListener('click', closeChat);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && chatPanel.classList.contains('open')) closeChat();
    });

    function appendChatBubble(text, role) {
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble chat-bubble-' + (role === 'user' ? 'user' : 'bot');
        bubble.textContent = text;
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return bubble;
    }

    function showChatTyping() {
        const typing = document.createElement('div');
        typing.className = 'chat-bubble chat-bubble-bot chat-typing';
        typing.id = 'chatTyping';
        typing.innerHTML = '<span></span><span></span><span></span>';
        chatMessages.appendChild(typing);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function hideChatTyping() {
        const typing = document.getElementById('chatTyping');
        if (typing) typing.remove();
    }

    async function sendChatMessage(text) {
        appendChatBubble(text, 'user');
        const historySoFar = chatHistory.slice();
        chatHistory.push({ role: 'user', content: text });
        chatInput.value = '';
        chatInput.disabled = true;
        showChatTyping();

        try {
            const res = await fetch(CHAT_API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text, history: historySoFar })
            });
            const data = await res.json().catch(() => ({}));
            hideChatTyping();

            if (!res.ok || !data.reply) {
                appendChatBubble(
                    data.error || "Désolé, une erreur est survenue. Réessayez plus tard, ou contactez directement Mohamed via la page Contact.",
                    'bot'
                );
                return;
            }

            appendChatBubble(data.reply, 'bot');
            chatHistory.push({ role: 'assistant', content: data.reply });
        } catch (err) {
            hideChatTyping();
            appendChatBubble(
                "Connexion impossible pour le moment. Vous pouvez contacter Mohamed directement via la page Contact.",
                'bot'
            );
        } finally {
            chatInput.disabled = false;
            chatInput.focus();
        }
    }

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (!text) return;
        sendChatMessage(text);
    });

    chatSuggestions.querySelectorAll('button[data-q]').forEach(btn => {
        btn.addEventListener('click', () => {
            sendChatMessage(btn.getAttribute('data-q'));
        });
    });
});
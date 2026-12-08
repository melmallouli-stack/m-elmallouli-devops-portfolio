// Script spécifique à la page Astuces
        document.addEventListener('DOMContentLoaded', function() {
            // Année actuelle dans le footer
            document.getElementById('current-year').textContent = new Date().getFullYear();
            
            // Filtrage des astuces
            const filterButtons = document.querySelectorAll('.filter-btn');
            const astuceCards = document.querySelectorAll('.astuce-card');
            
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Retirer la classe active de tous les boutons
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    
                    // Ajouter la classe active au bouton cliqué
                    this.classList.add('active');
                    
                    const filterValue = this.getAttribute('data-filter');
                    
                    // Filtrer les cartes
                    astuceCards.forEach(card => {
                        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                            card.style.display = 'flex';
                            setTimeout(() => {
                                card.style.opacity = '1';
                                card.style.transform = 'translateY(0)';
                            }, 100);
                        } else {
                            card.style.opacity = '0';
                            card.style.transform = 'translateY(20px)';
                            setTimeout(() => {
                                card.style.display = 'none';
                            }, 300);
                        }
                    });
                });
            });
            
            // Animation initiale des cartes
            astuceCards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100 * index);
            });

            // Modale de lecture des articles
            const modal = document.getElementById('astuceModal');
            const modalBody = document.getElementById('modalBody');
            const modalTitle = document.getElementById('modalTitle');
            const modalCategory = document.getElementById('modalCategory');
            const modalDate = document.getElementById('modalDate');
            const modalReadTime = document.getElementById('modalReadTime');

            function openAstuce(card) {
                const categoryEl = card.querySelector('.astuce-category');
                const dateEl = card.querySelector('.astuce-date');
                const readTimeEl = card.querySelector('.astuce-read-time');
                const fullEl = card.querySelector('.astuce-full');

                modalTitle.textContent = card.querySelector('.astuce-title').textContent;
                modalCategory.textContent = categoryEl.textContent;
                modalCategory.className = 'astuce-modal-category ' + categoryEl.className.replace('astuce-category', '').trim();
                modalDate.innerHTML = dateEl ? dateEl.innerHTML : '';
                modalReadTime.innerHTML = readTimeEl ? readTimeEl.innerHTML : '';
                modalBody.innerHTML = fullEl ? fullEl.innerHTML : '';

                modal.classList.add('open');
                modal.setAttribute('aria-hidden', 'false');
                document.body.classList.add('modal-open');
            }

            function closeAstuce() {
                modal.classList.remove('open');
                modal.setAttribute('aria-hidden', 'true');
                document.body.classList.remove('modal-open');
            }

            document.querySelectorAll('.astuce-read-more').forEach(btn => {
                btn.addEventListener('click', () => openAstuce(btn.closest('.astuce-card')));
            });

            document.querySelectorAll('[data-close-modal]').forEach(el => {
                el.addEventListener('click', closeAstuce);
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && modal.classList.contains('open')) closeAstuce();
            });
        });

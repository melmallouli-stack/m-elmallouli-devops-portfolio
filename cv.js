// Script spécifique à la page CV
        document.addEventListener('DOMContentLoaded', function() {
            // Animation progressive des cartes d'expérience
            const experienceItems = document.querySelectorAll('.experience-item');
            experienceItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 100 * index);
            });
            
            // Initial state
            experienceItems.forEach(item => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            });
            
            // Instructions d'impression améliorées
            const printBtns = document.querySelectorAll('.print-trigger');
            printBtns.forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    alert('💡 Astuces pour une impression parfaite :\n\n1. Choisissez "Enregistrer au format PDF"\n2. Cochez ✅ "Imprimer les arrière-plans"\n3. Décochez ❌ "En-têtes et pieds de page"\n4. Marges : "Aucune" ou "Minimum"\n5. Mise à l\'échelle : 100%\n\nLe CV est optimisé pour 2 pages maximum.');
                });
            });
        });

        // Optimisation pour impression
        document.addEventListener('DOMContentLoaded', function() {
            const printBtns = document.querySelectorAll('.print-trigger');
            printBtns.forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    // Appliquer des styles d'optimisation avant impression
                    optimizeForPrint();

                    setTimeout(() => {
                        window.print();
                        setTimeout(() => {
                            resetAfterPrint();
                        }, 100);
                    }, 100);
                });
            });
            
            function optimizeForPrint() {
                // Réduire temporairement les marges et espacements
                document.body.classList.add('printing');
                
                // Compacter les expériences
                const experienceItems = document.querySelectorAll('.experience-item');
                experienceItems.forEach(item => {
                    item.style.paddingBottom = '8px';
                    item.style.marginBottom = '8px';
                });
                
                // Réduire la taille des titres
                const cardTitles = document.querySelectorAll('.cv-card-title');
                cardTitles.forEach(title => {
                    title.style.fontSize = '1.1rem';
                    title.style.marginBottom = '10px';
                });
                
                // Réduire la taille des tags
                const tags = document.querySelectorAll('.skill-tag, .tech-tag');
                tags.forEach(tag => {
                    tag.style.padding = '2px 6px';
                    tag.style.fontSize = '0.7rem';
                    tag.style.margin = '1px';
                });
                
                // Réduire l'espacement dans la section combinée
                const combinedSection = document.querySelector('.combined-section');
                if (combinedSection) {
                    combinedSection.style.gap = '15px';
                }
                
                const sectionDividers = document.querySelectorAll('.section-divider');
                sectionDividers.forEach(divider => {
                    divider.style.margin = '10px 0';
                });
            }
            
            function resetAfterPrint() {
                document.body.classList.remove('printing');
            }
        });

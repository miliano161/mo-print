// ===== SCRIPT SPÉCIFIQUE PAGE OFFRES =====

document.addEventListener('DOMContentLoaded', function() {
    console.log('Page Offres chargée - MO Sublimation');
    
    // ===== COMPTE À REBOURS VENTE FLASH =====
    function updateFlashCountdown() {
        // Date de fin : maintenant + 48h
        const endTime = new Date();
        endTime.setHours(endTime.getHours() + 48);
        
        function update() {
            const now = new Date();
            const difference = endTime - now;
            
            if (difference <= 0) {
                // Vente flash terminée
                document.getElementById('days').textContent = '00';
                document.getElementById('hours').textContent = '00';
                document.getElementById('minutes').textContent = '00';
                document.getElementById('seconds').textContent = '00';
                
                // Changer le message
                const flashHeader = document.querySelector('.flash-header h3');
                if (flashHeader) {
                    flashHeader.innerHTML = '<i class="fas fa-hourglass-end"></i> VENTE FLASH TERMINÉE';
                }
                
                // Désactiver les boutons
                document.querySelectorAll('.offer-card.featured .btn').forEach(btn => {
                    btn.textContent = 'Offre expirée';
                    btn.classList.remove('btn-primary');
                    btn.classList.add('btn-secondary');
                    btn.style.opacity = '0.5';
                    btn.style.cursor = 'not-allowed';
                    btn.onclick = function(e) {
                        e.preventDefault();
                        alert('Cette offre flash est terminée. Consultez nos autres offres !');
                    };
                });
                
                return;
            }
            
            // Calculer le temps restant
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);
            
            // Mettre à jour l'affichage
            document.getElementById('days').textContent = days.toString().padStart(2, '0');
            document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
            document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
            document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        }
        
        // Mettre à jour toutes les secondes
        update();
        setInterval(update, 1000);
    }
    
    // ===== FONCTION COPIER CODE PROMO =====
    window.copyCoupon = function(code, button) {
        navigator.clipboard.writeText(code).then(() => {
            // Sauvegarder l'état original
            const originalHTML = button.innerHTML;
            const originalText = button.textContent.trim();
            
            // Changer l'apparence du bouton
            button.innerHTML = '<i class="fas fa-check"></i> Copié !';
            button.style.backgroundColor = 'var(--success-color)';
            button.style.color = 'var(--background-dark)';
            button.style.border = 'none';
            
            // Message de confirmation
            showNotification(`Code "${code}" copié ! Mentionnez-le lors de votre commande WhatsApp.`);
            
            // Suivi dans la console (pour analytics)
            console.log(`Code promo copié: ${code}`);
            
            // Restaurer après 2 secondes
            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.style.backgroundColor = '';
                button.style.color = '';
                button.style.border = '';
            }, 2000);
            
        }).catch(err => {
            console.error('Erreur copie: ', err);
            // Fallback pour vieux navigateurs
            const tempInput = document.createElement('input');
            tempInput.value = code;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            
            showNotification(`Code "${code}" copié dans le presse-papier !`);
        });
    };
    
    // ===== NOTIFICATION TEMPORAIRE =====
    function showNotification(message) {
        // Créer la notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        
        // Styles de la notification
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--success-color);
            color: var(--background-dark);
            padding: 1rem 1.5rem;
            border-radius: var(--border-radius);
            display: flex;
            align-items: center;
            gap: 0.75rem;
            z-index: 9999;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
            animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
            max-width: 350px;
            font-weight: 500;
        `;
        
        // Ajouter au body
        document.body.appendChild(notification);
        
        // Animation CSS
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes fadeOut {
                from {
                    opacity: 1;
                }
                to {
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
        
        // Supprimer après 3 secondes
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
            if (style.parentNode) {
                style.parentNode.removeChild(style);
            }
        }, 3000);
    }
    
    // ===== FORMULAIRE NEWSLETTER =====
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (!email || !isValidEmail(email)) {
                showNotification('Veuillez entrer une adresse email valide.');
                return;
            }
            
            // Simulation d'envoi
            console.log(`Inscription newsletter: ${email}`);
            
            // Message de succès
            showNotification(`Merci ! Vous êtes inscrit(e) avec: ${email}`);
            
            // WhatsApp follow-up optionnel
            const whatsappMessage = `Nouvelle inscription newsletter: ${email}`;
            const whatsappUrl = `https://wa.me/50941955178?text=${encodeURIComponent(whatsappMessage)}`;
            
            // Option: ouvrir WhatsApp (à activer si besoin)
            // window.open(whatsappUrl, '_blank');
            
            // Réinitialiser le formulaire
            emailInput.value = '';
            
            // Ajouter l'email au localStorage (simulation)
            try {
                const subscribers = JSON.parse(localStorage.getItem('mo_newsletter') || '[]');
                if (!subscribers.includes(email)) {
                    subscribers.push(email);
                    localStorage.setItem('mo_newsletter', JSON.stringify(subscribers));
                    console.log(`Total inscrits: ${subscribers.length}`);
                }
            } catch (err) {
                console.log('LocalStorage non disponible');
            }
        });
    }
    
    // ===== VALIDATION EMAIL =====
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // ===== ANIMATION DES CARTES AU SCROLL =====
    function animateCardsOnScroll() {
        const cards = document.querySelectorAll('.offer-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });
        
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(card);
        });
    }
    
    // ===== TRACKING DES CLICS SUR LES OFFRES =====
    function trackOfferClicks() {
        document.querySelectorAll('.offer-card a').forEach(link => {
            link.addEventListener('click', function(e) {
                const offerTitle = this.closest('.offer-card').querySelector('.offer-title').textContent;
                const couponElement = this.closest('.offer-card').querySelector('.coupon-code');
                const couponCode = couponElement ? couponElement.textContent : 'AUCUN';
                
                console.log(`Clic offre: ${offerTitle} | Code: ${couponCode}`);
                
                // Vous pouvez ajouter ici Google Analytics ou autre tracking
                // Exemple: gtag('event', 'offer_click', { offer: offerTitle, coupon: couponCode });
            });
        });
    }
    
    // ===== INITIALISATION =====
    updateFlashCountdown();
    animateCardsOnScroll();
    trackOfferClicks();
    
    // Mettre à jour l'année dans le footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    
    // Navigation active
    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});
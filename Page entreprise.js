// ===== SCRIPT SPÉCIFIQUE PAGE ENTREPRISES =====

document.addEventListener('DOMContentLoaded', function() {
    console.log('Page Entreprises chargée - MO Sublimation');
    
    // ===== TABS INTERACTIVES =====
    function initTabs() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabPanes = document.querySelectorAll('.tab-pane');
        
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const tabId = this.dataset.tab;
                
                // Retirer active de tous les boutons
                tabBtns.forEach(b => b.classList.remove('active'));
                // Ajouter active au bouton cliqué
                this.classList.add('active');
                
                // Cacher tous les panneaux
                tabPanes.forEach(pane => {
                    pane.classList.remove('active');
                });
                
                // Afficher le panneau correspondant
                const activePane = document.getElementById(tabId);
                if (activePane) {
                    activePane.classList.add('active');
                }
                
                // Tracking
                console.log(`Tab activé: ${tabId}`);
                // Ici vous pourriez ajouter Google Analytics
                // gtag('event', 'tab_click', { tab_name: tabId });
            });
        });
    }
    
    // ===== FORMULAIRE DEVIS ENTREPRISE =====
    function initDevisForm() {
        const form = document.getElementById('devis-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données
            const formData = {
                company: document.getElementById('company-name').value,
                contact: document.getElementById('contact-person').value,
                email: document.getElementById('company-email').value,
                phone: document.getElementById('company-phone').value,
                projectType: document.getElementById('project-type').value,
                details: document.getElementById('project-details').value,
                date: new Date().toISOString()
            };
            
            // Validation
            if (!formData.company || !formData.contact || !formData.email || !formData.phone || !formData.projectType || !formData.details) {
                showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
                return;
            }
            
            if (!isValidEmail(formData.email)) {
                showNotification('Veuillez entrer une adresse email valide.', 'error');
                return;
            }
            
            // Préparer le message WhatsApp
            const projectTypeText = {
                'marketing': 'Objets promotionnels',
                'uniforme': 'Uniformes d\'entreprise',
                'evenement': 'Événement corporatif',
                'cadeaux': 'Cadeaux d\'affaires',
                'autre': 'Autre projet'
            }[formData.projectType] || formData.projectType;
            
            const whatsappMessage = `📋 NOUVELLE DEMANDE DEVIS ENTREPRISE 📋%0A%0A` +
                `🏢 Entreprise: ${formData.company}%0A` +
                `👤 Contact: ${formData.contact}%0A` +
                `📧 Email: ${formData.email}%0A` +
                `📞 Téléphone: ${formData.phone}%0A` +
                `🎯 Type de projet: ${projectTypeText}%0A` +
                `📝 Détails:%0A${formData.details}%0A%0A` +
                `📅 Date: ${new Date().toLocaleDateString('fr-FR')}%0A` +
                `🕒 Heure: ${new Date().toLocaleTimeString('fr-FR')}`;
            
            // Ouvrir WhatsApp
            const whatsappUrl = `https://wa.me/50941955178?text=${encodeURIComponent(whatsappMessage)}`;
            window.open(whatsappUrl, '_blank');
            
            // Sauvegarder localement (simulation)
            saveDevisRequest(formData);
            
            // Message de confirmation
            showNotification('Demande envoyée ! Vous allez être redirigé vers WhatsApp.', 'success');
            
            // Réinitialiser le formulaire
            setTimeout(() => {
                form.reset();
            }, 1000);
        });
    }
    
    // ===== SAUVEGARDE LOCALE DES DEVIS =====
    function saveDevisRequest(data) {
        try {
            // Récupérer les demandes existantes
            const requests = JSON.parse(localStorage.getItem('mo_entreprise_devis') || '[]');
            
            // Ajouter la nouvelle demande
            requests.push({
                ...data,
                id: Date.now(),
                status: 'pending'
            });
            
            // Sauvegarder
            localStorage.setItem('mo_entreprise_devis', JSON.stringify(requests));
            
            console.log(`Demande de devis sauvegardée. Total: ${requests.length}`);
            
            // Mettre à jour le compteur dans l'interface (optionnel)
            updateDevisCounter(requests.length);
            
        } catch (error) {
            console.error('Erreur sauvegarde localStorage:', error);
        }
    }
    
    // ===== COMPTEUR DE DEVIS =====
    function updateDevisCounter(count) {
        // Optionnel: afficher le nombre de demandes traitées
        const counterElement = document.getElementById('devis-counter');
        if (counterElement) {
            counterElement.textContent = count;
        }
    }
    
    // ===== VALIDATION EMAIL =====
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // ===== NOTIFICATION =====
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = 'entreprise-notification';
        
        // Icône selon le type
        const icon = type === 'success' ? '✅' : 
                    type === 'error' ? '❌' : 
                    type === 'warning' ? '⚠️' : 'ℹ️';
        
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${icon}</span>
                <span class="notification-text">${message}</span>
            </div>
        `;
        
        // Styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? 'var(--success-color)' : 
                        type === 'error' ? '#ff4757' : 
                        'var(--primary-color)'};
            color: var(--background-dark);
            padding: 1rem 1.5rem;
            border-radius: var(--border-radius);
            z-index: 9999;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
            animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
            font-weight: 500;
            max-width: 350px;
        `;
        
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
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.75rem;
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(notification);
        
        // Supprimer après 3 secondes
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 3000);
    }
    
    // ===== ANIMATION DES STATISTIQUES =====
    function animateStats() {
        const stats = document.querySelectorAll('.stat-number');
        
        stats.forEach(stat => {
            const finalValue = parseInt(stat.textContent.replace('+', ''));
            const duration = 2000; // 2 secondes
            const step = finalValue / (duration / 16); // 60fps
            
            let current = 0;
            const timer = setInterval(() => {
                current += step;
                if (current >= finalValue) {
                    current = finalValue;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current) + (stat.textContent.includes('+') ? '+' : '');
            }, 16);
        });
    }
    
    // ===== TRACKING DES CLICS ENTREPRISE =====
    function trackEnterpriseClicks() {
        // Boutons WhatsApp spécifiques entreprises
        document.querySelectorAll('a[href*="whatsapp"]').forEach(link => {
            link.addEventListener('click', function() {
                const buttonText = this.textContent.trim();
                const context = this.closest('.solution-cta, .contact-urgence, .devis-benefits') ? 
                              'solution_entreprise' : 'contact_general';
                
                console.log(`Clic entreprise: ${buttonText} | Contexte: ${context}`);
                
                // Ici vous pourriez ajouter Google Analytics
                // gtag('event', 'whatsapp_click', { 
                //     button_text: buttonText,
                //     page: 'entreprises',
                //     context: context
                // });
            });
        });
        
        // Téléchargement brochure (simulé)
        document.querySelectorAll('a[href*="Brochure"]').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                showNotification('Brochure PDF bientôt disponible ! Nous vous l\'enverrons par email.', 'info');
                console.log('Demande brochure entreprise');
            });
        });
    }
    
    // ===== SCROLL ANIMATIONS =====
    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Animer les statistiques quand elles apparaissent
                    if (entry.target.classList.contains('entreprise-hero-content')) {
                        setTimeout(animateStats, 500);
                    }
                }
            });
        }, observerOptions);
        
        // Observer les éléments à animer
        document.querySelectorAll('.pourquoi-card, .client-card, .processus-step').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(el);
        });
    }
    
    // ===== COMPTEUR DE CLIENTS =====
    function loadClientCount() {
        // Simulation - dans la réalité, vous chargeriez depuis une API
        const clientCount = 50; // À remplacer par votre vrai nombre
        const clientElements = document.querySelectorAll('.client-stat .stat-value');
        
        if (clientElements.length > 0) {
            // Mettre à jour le premier élément de statistiques (50+)
            clientElements[0].textContent = clientCount + '+';
        }
    }
    
    // ===== INITIALISATION =====
    initTabs();
    initDevisForm();
    initScrollAnimations();
    trackEnterpriseClicks();
    loadClientCount();
    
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
    
    // Initialiser les animations
    setTimeout(() => {
        document.querySelectorAll('.pourquoi-card, .client-card, .processus-step').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }, 100);
});
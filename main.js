// ===== MAIN SCRIPT =====

// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== NAVIGATION MOBILE =====
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Fermer le menu en cliquant sur un lien
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
    
    // ===== NAVIGATION ACTIVE AU SCROLL =====
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function highlightNavLink() {
        let scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);
    
    // ===== ANIMATION AU SCROLL =====
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    document.querySelectorAll('.service-card, .product-card, .process-step').forEach(el => {
        observer.observe(el);
    });
    
    // ===== FORMULAIRE DE CONTACT =====
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données du formulaire
            const formData = new FormData(this);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const message = formData.get('message');
            
            // Créer le message WhatsApp
            const whatsappMessage = `Bonjour MO Sublimation,%0A%0AJe m'appelle *${name}*.%0ATéléphone: ${phone}%0A%0AMessage:%0A${message}%0A%0APouvez-vous me contacter pour discuter de mon projet?`;
            
            // Numéro WhatsApp (à remplacer par le vrai numéro)
            const phoneNumber = '50941955178';
            
            // Ouvrir WhatsApp
            window.open(`https://wa.me/${phoneNumber}?text=${whatsappMessage}`, '_blank');
            
            // Réinitialiser le formulaire
            this.reset();
            
            // Message de confirmation
            alert('Merci ! Vous allez être redirigé vers WhatsApp pour finaliser votre demande.');
        });
    }
    
    // ===== BOUTON WHATSAPP INTELLIGENT =====
    // Ajouter un événement aux boutons "Demander un devis"
    document.querySelectorAll('.btn-outline').forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.href.includes('whatsapp')) {
                // Récupérer le nom du produit depuis la carte
                const productName = this.closest('.product-card').querySelector('h3').textContent;
                
                // Modifier le message WhatsApp avec le produit
                const baseUrl = this.href.split('?text=')[0];
                const message = `Bonjour MO Sublimation, je suis intéressé par le produit : *${productName}*. Pouvez-vous me donner plus d'informations et un devis?`;
                const encodedMessage = encodeURIComponent(message);
                
                this.href = `${baseUrl}?text=${encodedMessage}`;
            }
        });
    });
    
    // ===== ANNÉE COURANTE DANS LE FOOTER =====
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // ===== ANIMATION DES PRODUITS FLOTTANTS =====
    const productIcons = document.querySelectorAll('.product-icon');
    productIcons.forEach(icon => {
        icon.style.animationDelay = icon.style.getPropertyValue('--delay');
    });
    
    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        } else {
            navbar.style.padding = '1rem 0';
            navbar.style.background = 'rgba(10, 10, 15, 0.9)';
        }
    });
    
    // ===== INITIALISATION =====
    // Activer la première section au chargement
    highlightNavLink();
    
    // Ajouter la classe pour les animations CSS
    document.body.classList.add('loaded');
});

// ===== FONCTION POUR GÉNÉRER UN DEVIS WHATSAPP =====
function generateWhatsAppQuote(productName, quantity = 1) {
    const phoneNumber = '50941955178'; // À remplacer
    const message = `Bonjour MO Sublimation,%0A%0AJe souhaite un devis pour:%0A*Produit:* ${productName}%0A*Quantité:* ${quantity}%0A%0APouvez-vous me contacter avec les détails et prix?`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}
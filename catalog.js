// ===== CATALOGUE SCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== NAVIGATION HORIZONTALE DES PRODUITS =====
    function initHorizontalScroll() {
        const productContainers = document.querySelectorAll('.products-container');
        
        productContainers.forEach(container => {
            const scrollContainer = container.querySelector('.products-scroll');
            const scrollLeftBtn = container.parentElement.querySelector('.scroll-left');
            const scrollRightBtn = container.parentElement.querySelector('.scroll-right');
            
            if (!scrollContainer || !scrollLeftBtn || !scrollRightBtn) return;
            
            const productWidth = 320; // Largeur approximative d'une carte
            const gap = 16; // Gap CSS en px
            const scrollAmount = productWidth + gap;
            
            // Bouton gauche
            scrollLeftBtn.addEventListener('click', () => {
                scrollContainer.scrollBy({
                    left: -scrollAmount,
                    behavior: 'smooth'
                });
            });
            
            // Bouton droit
            scrollRightBtn.addEventListener('click', () => {
                scrollContainer.scrollBy({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            });
            
            // Navigation au clavier
            container.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') {
                    scrollContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
                    e.preventDefault();
                } else if (e.key === 'ArrowRight') {
                    scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
                    e.preventDefault();
                }
            });
            
            // Gestion du scroll tactile (mobile)
            let isDown = false;
            let startX;
            let scrollLeft;
            
            container.addEventListener('mousedown', (e) => {
                isDown = true;
                startX = e.pageX - container.offsetLeft;
                scrollLeft = scrollContainer.scrollLeft;
            });
            
            container.addEventListener('mouseleave', () => {
                isDown = false;
            });
            
            container.addEventListener('mouseup', () => {
                isDown = false;
            });
            
            container.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - container.offsetLeft;
                const walk = (x - startX) * 2;
                scrollContainer.scrollLeft = scrollLeft - walk;
            });
            
            // Gestion du scroll pour mobile tactile
            let touchStartX = 0;
            let touchScrollLeft = 0;
            
            container.addEventListener('touchstart', (e) => {
                touchStartX = e.touches[0].pageX;
                touchScrollLeft = scrollContainer.scrollLeft;
            });
            
            container.addEventListener('touchmove', (e) => {
                if (!touchStartX) return;
                const touchX = e.touches[0].pageX;
                const walk = (touchX - touchStartX) * 2;
                scrollContainer.scrollLeft = touchScrollLeft - walk;
                e.preventDefault();
            });
            
            container.addEventListener('touchend', () => {
                touchStartX = 0;
            });
        });
    }
    
    // ===== NAVIGATION ACTIVE =====
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === 'catalogue.html') {
            link.classList.add('active');
        }
    });
    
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
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
    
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
                
                // Animation spécifique pour les sections
                if (entry.target.classList.contains('category-section')) {
                    const products = entry.target.querySelectorAll('.product-card-horizontal');
                    products.forEach((product, index) => {
                        setTimeout(() => {
                            product.style.opacity = '1';
                            product.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observer les sections catégories
    document.querySelectorAll('.category-section, .pack-card, .catalogue-cta').forEach(el => {
        observer.observe(el);
    });
    
    // ===== BOUTONS DEVIS INTELLIGENTS =====
    document.querySelectorAll('.btn-primary').forEach(button => {
        if (button.onclick && button.onclick.toString().includes('generateWhatsAppQuote')) {
            return;
        }
        
        button.addEventListener('click', function() {
            // Trouver le nom du produit le plus proche
            let productName = '';
            const card = this.closest('.product-card-horizontal, .pack-card');
            
            if (card) {
                const title = card.querySelector('h3');
                if (title) {
                    productName = title.textContent;
                }
            }
            
            if (productName) {
                generateWhatsAppQuote(productName);
            }
        });
    });
    
    // ===== NAVIGATION SMOOTH VERS SECTIONS =====
    document.querySelectorAll('.category-nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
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
    
    // ===== ANNÉE COURANTE DANS LE FOOTER =====
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // ===== INITIALISATION =====
    initHorizontalScroll();
    document.body.classList.add('loaded');
    
    // Animation initiale des produits
    setTimeout(() => {
        document.querySelectorAll('.product-card-horizontal').forEach((product, index) => {
            product.style.opacity = '0';
            product.style.transform = 'translateY(20px)';
            product.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            setTimeout(() => {
                product.style.opacity = '1';
                product.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 500);
});

// ===== FONCTION POUR GÉNÉRER UN DEVIS WHATSAPP =====
function generateWhatsAppQuote(productName, quantity = 1) {
    const phoneNumber = '50941955178';
    const message = `Bonjour MO Sublimation,%0A%0AJe souhaite un devis pour:%0A*Produit:* ${productName}%0A*Quantité:* ${quantity}%0A%0APouvez-vous me contacter avec les détails et prix?`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// ===== FONCTION POUR SCROLLER VERS UNE SECTION =====
function scrollToCategory(categoryId) {
    const element = document.getElementById(categoryId);
    if (element) {
        window.scrollTo({
            top: element.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// ===== FONCTION POUR AFFICHER PLUS DE DÉTAILS =====
function showProductDetails(productId, productName) {
    // Cette fonction peut être étendue pour afficher une modale
    const details = {
        'tshirt-basic': {
            title: 'T-shirt Basic - Détails Complets',
            description: 'T-shirt 100% polyester de haute qualité pour sublimation. Coupe standard, col rond, coutures renforcées.',
            features: [
                '100% polyester 150g/m²',
                'Tailles disponibles: XS, S, M, L, XL, 2XL, 3XL',
                'Couleurs: Blanc, Noir, Rouge, Bleu, Vert, Jaune, Rose, Gris',
                'Personnalisation recto et/ou verso',
                'Livraison standard: 3-5 jours ouvrables',
                'Minimum de commande: 1 pièce'
            ],
            care: 'Lavage à 30°C, repassage à basse température, pas de javel'
        }
        // Ajouter d'autres produits ici
    };
    
    if (details[productId]) {
        const product = details[productId];
        const modalContent = `
            <div class="product-modal">
                <h3>${product.title}</h3>
                <p>${product.description}</p>
                <h4>Caractéristiques:</h4>
                <ul>
                    ${product.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
                <h4>Entretien:</h4>
                <p>${product.care}</p>
                <button onclick="generateWhatsAppQuote('${productName}')" class="btn btn-primary">
                    <i class="fab fa-whatsapp"></i> Demander un devis
                </button>
            </div>
        `;
        
        // Créer et afficher la modale
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                ${modalContent}
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Fermer la modale
        modal.querySelector('.modal-close').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    } else {
        generateWhatsAppQuote(productName);
    }
}
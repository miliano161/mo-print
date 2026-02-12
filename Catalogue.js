// ===== CATALOGUE SCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== VARIABLES GLOBALES =====
    let currentFilter = 'all';
    let currentSort = 'popular';
    let currentView = 'grid';
    let currentPage = 1;
    
    // ===== FILTRAGE DES PRODUITS =====
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productItems = document.querySelectorAll('.product-item');
    const productsGrid = document.getElementById('products-grid');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Récupérer la catégorie à filtrer
            currentFilter = this.getAttribute('data-filter');
            
            // Filtrer les produits
            filterProducts();
        });
    });
    
    function filterProducts() {
        let visibleCount = 0;
        
        productItems.forEach(item => {
            const category = item.getAttribute('data-category');
            const shouldShow = currentFilter === 'all' || category === currentFilter;
            
            if (shouldShow) {
                item.style.display = 'flex';
                item.style.animation = 'fadeIn 0.5s ease';
                visibleCount++;
            } else {
                item.style.display = 'none';
            }
        });
        
        // Si aucun produit visible, afficher un message
        if (visibleCount === 0) {
            productsGrid.innerHTML = `
                <div class="no-products glass" style="grid-column: 1 / -1; text-align: center; padding: 4rem;">
                    <i class="fas fa-search" style="font-size: 3rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
                    <h3>Aucun produit trouvé</h3>
                    <p>Aucun produit ne correspond à cette catégorie pour le moment.</p>
                    <button class="filter-btn active" data-filter="all" style="margin-top: 1rem;">
                        Voir tous les produits
                    </button>
                </div>
            `;
            
            // Réattacher l'événement au bouton
            document.querySelector('.no-products .filter-btn').addEventListener('click', function() {
                location.reload();
            });
        }
    }
    
    // ===== TRI DES PRODUITS =====
    const sortSelect = document.getElementById('sort-by');
    
    sortSelect.addEventListener('change', function() {
        currentSort = this.value;
        sortProducts();
    });
    
    function sortProducts() {
        const items = Array.from(productItems).filter(item => item.style.display !== 'none');
        
        items.sort((a, b) => {
            switch(currentSort) {
                case 'name':
                    return a.querySelector('.product-title').textContent.localeCompare(
                        b.querySelector('.product-title').textContent
                    );
                    
                case 'price-low':
                    const priceA = parseInt(a.querySelector('.price-amount').textContent.replace(' HTG', '').replace(/\s/g, ''));
                    const priceB = parseInt(b.querySelector('.price-amount').textContent.replace(' HTG', '').replace(/\s/g, ''));
                    return priceA - priceB;
                    
                case 'price-high':
                    const priceC = parseInt(a.querySelector('.price-amount').textContent.replace(' HTG', '').replace(/\s/g, ''));
                    const priceD = parseInt(b.querySelector('.price-amount').textContent.replace(' HTG', '').replace(/\s/g, ''));
                    return priceD - priceC;
                    
                case 'new':
                    const isNewA = a.hasAttribute('data-new');
                    const isNewB = b.hasAttribute('data-new');
                    return isNewB - isNewA;
                    
                default: // popular
                    const isPopularA = a.hasAttribute('data-popular');
                    const isPopularB = b.hasAttribute('data-popular');
                    return isPopularB - isPopularA;
            }
        });
        
        // Réorganiser le DOM
        items.forEach(item => {
            productsGrid.appendChild(item);
        });
    }
    
    // ===== CHANGEMENT DE VUE (Grille/Liste) =====
    const viewButtons = document.querySelectorAll('.view-btn');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            viewButtons.forEach(btn => btn.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Changer la vue
            currentView = this.getAttribute('data-view');
            productsGrid.classList.toggle('list-view', currentView === 'list');
        });
    });
    
    // ===== MODAL DÉTAIL PRODUIT =====
    const quickViewButtons = document.querySelectorAll('.quick-view');
    const modal = document.getElementById('product-modal');
    const modalBody = document.querySelector('.modal-body');
    const modalClose = document.querySelector('.modal-close');
    
    // Données des produits (normalement viendraient d'une API)
    const productDetails = {
        1: {
            title: "T-shirt Sport Performance",
            description: "T-shirt 100% polyester de haute qualité, spécialement conçu pour la sublimation. Idéal pour les activités sportives, les événements d'entreprise ou les tenues d'équipe. Le tissu technique évacue l'humidité et offre un confort optimal.",
            features: [
                "100% polyester microfibre",
                "Qualité sublimation premium",
                "Toutes tailles disponibles (XS à 5XL)",
                "Couleurs disponibles: Blanc, Noir, Bleu, Rouge",
                "Lavable en machine à 30°C",
                "Séchage rapide"
            ],
            price: "750 HTG",
            minOrder: "10 unités",
            productionTime: "3-5 jours ouvrables",
            category: "T-shirts & Polos",
            popular: true,
            new: true
        },
        2: {
            title: "Tasse Céramique Premium",
            description: "Tasse en céramique de haute qualité avec finition brillante. Parfaite pour les cadeaux d'entreprise, les anniversaires ou les événements spéciaux. Personnalisation complète recto-verso.",
            features: [
                "Céramique de qualité supérieure",
                "Résiste jusqu'à 120°C",
                "Lavable au lave-vaisselle",
                "Capacité: 325ml",
                "Poignée ergonomique",
                "Emballage protecteur inclus"
            ],
            price: "500 HTG",
            minOrder: "5 unités",
            productionTime: "2-4 jours ouvrables",
            category: "Tasses & Gourdes",
            popular: true,
            new: false
        },
        // Ajouter les autres produits de la même manière...
    };
    
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            const product = productDetails[productId] || productDetails[1];
            
            // Remplir le modal avec les détails du produit
            modalBody.innerHTML = `
                <div class="product-modal-content">
                    <div class="modal-grid">
                        <div class="modal-image">
                            <div class="image-placeholder product-tshirt" style="height: 300px;">
                                <i class="fas fa-tshirt"></i>
                            </div>
                        </div>
                        <div class="modal-details">
                            <div class="modal-header">
                                <h2>${product.title}</h2>
                                <div class="modal-price">À partir de <strong>${product.price}</strong></div>
                            </div>
                            
                            <div class="modal-description">
                                <p>${product.description}</p>
                            </div>
                            
                            <div class="modal-features">
                                <h3><i class="fas fa-star"></i> Caractéristiques</h3>
                                <ul>
                                    ${product.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                                </ul>
                            </div>
                            
                            <div class="modal-specs">
                                <div class="spec-item">
                                    <i class="fas fa-tag"></i>
                                    <div>
                                        <strong>Catégorie</strong>
                                        <span>${product.category}</span>
                                    </div>
                                </div>
                                <div class="spec-item">
                                    <i class="fas fa-box"></i>
                                    <div>
                                        <strong>Commande minimum</strong>
                                        <span>${product.minOrder}</span>
                                    </div>
                                </div>
                                <div class="spec-item">
                                    <i class="fas fa-clock"></i>
                                    <div>
                                        <strong>Délai de production</strong>
                                        <span>${product.productionTime}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="modal-actions">
                                <a href="https://wa.me/509XXXXXXXXX?text=Bonjour,%20je%20suis%20intéressé%20par%20le%20produit:%20${encodeURIComponent(product.title)}.%20Pouvez-vous%20me%20donner%20un%20devis?" 
                                   class="btn btn-primary" target="_blank">
                                    <i class="fab fa-whatsapp"></i> Demander un devis
                                </a>
                                <button class="btn btn-secondary modal-close-btn">
                                    <i class="fas fa-times"></i> Fermer
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            // Afficher le modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Fermer le modal
            const closeModal = () => {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            };
            
            // Événements de fermeture
            modalClose.addEventListener('click', closeModal);
            modal.addEventListener('click', function(e) {
                if (e.target === this) closeModal();
            });
            
            // Fermer avec le bouton dans le modal
            modalBody.querySelector('.modal-close-btn')?.addEventListener('click', closeModal);
            
            // Fermer avec la touche Échap
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') closeModal();
            });
        });
    });
    
    // ===== BOUTONS DEVIS WHATSAPP =====
    const quoteButtons = document.querySelectorAll('.btn-quote');
    
    quoteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.getAttribute('data-product');
            const whatsappUrl = `https://wa.me/509XXXXXXXXX?text=${encodeURIComponent(`Bonjour MO Sublimation, je souhaite un devis pour le produit: ${productName}. Pouvez-vous me contacter avec les détails?`)}`;
            
            window.open(whatsappUrl, '_blank');
        });
    });
    
    // ===== PAGINATION =====
    const pageNumbers = document.querySelectorAll('.page-number');
    const paginationButtons = document.querySelectorAll('.pagination-btn');
    
    pageNumbers.forEach(number => {
        number.addEventListener('click', function() {
            if (this.classList.contains('active')) return;
            
            // Retirer la classe active de tous les numéros
            pageNumbers.forEach(n => n.classList.remove('active'));
            // Ajouter la classe active au numéro cliqué
            this.classList.add('active');
            
            // Changer de page (simulé)
            currentPage = parseInt(this.textContent);
            simulatePageChange();
        });
    });
    
    paginationButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.classList.contains('disabled')) return;
            
            const currentActive = document.querySelector('.page-number.active');
            let nextPage = currentPage;
            
            if (this.textContent.includes('Suivant')) {
                nextPage = Math.min(currentPage + 1, 8);
            } else {
                nextPage = Math.max(currentPage - 1, 1);
            }
            
            if (nextPage !== currentPage) {
                pageNumbers.forEach(n => n.classList.remove('active'));
                document.querySelectorAll('.page-number')[nextPage - 1]?.classList.add('active');
                currentPage = nextPage;
                simulatePageChange();
            }
        });
    });
    
    function simulatePageChange() {
        // Animation de transition de page
        productsGrid.style.opacity = '0.5';
        productsGrid.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            productsGrid.style.opacity = '1';
            // Ici, normalement on ferait un appel API pour charger les produits de la page
            console.log(`Chargement de la page ${currentPage}...`);
        }, 300);
    }
    
    // ===== FILTRE PAR URL =====
    function checkUrlFilter() {
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        
        if (category) {
            const matchingButton = document.querySelector(`.filter-btn[data-filter="${category}"]`);
            if (matchingButton) {
                matchingButton.click();
            }
        }
    }
    
    // Initialisation
    checkUrlFilter();
    
    // Ajouter des styles pour l'animation fadeIn
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
});
// ===== PAGE BLOG & ACTUALITÉS =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== DONNÉES DES ARTICLES =====
    
    const articles = [
        {
            id: 1,
            title: "Sublimation vs Sérigraphie : Quel procédé choisir en Haïti ?",
            excerpt: "Découvrez les différences clés entre ces deux techniques de personnalisation. Quel est le meilleur rapport qualité/prix pour votre projet ?",
            category: "tutoriel",
            date: "15 mars 2024",
            readTime: "5 min",
            views: 1245,
            comments: 24,
            badge: "tutoriel",
            featured: true
        },
        {
            id: 2,
            title: "5 Couleurs qui vendent en 2024 : Guide pour vos designs",
            excerpt: "Les couleurs influencent les décisions d'achat. Découvrez les palettes tendances cette année pour maximiser l'attrait de vos articles.",
            category: "conseil",
            date: "8 mars 2024",
            readTime: "4 min",
            views: 892,
            comments: 18,
            badge: "conseil",
            featured: true
        },
        {
            id: 3,
            title: "Nouveaux produits disponibles : Casquettes et gourdes premium",
            excerpt: "Nous élargissons notre catalogue avec deux nouvelles catégories d'articles. Découvrez nos casquettes ajustables et gourdes isothermes.",
            category: "actualite",
            date: "1 mars 2024",
            readTime: "3 min",
            views: 1543,
            comments: 42,
            badge: "actualite",
            featured: true
        },
        {
            id: 4,
            title: "Comment entretenir vos t-shirts sublimés ?",
            excerpt: "Guide complet pour prolonger la durée de vie de vos t-shirts personnalisés. Lavage, séchage et conservation optimaux.",
            category: "tutoriel",
            date: "22 février 2024",
            readTime: "6 min",
            views: 2154,
            comments: 31,
            badge: "tutoriel",
            featured: false
        },
        {
            id: 5,
            title: "5 façons d'économiser sur votre commande",
            excerpt: "Astuces et conseils pour optimiser votre budget de personnalisation sans sacrifier la qualité.",
            category: "conseil",
            date: "18 février 2024",
            readTime: "4 min",
            views: 1987,
            comments: 27,
            badge: "conseil",
            featured: false
        },
        {
            id: 6,
            title: "Organiser un événement réussi avec des articles personnalisés",
            excerpt: "Comment créer des souvenirs durables avec des goodies personnalisés pour vos événements d'entreprise ou privés.",
            category: "inspiration",
            date: "12 février 2024",
            readTime: "7 min",
            views: 1743,
            comments: 39,
            badge: "inspiration",
            featured: false
        },
        {
            id: 7,
            title: "Préparer vos fichiers pour la sublimation : Guide complet",
            excerpt: "Tout ce que vous devez savoir sur les formats, résolutions et exigences techniques pour des résultats parfaits.",
            category: "tutoriel",
            date: "5 février 2024",
            readTime: "8 min",
            views: 1621,
            comments: 22,
            badge: "tutoriel",
            featured: false
        },
        {
            id: 8,
            title: "Les tendances design pour le printemps 2024",
            excerpt: "Découvrez les motifs, typographies et styles qui seront populaires cette saison.",
            category: "inspiration",
            date: "28 janvier 2024",
            readTime: "5 min",
            views: 1432,
            comments: 19,
            badge: "inspiration",
            featured: false
        },
        {
            id: 9,
            title: "FAQ Sublimation : Réponses à vos questions fréquentes",
            excerpt: "Nous répondons aux questions les plus courantes sur le processus de sublimation.",
            category: "faq",
            date: "20 janvier 2024",
            readTime: "10 min",
            views: 1890,
            comments: 45,
            badge: "faq",
            featured: false
        },
        {
            id: 10,
            title: "Témoignage client : 500 t-shirts pour un séminaire d'entreprise",
            excerpt: "Retour d'expérience sur un projet de grande envergure réalisé pour une entreprise haïtienne.",
            category: "temoignage",
            date: "15 janvier 2024",
            readTime: "4 min",
            views: 1321,
            comments: 28,
            badge: "temoignage",
            featured: false
        }
    ];
    
    // ===== VARIABLES GLOBALES =====
    
    let currentCategory = 'tous';
    let currentPage = 1;
    const articlesPerPage = 6;
    let filteredArticles = [...articles];
    
    // ===== INITIALISATION =====
    
    function initBlog() {
        // Charger tous les articles
        loadArticles();
        
        // Initialiser les catégories
        initCategories();
        
        // Initialiser la recherche
        initSearch();
        
        // Initialiser la pagination
        initPagination();
        
        // Initialiser la newsletter
        initNewsletter();
        
        // Mettre à jour l'année
        updateCurrentYear();
        
        console.log('%c📰 MO Sublimation - Blog initialisé', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
    }
    
    // ===== CHARGEMENT DES ARTICLES =====
    
    function loadArticles() {
        const container = document.getElementById('articles-container');
        
        if (!container) return;
        
        // Filtrer les articles
        let articlesToShow = filteredArticles.filter(article => !article.featured);
        
        // Pagination
        const startIndex = (currentPage - 1) * articlesPerPage;
        const endIndex = startIndex + articlesPerPage;
        const paginatedArticles = articlesToShow.slice(startIndex, endIndex);
        
        // Générer le HTML
        container.innerHTML = paginatedArticles.map(article => `
            <article class="article-card glass" data-category="${article.category}">
                <div class="article-badge">
                    <span class="badge ${article.badge}">
                        <i class="fas fa-${getCategoryIcon(article.category)}"></i> 
                        ${getCategoryLabel(article.category)}
                    </span>
                </div>
                
                <div class="article-image">
                    <div class="image-placeholder">
                        <i class="fas fa-${getCategoryIcon(article.category)}"></i>
                    </div>
                </div>
                
                <div class="article-content">
                    <div class="article-meta">
                        <span class="date">
                            <i class="far fa-calendar"></i> ${article.date}
                        </span>
                        <span class="read-time">
                            <i class="far fa-clock"></i> ${article.readTime}
                        </span>
                    </div>
                    
                    <h3 class="article-title">
                        <a href="article-${article.id}.html">
                            ${article.title}
                        </a>
                    </h3>
                    
                    <p class="article-excerpt">
                        ${article.excerpt}
                    </p>
                    
                    <div class="article-footer">
                        <a href="article-${article.id}.html" class="btn-read">
                            Lire l'article <i class="fas fa-arrow-right"></i>
                        </a>
                        <div class="article-stats">
                            <span class="stat">
                                <i class="far fa-eye"></i> ${article.views.toLocaleString()}
                            </span>
                            <span class="stat">
                                <i class="far fa-comment"></i> ${article.comments}
                            </span>
                        </div>
                    </div>
                </div>
            </article>
        `).join('');
        
        // Mettre à jour la pagination
        updatePagination();
        
        // Animer les articles
        animateArticles();
    }
    
    function getCategoryIcon(category) {
        const icons = {
            'tutoriel': 'graduation-cap',
            'conseil': 'lightbulb',
            'actualite': 'bullhorn',
            'inspiration': 'palette',
            'faq': 'question-circle',
            'temoignage': 'star'
        };
        return icons[category] || 'newspaper';
    }
    
    function getCategoryLabel(category) {
        const labels = {
            'tutoriel': 'Tutoriel',
            'conseil': 'Conseil',
            'actualite': 'Actualité',
            'inspiration': 'Inspiration',
            'faq': 'FAQ',
            'temoignage': 'Témoignage'
        };
        return labels[category] || 'Article';
    }
    
    // ===== GESTION DES CATÉGORIES =====
    
    function initCategories() {
        const categoryButtons = document.querySelectorAll('.category-btn');
        
        categoryButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Mettre à jour les boutons actifs
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filtrer les articles
                const category = this.getAttribute('href').substring(1);
                currentCategory = category;
                currentPage = 1;
                
                if (category === 'tous') {
                    filteredArticles = [...articles];
                } else {
                    filteredArticles = articles.filter(article => 
                        article.category === category || 
                        article.badge === category
                    );
                }
                
                // Recharger les articles
                loadArticles();
                
                // Scroll vers les articles
                document.getElementById('articles-container').scrollIntoView({ 
                    behavior: 'smooth' 
                });
            });
        });
    }
    
    // ===== RECHERCHE =====
    
    function initSearch() {
        const searchInput = document.getElementById('blog-search');
        const searchButton = document.getElementById('search-button');
        
        if (!searchInput || !searchButton) return;
        
        // Recherche au clic
        searchButton.addEventListener('click', performSearch);
        
        // Recherche à la touche Entrée
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Recherche en temps réel (optionnel)
        // searchInput.addEventListener('input', performSearch);
    }
    
    function performSearch() {
        const searchTerm = document.getElementById('blog-search').value.trim().toLowerCase();
        
        if (!searchTerm) {
            // Si recherche vide, revenir aux filtres actuels
            if (currentCategory === 'tous') {
                filteredArticles = [...articles];
            } else {
                filteredArticles = articles.filter(article => 
                    article.category === currentCategory || 
                    article.badge === currentCategory
                );
            }
        } else {
            // Recherche dans les titres et extraits
            filteredArticles = articles.filter(article => 
                article.title.toLowerCase().includes(searchTerm) ||
                article.excerpt.toLowerCase().includes(searchTerm) ||
                article.category.toLowerCase().includes(searchTerm)
            );
            
            // Mettre à jour l'interface
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('href') === '#tous') {
                    btn.classList.add('active');
                }
            });
            
            currentCategory = 'tous';
        }
        
        // Réinitialiser la pagination
        currentPage = 1;
        
        // Recharger les articles
        loadArticles();
        
        // Afficher le nombre de résultats
        showSearchResults(searchTerm, filteredArticles.length);
    }
    
    function showSearchResults(searchTerm, count) {
        // Supprimer les messages précédents
        const existingMessage = document.querySelector('.search-results-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        if (!searchTerm) return;
        
        // Créer le message
        const message = document.createElement('div');
        message.className = 'search-results-message glass';
        message.innerHTML = `
            <div style="padding: 1rem; text-align: center;">
                <p style="margin: 0; color: var(--text-secondary);">
                    <i class="fas fa-search"></i> 
                    ${count} résultat${count !== 1 ? 's' : ''} pour "${searchTerm}"
                </p>
                <button class="clear-search" style="margin-top: 0.5rem; background: none; border: none; color: var(--primary-color); cursor: pointer;">
                    <i class="fas fa-times"></i> Effacer la recherche
                </button>
            </div>
        `;
        
        // Styles
        message.style.marginTop = '1rem';
        message.style.animation = 'fadeIn 0.5s ease';
        
        // Ajouter au DOM
        const searchContainer = document.querySelector('.hero-search');
        if (searchContainer) {
            searchContainer.appendChild(message);
            
            // Bouton pour effacer la recherche
            message.querySelector('.clear-search').addEventListener('click', function() {
                document.getElementById('blog-search').value = '';
                performSearch();
            });
        }
    }
    
    // ===== PAGINATION =====
    
    function initPagination() {
        const pageButtons = document.querySelectorAll('.page-btn');
        
        pageButtons.forEach(button => {
            button.addEventListener('click', function() {
                if (this.classList.contains('active')) return;
                
                // Gérer le bouton "Suivant"
                if (this.classList.contains('next')) {
                    currentPage++;
                } else {
                    currentPage = parseInt(this.textContent);
                }
                
                // Recharger les articles
                loadArticles();
                
                // Scroll vers le haut des articles
                document.getElementById('articles-container').scrollIntoView({ 
                    behavior: 'smooth' 
                });
            });
        });
    }
    
    function updatePagination() {
        const totalArticles = filteredArticles.filter(article => !article.featured).length;
        const totalPages = Math.ceil(totalArticles / articlesPerPage);
        
        // Mettre à jour les boutons de pagination
        const pageButtons = document.querySelectorAll('.page-btn:not(.next)');
        const nextButton = document.querySelector('.page-btn.next');
        
        // Masher/Afficher les boutons selon le nombre de pages
        pageButtons.forEach((button, index) => {
            if (index < totalPages) {
                button.style.display = 'flex';
                button.textContent = index + 1;
                button.classList.toggle('active', index + 1 === currentPage);
            } else {
                button.style.display = 'none';
            }
        });
        
        // Gérer le bouton "Suivant"
        if (currentPage < totalPages) {
            nextButton.style.display = 'flex';
        } else {
            nextButton.style.display = 'none';
        }
    }
    
    // ===== NEWSLETTER =====
    
    function initNewsletter() {
        const newsletterForm = document.getElementById('newsletter-form');
        
        if (!newsletterForm) return;
        
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('newsletter-name').value.trim();
            const email = document.getElementById('newsletter-email').value.trim();
            const consent = document.getElementById('newsletter-consent').checked;
            
            // Validation
            if (!email) {
                showNewsletterMessage('Veuillez entrer votre email', 'error');
                return;
            }
            
            if (!consent) {
                showNewsletterMessage('Veuillez accepter les conditions', 'error');
                return;
            }
            
            // Simulation d'envoi (à remplacer par un vrai backend)
            setTimeout(() => {
                showNewsletterMessage(
                    `Merci ${name || 'cher client'} ! Vous êtes maintenant abonné à notre newsletter.`,
                    'success'
                );
                
                // Réinitialiser le formulaire
                newsletterForm.reset();
                
                // Animation de confirmation
                animateNewsletterSuccess();
                
                // Enregistrer dans localStorage (simulation)
                const subscribers = JSON.parse(localStorage.getItem('blog_subscribers') || '[]');
                subscribers.push({
                    email: email,
                    name: name,
                    date: new Date().toISOString()
                });
                localStorage.setItem('blog_subscribers', JSON.stringify(subscribers));
                
            }, 1000);
        });
    }
    
    function showNewsletterMessage(message, type = 'info') {
        // Supprimer les messages précédents
        const existingMessage = document.querySelector('.newsletter-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Créer le message
        const messageDiv = document.createElement('div');
        messageDiv.className = `newsletter-message ${type} glass`;
        messageDiv.innerHTML = `
            <div style="padding: 1rem; display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}" 
                       style="color: ${type === 'success' ? 'var(--success-color)' : 'var(--warning-color)'}"></i>
                    <p style="margin: 0; color: var(--text-secondary);">${message}</p>
                </div>
                <button class="close-message" style="background: none; border: none; color: var(--text-muted); cursor: pointer;">&times;</button>
            </div>
        `;
        
        // Styles
        messageDiv.style.marginTop = '1rem';
        messageDiv.style.borderLeft = `4px solid ${type === 'success' ? 'var(--success-color)' : 'var(--warning-color)'}`;
        messageDiv.style.animation = 'fadeIn 0.5s ease';
        
        // Ajouter au DOM
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.appendChild(messageDiv);
            
            // Fermer le message
            messageDiv.querySelector('.close-message').addEventListener('click', function() {
                messageDiv.style.animation = 'fadeIn 0.5s ease reverse';
                setTimeout(() => {
                    messageDiv.remove();
                }, 500);
            });
            
            // Fermer automatiquement après 5 secondes
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.style.animation = 'fadeIn 0.5s ease reverse';
                    setTimeout(() => {
                        messageDiv.remove();
                    }, 500);
                }
            }, 5000);
        }
    }
    
    function animateNewsletterSuccess() {
        const stats = document.querySelectorAll('.newsletter-stats .stat-number');
        stats.forEach(stat => {
            const currentValue = parseInt(stat.textContent);
            if (!isNaN(currentValue)) {
                // Animation de comptage
                let count = currentValue;
                const target = currentValue + 1;
                const interval = setInterval(() => {
                    count++;
                    stat.textContent = count;
                    
                    if (count >= target) {
                        clearInterval(interval);
                        stat.textContent = target;
                    }
                }, 50);
            }
        });
    }
    
    // ===== ANIMATIONS =====
    
    function animateArticles() {
        const articles = document.querySelectorAll('.article-card');
        
        articles.forEach((article, index) => {
            article.style.opacity = '0';
            article.style.transform = 'translateY(30px)';
            article.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            article.style.transitionDelay = `${index * 0.1}s`;
            
            setTimeout(() => {
                article.style.opacity = '1';
                article.style.transform = 'translateY(0)';
            }, 100);
        });
    }
    
    // ===== UTILITAIRE =====
    
    function updateCurrentYear() {
        const yearElement = document.getElementById('current-year');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }
    
    // ===== INITIALISATION =====
    
    // Ajouter les animations CSS
    const animations = document.createElement('style');
    animations.textContent = `
        .badge.faq {
            background: rgba(255, 107, 107, 0.2);
            color: #ff6b6b;
            border: 1px solid #ff6b6b;
        }
        
        .badge.temoignage {
            background: rgba(255, 193, 7, 0.2);
            color: #ffc107;
            border: 1px solid #ffc107;
        }
        
        .badge.inspiration {
            background: rgba(0, 255, 136, 0.2);
            color: var(--success-color);
            border: 1px solid var(--success-color);
        }
    `;
    document.head.appendChild(animations);
    
    // Initialiser le blog
    initBlog();
    
    // Animation des articles au scroll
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
    
    // Observer les articles
    document.querySelectorAll('.featured-article, .article-card').forEach(el => {
        observer.observe(el);
    });
});
// ===== CONFIDENTIALITÉ PAGE SCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== GESTION DES ONGLETS =====
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Fonction pour changer d'onglet
    function switchTab(tabId) {
        // Mettre à jour les boutons
        tabButtons.forEach(button => {
            if (button.getAttribute('data-tab') === tabId) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });
        
        // Mettre à jour les contenus
        tabContents.forEach(content => {
            if (content.id === tabId) {
                content.classList.add('active');
                // Sauvegarder le dernier onglet consulté
                localStorage.setItem('lastPrivacyTab', tabId);
            } else {
                content.classList.remove('active');
            }
        });
        
        // Scroll vers le haut du contenu
        document.querySelector('.privacy-content').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }
    
    // Écouter les clics sur les boutons d'onglets
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
    
    // Charger le dernier onglet consulté ou l'onglet par défaut
    const lastTab = localStorage.getItem('lastPrivacyTab') || 'confidentialite';
    switchTab(lastTab);
    
    // ===== GESTION DES LIENS INTERNES =====
    const tabLinks = document.querySelectorAll('.tab-link');
    
    tabLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetTab = this.getAttribute('href').substring(1);
            switchTab(targetTab);
        });
    });
    
    // ===== GESTION DES COOKIES =====
    const acceptAllCookiesBtn = document.getElementById('accept-all-cookies');
    const rejectNonEssentialBtn = document.getElementById('reject-non-essential');
    const showCookieSettingsBtn = document.getElementById('show-cookie-settings');
    
    // Initialiser les préférences cookies
    function initCookiePreferences() {
        const preferences = getCookiePreferences();
        
        if (!preferences) {
            // Aucune préférence enregistrée, afficher le bandeau
            setTimeout(() => {
                showCookieBanner();
            }, 1000);
        }
    }
    
    // Afficher le bandeau cookies
    function showCookieBanner() {
        // Vérifier si le bandeau existe déjà
        if (document.getElementById('cookie-banner')) return;
        
        const banner = document.createElement('div');
        banner.id = 'cookie-banner';
        banner.className = 'cookie-banner glass';
        banner.innerHTML = `
            <div class="banner-content">
                <div class="banner-text">
                    <h4><i class="fas fa-cookie-bite"></i> Gestion des cookies</h4>
                    <p>Nous utilisons des cookies pour améliorer votre expérience. Certains cookies sont essentiels au fonctionnement du site.</p>
                    <div class="banner-links">
                        <a href="#cookies" class="tab-link">En savoir plus</a>
                    </div>
                </div>
                <div class="banner-actions">
                    <button class="btn btn-outline btn-small" id="cookie-essential-only">
                        <i class="fas fa-times-circle"></i> Cookies essentiels seulement
                    </button>
                    <button class="btn btn-primary btn-small" id="cookie-accept-all">
                        <i class="fas fa-check-circle"></i> Accepter tous les cookies
                    </button>
                </div>
            </div>
        `;
        
        // Styles du bandeau
        banner.style.position = 'fixed';
        banner.style.bottom = '0';
        banner.style.left = '0';
        banner.style.right = '0';
        banner.style.background = 'var(--surface-color)';
        banner.style.backdropFilter = 'blur(10px)';
        banner.style.borderTop = '1px solid var(--border-color)';
        banner.style.zIndex = '9998';
        banner.style.padding = '1.5rem';
        banner.style.animation = 'slideUp 0.3s ease';
        
        document.body.appendChild(banner);
        
        // Ajouter les événements
        document.getElementById('cookie-essential-only').addEventListener('click', rejectNonEssentialCookies);
        document.getElementById('cookie-accept-all').addEventListener('click', acceptAllCookies);
        
        // Empêcher le scroll derrière le bandeau
        document.body.style.marginBottom = banner.offsetHeight + 'px';
    }
    
    // Accepter tous les cookies
    function acceptAllCookies() {
        setCookiePreferences({
            essential: true,
            analytics: true,
            functional: true,
            marketing: false
        });
        
        hideCookieBanner();
        showCookieNotification('Tous les cookies ont été acceptés.', 'success');
    }
    
    // Refuser les cookies non essentiels
    function rejectNonEssentialCookies() {
        setCookiePreferences({
            essential: true,
            analytics: false,
            functional: false,
            marketing: false
        });
        
        hideCookieBanner();
        showCookieNotification('Seuls les cookies essentiels ont été acceptés.', 'info');
    }
    
    // Cacher le bandeau cookies
    function hideCookieBanner() {
        const banner = document.getElementById('cookie-banner');
        if (banner) {
            banner.style.animation = 'slideDown 0.3s ease';
            setTimeout(() => {
                banner.remove();
                document.body.style.marginBottom = '0';
            }, 300);
        }
    }
    
    // Afficher une notification
    function showCookieNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `cookie-notification glass ${type}`;
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem;">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}" 
                   style="color: ${type === 'success' ? 'var(--success-color)' : 'var(--primary-color)'}; 
                          font-size: 1.2rem;"></i>
                <p style="color: var(--text-secondary); margin: 0; flex-grow: 1; font-size: 0.9rem;">${message}</p>
                <button class="close-notification" style="background: none; border: none; color: var(--text-muted); font-size: 1.2rem; cursor: pointer;">&times;</button>
            </div>
        `;
        
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.maxWidth = '400px';
        notification.style.zIndex = '9999';
        notification.style.borderLeft = `4px solid ${type === 'success' ? 'var(--success-color)' : 'var(--primary-color)'}`;
        notification.style.animation = 'slideInRight 0.3s ease';
        
        document.body.appendChild(notification);
        
        // Fermer la notification
        notification.querySelector('.close-notification').addEventListener('click', function() {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
        
        // Fermer automatiquement après 5 secondes
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }
        }, 5000);
    }
    
    // Gestion des préférences cookies dans localStorage
    function setCookiePreferences(preferences) {
        localStorage.setItem('cookiePreferences', JSON.stringify(preferences));
        localStorage.setItem('cookieConsentDate', new Date().toISOString());
    }
    
    function getCookiePreferences() {
        const preferences = localStorage.getItem('cookiePreferences');
        return preferences ? JSON.parse(preferences) : null;
    }
    
    // Initialiser les boutons de gestion des cookies
    if (acceptAllCookiesBtn) {
        acceptAllCookiesBtn.addEventListener('click', acceptAllCookies);
    }
    
    if (rejectNonEssentialBtn) {
        rejectNonEssentialBtn.addEventListener('click', rejectNonEssentialCookies);
    }
    
    if (showCookieSettingsBtn) {
        showCookieSettingsBtn.addEventListener('click', function() {
            showCookieBanner();
            document.getElementById('cookie-banner').scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });
        });
    }
    
    // Initialiser les préférences cookies
    initCookiePreferences();
    
    // ===== ANIMATION DES SECTIONS =====
    const privacySections = document.querySelectorAll('.privacy-section, .cgv-section, .cookies-section');
    
    function animateSections() {
        privacySections.forEach((section, index) => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            section.style.transitionDelay = `${index * 0.1}s`;
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.1 });
            
            observer.observe(section);
        });
    }
    
    animateSections();
    
    // ===== GESTION DU SCROLL POUR LES ANCRES =====
    function handleAnchorLinks() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        
        anchorLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                if (href !== '#') {
                    e.preventDefault();
                    const targetElement = document.querySelector(href);
                    
                    if (targetElement) {
                        // Si c'est un lien vers un autre onglet
                        if (href.startsWith('#confidentialite') || 
                            href.startsWith('#cgv') || 
                            href.startsWith('#cookies')) {
                            const tabId = href.substring(1);
                            switchTab(tabId);
                            
                            // Attendre que l'onglet soit chargé avant de scroller
                            setTimeout(() => {
                                targetElement.scrollIntoView({ 
                                    behavior: 'smooth', 
                                    block: 'start' 
                                });
                            }, 300);
                        } else {
                            // Lien normal dans la même page
                            targetElement.scrollIntoView({ 
                                behavior: 'smooth', 
                                block: 'start' 
                            });
                        }
                    }
                }
            });
        });
    }
    
    handleAnchorLinks();
    
    // ===== FONCTIONNALITÉ DE RECHERCHE DANS LE TEXTE =====
    function initTextSearch() {
        // Créer un bouton de recherche
        const searchBtn = document.createElement('button');
        searchBtn.className = 'search-btn glass';
        searchBtn.innerHTML = '<i class="fas fa-search"></i>';
        searchBtn.style.position = 'fixed';
        searchBtn.style.bottom = '100px';
        searchBtn.style.right = '20px';
        searchBtn.style.zIndex = '1000';
        searchBtn.style.width = '50px';
        searchBtn.style.height = '50px';
        searchBtn.style.borderRadius = '50%';
        searchBtn.style.display = 'flex';
        searchBtn.style.alignItems = 'center';
        searchBtn.style.justifyContent = 'center';
        searchBtn.style.fontSize = '1.2rem';
        searchBtn.style.cursor = 'pointer';
        
        document.body.appendChild(searchBtn);
        
        // Créer la modal de recherche
        const searchModal = document.createElement('div');
        searchModal.className = 'search-modal';
        searchModal.innerHTML = `
            <div class="search-modal-content glass">
                <div class="search-header">
                    <h3><i class="fas fa-search"></i> Rechercher dans le texte</h3>
                    <button class="close-search">&times;</button>
                </div>
                <div class="search-body">
                    <div class="search-input-group">
                        <input type="text" id="privacy-search" placeholder="Rechercher un mot ou une phrase...">
                        <button id="search-submit"><i class="fas fa-search"></i></button>
                    </div>
                    <div class="search-results" id="search-results"></div>
                </div>
            </div>
        `;
        
        searchModal.style.position = 'fixed';
        searchModal.style.top = '0';
        searchModal.style.left = '0';
        searchModal.style.width = '100%';
        searchModal.style.height = '100%';
        searchModal.style.background = 'rgba(0, 0, 0, 0.8)';
        searchModal.style.display = 'none';
        searchModal.style.alignItems = 'center';
        searchModal.style.justifyContent = 'center';
        searchModal.style.zIndex = '9999';
        searchModal.style.padding = '1rem';
        searchModal.style.backdropFilter = 'blur(5px)';
        
        document.body.appendChild(searchModal);
        
        // Styles pour la modal
        const searchStyles = document.createElement('style');
        searchStyles.textContent = `
            .search-modal-content {
                width: 100%;
                max-width: 600px;
                animation: slideUp 0.3s ease;
            }
            
            .search-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem;
                border-bottom: 1px solid var(--border-color);
            }
            
            .search-header h3 {
                margin: 0;
                color: var(--text-primary);
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            
            .close-search {
                background: none;
                border: none;
                color: var(--text-muted);
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0;
            }
            
            .search-body {
                padding: 1.5rem;
            }
            
            .search-input-group {
                display: flex;
                gap: 0.5rem;
                margin-bottom: 1.5rem;
            }
            
            #privacy-search {
                flex-grow: 1;
                padding: 0.8rem 1rem;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid var(--border-color);
                border-radius: var(--border-radius);
                color: var(--text-primary);
                font-family: var(--font-body);
                font-size: 1rem;
            }
            
            #privacy-search:focus {
                outline: none;
                border-color: var(--primary-color);
            }
            
            #search-submit {
                padding: 0.8rem 1.5rem;
                background: var(--primary-color);
                color: white;
                border: none;
                border-radius: var(--border-radius);
                cursor: pointer;
                font-size: 1rem;
            }
            
            .search-results {
                max-height: 300px;
                overflow-y: auto;
            }
            
            .search-result-item {
                padding: 1rem;
                border-bottom: 1px solid var(--border-color);
                cursor: pointer;
                transition: background 0.3s ease;
            }
            
            .search-result-item:hover {
                background: rgba(255, 255, 255, 0.05);
            }
            
            .search-result-item h4 {
                color: var(--text-primary);
                margin: 0 0 0.5rem;
                font-size: 1rem;
            }
            
            .search-result-item p {
                color: var(--text-secondary);
                margin: 0;
                font-size: 0.9rem;
                line-height: 1.4;
            }
            
            .search-result-item .highlight {
                background: rgba(0, 212, 255, 0.3);
                padding: 0.1rem 0.2rem;
                border-radius: 2px;
            }
            
            .no-results {
                text-align: center;
                padding: 2rem;
                color: var(--text-muted);
            }
        `;
        document.head.appendChild(searchStyles);
        
        // Ouvrir la modal
        searchBtn.addEventListener('click', function() {
            searchModal.style.display = 'flex';
            document.getElementById('privacy-search').focus();
        });
        
        // Fermer la modal
        searchModal.querySelector('.close-search').addEventListener('click', function() {
            searchModal.style.display = 'none';
        });
        
        searchModal.addEventListener('click', function(e) {
            if (e.target === this) {
                searchModal.style.display = 'none';
            }
        });
        
        // Recherche
        document.getElementById('search-submit').addEventListener('click', performSearch);
        document.getElementById('privacy-search').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        function performSearch() {
            const searchTerm = document.getElementById('privacy-search').value.trim();
            const resultsContainer = document.getElementById('search-results');
            
            if (!searchTerm) {
                resultsContainer.innerHTML = '<div class="no-results">Veuillez entrer un terme de recherche</div>';
                return;
            }
            
            // Rechercher dans tout le contenu
            const content = document.querySelector('.privacy-content');
            const sections = content.querySelectorAll('.section-content');
            const results = [];
            
            sections.forEach((section, sectionIndex) => {
                const text = section.textContent;
                const regex = new RegExp(searchTerm, 'gi');
                const matches = [...text.matchAll(regex)];
                
                if (matches.length > 0) {
                    // Trouver le titre de la section
                    const sectionHeader = section.closest('.privacy-section, .cgv-section, .cookies-section');
                    const sectionTitle = sectionHeader ? sectionHeader.querySelector('h3').textContent : 'Section';
                    
                    // Extraire un extrait avec le terme mis en évidence
                    const firstMatch = matches[0];
                    const start = Math.max(0, firstMatch.index - 50);
                    const end = Math.min(text.length, firstMatch.index + searchTerm.length + 100);
                    const excerpt = text.substring(start, end);
                    const highlightedExcerpt = excerpt.replace(regex, '<span class="highlight">$&</span>');
                    
                    results.push({
                        title: sectionTitle,
                        excerpt: highlightedExcerpt,
                        element: section,
                        matches: matches.length
                    });
                }
            });
            
            // Afficher les résultats
            if (results.length > 0) {
                resultsContainer.innerHTML = results.map((result, index) => `
                    <div class="search-result-item" data-index="${index}">
                        <h4>${result.title} (${result.matches} occurrence${result.matches > 1 ? 's' : ''})</h4>
                        <p>...${result.excerpt}...</p>
                    </div>
                `).join('');
                
                // Ajouter les événements de clic
                document.querySelectorAll('.search-result-item').forEach((item, index) => {
                    item.addEventListener('click', function() {
                        const result = results[index];
                        
                        // Fermer la modal
                        searchModal.style.display = 'none';
                        
                        // Ouvrir l'onglet correspondant
                        const tabContent = result.element.closest('.tab-content');
                        if (tabContent) {
                            const tabId = tabContent.id;
                            switchTab(tabId);
                            
                            // Surligner le texte et scroller
                            setTimeout(() => {
                                highlightText(result.element, searchTerm);
                                result.element.scrollIntoView({ 
                                    behavior: 'smooth', 
                                    block: 'center' 
                                });
                            }, 300);
                        }
                    });
                });
            } else {
                resultsContainer.innerHTML = '<div class="no-results">Aucun résultat trouvé pour "' + searchTerm + '"</div>';
            }
        }
        
        function highlightText(element, searchTerm) {
            // Supprimer les surlignages précédents
            element.querySelectorAll('.search-highlight').forEach(highlight => {
                const parent = highlight.parentNode;
                parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
                parent.normalize();
            });
            
            // Surligner le nouveau terme
            const regex = new RegExp(`(${searchTerm})`, 'gi');
            const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
            const nodes = [];
            let node;
            
            while (node = walker.nextNode()) {
                if (node.textContent.match(regex)) {
                    nodes.push(node);
                }
            }
            
            nodes.forEach(node => {
                const span = document.createElement('span');
                span.className = 'search-highlight';
                span.style.backgroundColor = 'rgba(0, 212, 255, 0.3)';
                span.style.padding = '0.1rem 0.2rem';
                span.style.borderRadius = '2px';
                span.style.color = 'var(--text-primary)';
                
                const newHtml = node.textContent.replace(regex, '<span class="search-highlight" style="background: rgba(0, 212, 255, 0.3); padding: 0.1rem 0.2rem; border-radius: 2px; color: var(--text-primary);">$1</span>');
                const temp = document.createElement('div');
                temp.innerHTML = newHtml;
                
                node.parentNode.replaceChild(temp.firstChild, node);
            });
            
            // Supprimer le surlignage après 10 secondes
            setTimeout(() => {
                element.querySelectorAll('.search-highlight').forEach(highlight => {
                    const parent = highlight.parentNode;
                    parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
                    parent.normalize();
                });
            }, 10000);
        }
    }
    
    // Initialiser la recherche (optionnel)
    // initTextSearch();
    
    // ===== IMPRESSION DES POLITIQUES =====
    function initPrintFunctionality() {
        // Créer un bouton d'impression
        const printBtn = document.createElement('button');
        printBtn.className = 'print-btn glass';
        printBtn.innerHTML = '<i class="fas fa-print"></i>';
        printBtn.style.position = 'fixed';
        printBtn.style.bottom = '160px';
        printBtn.style.right = '20px';
        printBtn.style.zIndex = '1000';
        printBtn.style.width = '50px';
        printBtn.style.height = '50px';
        printBtn.style.borderRadius = '50%';
        printBtn.style.display = 'flex';
        printBtn.style.alignItems = 'center';
        printBtn.style.justifyContent = 'center';
        printBtn.style.fontSize = '1.2rem';
        printBtn.style.cursor = 'pointer';
        
        document.body.appendChild(printBtn);
        
        printBtn.addEventListener('click', function() {
            const activeTab = document.querySelector('.tab-content.active');
            const printContent = activeTab.cloneNode(true);
            
            // Créer une fenêtre d'impression
            const printWindow = window.open('', '_blank');
            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>MO Sublimation - ${activeTab.id === 'confidentialite' ? 'Politique de Confidentialité' : activeTab.id === 'cgv' ? 'Conditions Générales de Vente' : 'Politique des Cookies'}</title>
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            line-height: 1.6;
                            color: #333;
                            max-width: 800px;
                            margin: 0 auto;
                            padding: 20px;
                        }
                        h1, h2, h3, h4 {
                            color: #2c3e50;
                        }
                        .section-header {
                            background: #f8f9fa;
                            padding: 15px;
                            border-left: 4px solid #3498db;
                            margin: 20px 0;
                        }
                        .section-content {
                            padding: 15px;
                        }
                        table {
                            width: 100%;
                            border-collapse: collapse;
                            margin: 15px 0;
                        }
                        th, td {
                            border: 1px solid #ddd;
                            padding: 8px;
                            text-align: left;
                        }
                        th {
                            background-color: #f2f2f2;
                        }
                        @media print {
                            .no-print {
                                display: none;
                            }
                            body {
                                font-size: 12pt;
                            }
                        }
                    </style>
                </head>
                <body>
                    <h1>MO Sublimation</h1>
                    <h2>${activeTab.id === 'confidentialite' ? 'Politique de Confidentialité' : activeTab.id === 'cgv' ? 'Conditions Générales de Vente' : 'Politique des Cookies'}</h2>
                    <p><em>Dernière mise à jour : 1er Janvier 2024</em></p>
                    <hr>
                    ${printContent.innerHTML}
                    <hr>
                    <p style="text-align: center; font-size: 0.9em; color: #666;">
                        Document généré le ${new Date().toLocaleDateString('fr-FR')} depuis mosublimation.ht
                    </p>
                </body>
                </html>
            `);
            
            printWindow.document.close();
            printWindow.print();
        });
    }
    
    // Initialiser l'impression
    initPrintFunctionality();
    
    // ===== AJOUTER LES ANIMATIONS CSS =====
    const animations = document.createElement('style');
    animations.textContent = `
        @keyframes slideUp {
            from {
                transform: translateY(100%);
            }
            to {
                transform: translateY(0);
            }
        }
        
        @keyframes slideDown {
            from {
                transform: translateY(0);
            }
            to {
                transform: translateY(100%);
            }
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(animations);
    
    // ===== INITIALISATION =====
    console.log('%c🔒 MO Sublimation - Confidentialité 🔒', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
    console.log('%cPolitiques légales chargées avec succès', 'color: #7b2cbf;');
});
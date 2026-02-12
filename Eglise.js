// ===== SCRIPT SPÉCIFIQUE PAGE ÉGLISES & ASSOCIATIONS =====

document.addEventListener('DOMContentLoaded', function() {
    console.log('Page Églises & Associations chargée - MO Sublimation');
    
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
                console.log(`Tab communauté activé: ${tabId}`);
                // Ici vous pourriez ajouter Google Analytics
                // gtag('event', 'communaute_tab_click', { tab_name: tabId });
            });
        });
    }
    
    // ===== SLIDER TÉMOIGNAGES =====
    function initTestimonialsSlider() {
        const slides = document.querySelectorAll('.temoignage-slide');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.querySelector('.slider-prev');
        const nextBtn = document.querySelector('.slider-next');
        
        let currentSlide = 0;
        const totalSlides = slides.length;
        
        function showSlide(index) {
            // Assurer que l'index est dans les limites
            if (index < 0) index = totalSlides - 1;
            if (index >= totalSlides) index = 0;
            
            // Cacher toutes les slides
            slides.forEach(slide => {
                slide.classList.remove('active');
            });
            
            // Retirer active de tous les dots
            dots.forEach(dot => {
                dot.classList.remove('active');
            });
            
            // Afficher la slide actuelle
            slides[index].classList.add('active');
            dots[index].classList.add('active');
            
            currentSlide = index;
        }
        
        // Événements boutons
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                showSlide(currentSlide - 1);
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                showSlide(currentSlide + 1);
            });
        }
        
        // Événements dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
            });
        });
        
        // Auto-slide toutes les 5 secondes
        let slideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
        
        // Arrêter l'auto-slide au hover
        const slider = document.querySelector('.temoignages-slider');
        if (slider) {
            slider.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });
            
            slider.addEventListener('mouseleave', () => {
                slideInterval = setInterval(() => {
                    showSlide(currentSlide + 1);
                }, 5000);
            });
        }
        
        // Initialiser le premier slide
        showSlide(0);
    }
    
    // ===== ANIMATION DES STATISTIQUES =====
    function animateStats() {
        const stats = document.querySelectorAll('.stat-number');
        
        stats.forEach(stat => {
            const originalText = stat.textContent;
            const isPercentage = originalText.includes('%');
            const isPlus = originalText.includes('+');
            const finalValue = parseInt(originalText.replace(/[%+]/g, ''));
            
            // Animation compteur
            let current = 0;
            const duration = 1500; // 1.5 secondes
            const increment = finalValue / (duration / 16); // 60fps
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= finalValue) {
                    current = finalValue;
                    clearInterval(timer);
                }
                
                let displayValue = Math.floor(current);
                if (isPercentage) displayValue += '%';
                if (isPlus) displayValue += '+';
                
                stat.textContent = displayValue;
            }, 16);
        });
    }
    
    // ===== SUIVI DES CLICS PACKS =====
    function trackPackClicks() {
        document.querySelectorAll('.pack-footer a').forEach(link => {
            link.addEventListener('click', function() {
                const packTitle = this.closest('.pack-card').querySelector('.pack-title').textContent;
                const packPrice = this.closest('.pack-card').querySelector('.current-price').textContent;
                
                console.log(`Pack commandé: ${packTitle} | Prix: ${packPrice}`);
                
                // Ici vous pourriez ajouter Google Analytics
                // gtag('event', 'pack_commande', { 
                //     pack_name: packTitle,
                //     pack_price: packPrice,
                //     page: 'eglises_associations'
                // });
                
                // Suivi local
                trackLocalConversion(packTitle, packPrice);
            });
        });
    }
    
    // ===== SUIVI LOCAL DES CONVERSIONS =====
    function trackLocalConversion(packName, packPrice) {
        try {
            const conversions = JSON.parse(localStorage.getItem('mo_conversions') || '[]');
            
            conversions.push({
                type: 'pack_communaute',
                name: packName,
                price: packPrice,
                date: new Date().toISOString(),
                page: 'eglises-associations'
            });
            
            localStorage.setItem('mo_conversions', JSON.stringify(conversions));
            console.log(`Conversion enregistrée. Total: ${conversions.length}`);
            
        } catch (error) {
            console.error('Erreur sauvegarde conversion:', error);
        }
    }
    
    // ===== ANIMATION AU SCROLL =====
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
                    if (entry.target.classList.contains('eglise-hero-content')) {
                        setTimeout(animateStats, 500);
                    }
                    
                    // Animer les étapes du processus
                    if (entry.target.classList.contains('processus-etapes')) {
                        animateProcessSteps();
                    }
                }
            });
        }, observerOptions);
        
        // Observer les éléments à animer
        document.querySelectorAll('.pourquoi-card, .pack-card, .etape').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(el);
        });
    }
    
    // ===== ANIMATION ÉTAPES PROCESSUS =====
    function animateProcessSteps() {
        const steps = document.querySelectorAll('.etape');
        steps.forEach((step, index) => {
            setTimeout(() => {
                step.style.opacity = '1';
                step.style.transform = 'translateY(0)';
            }, index * 200); // Délai entre chaque étape
        });
    }
    
    // ===== GÉNÉRATEUR DE MESSAGES WHATSAPP =====
    function initWhatsAppGenerators() {
        // Messages prédéfinis pour chaque type de communauté
        const communityMessages = {
            eglises: "Bonjour! Notre église a besoin d'articles personnalisés pour notre communauté. Pouvez-vous nous aider avec un devis spécial groupe?",
            associations: "Bonjour! Notre association a besoin d'articles pour renforcer notre identité visuelle. Nous aimerions un devis groupe.",
            groupes: "Bonjour! Notre groupe de jeunesse a besoin d'articles pour nos activités. Avez-vous des packs spéciaux pour les jeunes?",
            oeuvres: "Bonjour! Notre œuvre caritative organise un événement et a besoin d'articles personnalisés. Des tarifs spéciaux sont-ils disponibles?"
        };
        
        // Ajouter des data-attributes aux boutons
        document.querySelectorAll('.solution-cta a').forEach(btn => {
            const tabId = btn.closest('.tab-pane').id;
            const messageType = tabId; // eglises, associations, etc.
            
            if (communityMessages[messageType]) {
                btn.href = `https://wa.me/50941955178?text=${encodeURIComponent(communityMessages[messageType])}`;
            }
        });
    }
    
    // ===== CALCULATEUR DE REMISE GROUPE =====
    function initGroupDiscountCalculator() {
        const discountInfo = document.createElement('div');
        discountInfo.className = 'discount-info glass';
        discountInfo.innerHTML = `
            <h4><i class="fas fa-percentage"></i> Calculateur remise groupe</h4>
            <div class="discount-input">
                <label for="group-size">Nombre de personnes:</label>
                <input type="range" id="group-size" min="10" max="200" value="50">
                <span id="size-display">50</span>
            </div>
            <div class="discount-result">
                <p>Remise applicable: <strong id="discount-percent">15%</strong></p>
                <p>Économie estimée: <strong id="discount-amount">7,500 HTG</strong></p>
            </div>
        `;
        
        // Styles
        discountInfo.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 20px;
            padding: 1.5rem;
            max-width: 300px;
            z-index: 998;
            display: none;
        `;
        
        document.body.appendChild(discountInfo);
        
        // Toggle bouton
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'discount-toggle';
        toggleBtn.innerHTML = '<i class="fas fa-calculator"></i>';
        toggleBtn.style.cssText = `
            position: fixed;
            bottom: 180px;
            right: 20px;
            width: 50px;
            height: 50px;
            background: var(--primary-color);
            color: var(--background-dark);
            border: none;
            border-radius: 50%;
            font-size: 1.2rem;
            cursor: pointer;
            z-index: 999;
            box-shadow: 0 4px 15px rgba(0, 212, 255, 0.3);
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(toggleBtn);
        
        let isVisible = false;
        toggleBtn.addEventListener('click', () => {
            isVisible = !isVisible;
            discountInfo.style.display = isVisible ? 'block' : 'none';
            toggleBtn.innerHTML = isVisible ? 
                '<i class="fas fa-times"></i>' : 
                '<i class="fas fa-calculator"></i>';
        });
        
        // Calcul remise
        const sizeInput = document.getElementById('group-size');
        const sizeDisplay = document.getElementById('size-display');
        const discountPercent = document.getElementById('discount-percent');
        const discountAmount = document.getElementById('discount-amount');
        
        function calculateDiscount(size) {
            let discount = 0;
            if (size >= 100) discount = 20;
            else if (size >= 50) discount = 15;
            else if (size >= 25) discount = 10;
            else if (size >= 10) discount = 5;
            
            // Estimation basée sur un prix moyen de 2,500 HTG
            const estimatedTotal = size * 2500;
            const discountValue = estimatedTotal * (discount / 100);
            
            discountPercent.textContent = `${discount}%`;
            discountAmount.textContent = `${Math.floor(discountValue).toLocaleString()} HTG`;
        }
        
        sizeInput.addEventListener('input', function() {
            const size = parseInt(this.value);
            sizeDisplay.textContent = size;
            calculateDiscount(size);
        });
        
        // Initialiser
        calculateDiscount(50);
    }
    
    // ===== INITIALISATION =====
    initTabs();
    initTestimonialsSlider();
    initScrollAnimations();
    trackPackClicks();
    initWhatsAppGenerators();
    initGroupDiscountCalculator();
    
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
        document.querySelectorAll('.pourquoi-card, .pack-card, .etape').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }, 100);
});
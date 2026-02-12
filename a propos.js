// ===== À PROPOS SCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== ANIMATION DES STATISTIQUES =====
    const stats = document.querySelectorAll('.hero-stats .stat-number');
    
    function animateStats() {
        stats.forEach(stat => {
            const targetValue = parseInt(stat.textContent);
            const isPercentage = stat.textContent.includes('%');
            let startValue = 0;
            const duration = 2000; // 2 secondes
            const increment = targetValue / (duration / 16); // 60fps
            
            const timer = setInterval(() => {
                startValue += increment;
                if (startValue >= targetValue) {
                    startValue = targetValue;
                    clearInterval(timer);
                }
                
                if (isPercentage) {
                    stat.textContent = Math.floor(startValue) + '%';
                } else {
                    stat.textContent = Math.floor(startValue).toLocaleString('fr-FR');
                }
            }, 16);
        });
    }
    
    // Observer pour déclencher l'animation quand la section est visible
    const heroSection = document.querySelector('.about-hero');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    if (heroSection) {
        observer.observe(heroSection);
    }
    
    // ===== ANIMATION DES POINTS DE LA TIMELINE =====
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    function animateTimeline() {
        timelineItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-30px)';
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            item.style.transitionDelay = `${index * 0.2}s`;
            
            // Observer chaque item individuellement
            const itemObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }
                });
            }, { threshold: 0.3 });
            
            itemObserver.observe(item);
        });
    }
    
    // Démarrer l'animation de la timeline
    animateTimeline();
    
    // ===== ANIMATION DES VALEURS =====
    const valueCards = document.querySelectorAll('.value-card');
    
    function animateValues() {
        valueCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.transitionDelay = `${index * 0.1}s`;
            
            const cardObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.2 });
            
            cardObserver.observe(card);
        });
    }
    
    // Démarrer l'animation des valeurs
    animateValues();
    
    // ===== INTERACTIVITÉ DES CARTES DE COMPARAISON =====
    const comparisonCards = document.querySelectorAll('.comparison-card');
    
    comparisonCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // ===== ANIMATION DES VALEURS DE L'ÉQUIPE =====
    const teamValues = document.querySelectorAll('.team-value');
    
    function animateTeamValues() {
        teamValues.forEach((value, index) => {
            value.style.opacity = '0';
            value.style.transform = 'translateY(20px)';
            value.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            value.style.transitionDelay = `${index * 0.1}s`;
            
            const valueObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.3 });
            
            valueObserver.observe(value);
        });
    }
    
    // Démarrer l'animation des valeurs de l'équipe
    animateTeamValues();
    
    // ===== ANIMATION DU LOGO =====
    function enhanceLogoAnimation() {
        const logoCircle = document.querySelector('.logo-circle');
        if (!logoCircle) return;
        
        // Ajouter une interaction au survol
        logoCircle.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 1s ease-in-out infinite';
        });
        
        logoCircle.addEventListener('mouseleave', function() {
            this.style.animation = 'pulse 4s ease-in-out infinite';
        });
        
        // Ajouter un effet de clic
        logoCircle.addEventListener('click', function() {
            this.style.transform = 'translate(-50%, -50%) scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translate(-50%, -50%) scale(1)';
            }, 150);
        });
    }
    
    enhanceLogoAnimation();
    
    // ===== COMPTEUR DE VISITES (simplifié) =====
    function updateVisitCounter() {
        const visitElement = document.getElementById('visit-counter');
        if (!visitElement) return;
        
        // Récupérer le compteur actuel depuis localStorage
        let visitCount = localStorage.getItem('mosublimation_visits');
        
        if (!visitCount) {
            visitCount = 1000; // Valeur initiale
        } else {
            visitCount = parseInt(visitCount) + 1;
        }
        
        // Sauvegarder le nouveau total
        localStorage.setItem('mosublimation_visits', visitCount);
        
        // Formater le nombre (ex: 1,234)
        visitElement.textContent = visitCount.toLocaleString('fr-FR');
    }
    
    // Ajouter un élément compteur de visites si désiré
    // Pour l'ajouter, insérez dans le HTML : <div id="visit-counter">1000</div>
    updateVisitCounter();
    
    // ===== EFFET PARALLAX SUR LES POINTS DU PATTERN =====
    function initParallaxEffect() {
        const patternDots = document.querySelectorAll('.pattern-dot');
        if (!patternDots.length) return;
        
        window.addEventListener('mousemove', function(e) {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            patternDots.forEach((dot, index) => {
                const speed = 0.02 * (index + 1);
                const x = (mouseX - 0.5) * 50 * speed;
                const y = (mouseY - 0.5) * 50 * speed;
                
                dot.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    }
    
    initParallaxEffect();
    
    // ===== ANIMATION DES ANNÉES DE LA TIMELINE =====
    const timelineDates = document.querySelectorAll('.timeline-date');
    
    timelineDates.forEach(date => {
        date.addEventListener('mouseenter', function() {
            this.style.color = 'var(--primary-color)';
            this.style.transform = 'translateX(-5px)';
            this.style.transition = 'color 0.3s ease, transform 0.3s ease';
        });
        
        date.addEventListener('mouseleave', function() {
            this.style.color = '';
            this.style.transform = '';
        });
    });
    
    // ===== TEXTE DÉFILANT POUR LA MISSION =====
    function enhanceMissionText() {
        const missionStatement = document.querySelector('.mission-statement');
        if (!missionStatement) return;
        
        // Ajouter un effet de surbrillance au survol
        missionStatement.addEventListener('mouseenter', function() {
            const words = this.textContent.split(' ');
            const highlighted = words.map(word => {
                if (word.includes('personnalisation') || word.includes('qualité') || word.includes('Haïti')) {
                    return `<span style="color: var(--primary-color); font-weight: 600;">${word}</span>`;
                }
                return word;
            }).join(' ');
            
            this.innerHTML = highlighted;
        });
        
        missionStatement.addEventListener('mouseleave', function() {
            this.innerHTML = this.textContent; // Revenir au texte original
        });
    }
    
    enhanceMissionText();
    
    // ===== ANIMATION DES ICÔNES DE VALEURS =====
    const valueIcons = document.querySelectorAll('.value-icon');
    
    valueIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'rotate(15deg) scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'rotate(0) scale(1)';
        });
    });
    
    // ===== SYSTÈME DE CITATIONS ALÉATOIRES =====
    function initRandomQuotes() {
        const quotes = [
            "L'innovation, c'est voir ce que tout le monde a vu et penser ce que personne n'a pensé.",
            "La qualité n'est jamais un accident. C'est toujours le résultat d'un effort intelligent.",
            "Notre plus grande fierté est de voir nos clients fièrement porter nos créations.",
            "En Haïti, nous prouvons chaque jour que l'excellence n'a pas de frontières."
        ];
        
        const authors = [
            "— Albert Einstein",
            "— John Ruskin", 
            "— Notre équipe",
            "— Notre philosophie"
        ];
        
        // Créer un élément pour afficher les citations
        const quoteElement = document.createElement('div');
        quoteElement.className = 'random-quote glass';
        quoteElement.style.textAlign = 'center';
        quoteElement.style.padding = '2rem';
        quoteElement.style.margin = '2rem 0';
        quoteElement.style.borderRadius = 'var(--border-radius)';
        quoteElement.style.borderLeft = '4px solid var(--primary-color)';
        
        // Insérer dans la section mission ou valeurs
        const missionSection = document.querySelector('.mission');
        if (missionSection) {
            missionSection.appendChild(quoteElement);
            
            // Changer la citation toutes les 10 secondes
            let quoteIndex = 0;
            
            function showNextQuote() {
                quoteElement.innerHTML = `
                    <p style="font-size: 1.2rem; color: var(--text-secondary); font-style: italic; margin-bottom: 0.5rem;">
                        "${quotes[quoteIndex]}"
                    </p>
                    <p style="color: var(--primary-color); font-weight: 600;">
                        ${authors[quoteIndex]}
                    </p>
                `;
                
                quoteIndex = (quoteIndex + 1) % quotes.length;
            }
            
            // Afficher la première citation
            showNextQuote();
            
            // Changer toutes les 10 secondes
            setInterval(showNextQuote, 10000);
            
            // Changer au clic
            quoteElement.addEventListener('click', showNextQuote);
            quoteElement.style.cursor = 'pointer';
            quoteElement.style.transition = 'transform 0.3s ease';
            
            quoteElement.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
            });
            
            quoteElement.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        }
    }
    
    initRandomQuotes();
    
    // ===== ANIMATION DE SCROLL DOUX POUR LES LIENS INTERNES =====
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ===== INITIALISATION DES ANIMATIONS =====
    // Attendre que la page soit complètement chargée
    window.addEventListener('load', function() {
        // Ajouter une classe pour indiquer que les animations sont prêtes
        document.body.classList.add('animations-ready');
        
        // Petite notification de bienvenue dans la console (pour le développement)
        console.log('%c✨ MO Sublimation - À Propos ✨', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
        console.log('%cMerci de visiter notre page À Propos !', 'color: #7b2cbf;');
    });
});
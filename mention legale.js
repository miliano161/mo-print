// ===== MENTIONS LÉGALES PAGE SCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== NAVIGATION ACTIVE AU SCROLL =====
    const sections = document.querySelectorAll('.legal-block');
    const navLinks = document.querySelectorAll('.legal-nav-link');
    
    function highlightNavLink() {
        let scrollPosition = window.scrollY + 120;
        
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
    highlightNavLink();
    
    // ===== SCROLL SMOOTH POUR LES LIENS DE NAVIGATION =====
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== ANIMATION AU SCROLL DES BLOCS =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observer les blocs légaux
    document.querySelectorAll('.legal-block').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
    
    // Observer la validation légale
    const validation = document.querySelector('.legal-validation');
    if (validation) {
        validation.style.opacity = '0';
        validation.style.transform = 'translateY(30px)';
        validation.style.transition = 'opacity 0.6s ease 0.8s, transform 0.6s ease 0.8s';
        observer.observe(validation);
    }
    
    // ===== GÉNÉRATION DE L'ANNÉE COURANTE =====
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // ===== BOUTON DE TÉLÉCHARGEMENT PDF =====
    const downloadBtn = document.querySelector('.legal-sidebar-card .btn-outline');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Simulation de téléchargement
            showNotification('Génération du PDF en cours...', 'info');
            
            setTimeout(() => {
                showNotification('Mentions légales téléchargées avec succès !', 'success');
            }, 1500);
        });
    }
    
    // ===== NOTIFICATION =====
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">&times;</button>
        `;
        
        notification.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? 'linear-gradient(135deg, #2ed573, #00d4ff)' : 'linear-gradient(135deg, #00d4ff, #7b2cbf)'};
            color: white;
            border-radius: 50px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
            z-index: 9999;
            display: flex;
            align-items: center;
            gap: 1rem;
            animation: slideInUp 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutDown 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 4000);
        
        notification.querySelector('.notification-close').addEventListener('click', function() {
            document.body.removeChild(notification);
        });
    }
    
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
    
    // ===== AJOUT DES STYLES D'ANIMATION =====
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
            from {
                transform: translateY(100%);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutDown {
            from {
                transform: translateY(0);
                opacity: 1;
            }
            to {
                transform: translateY(100%);
                opacity: 0;
            }
        }
        
        .notification {
            animation: slideInUp 0.3s ease;
        }
        
        .notification-close {
            background: transparent;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0 0.5rem;
            transition: opacity 0.3s ease;
        }
        
        .notification-close:hover {
            opacity: 0.8;
        }
    `;
    document.head.appendChild(style);
    
    // ===== COMPTAGE DU TEMPS DE LECTURE =====
    function calculateReadingTime() {
        const textElements = document.querySelectorAll('.legal-block p, .legal-block li');
        let textContent = '';
        
        textElements.forEach(el => {
            textContent += el.textContent + ' ';
        });
        
        const wordsPerMinute = 200;
        const wordCount = textContent.split(/\s+/).length;
        const readingTime = Math.ceil(wordCount / wordsPerMinute);
        
        // Ajouter le temps de lecture dans le sidebar
        const readingTimeDiv = document.createElement('div');
        readingTimeDiv.className = 'reading-time';
        readingTimeDiv.innerHTML = `
            <i class="fas fa-clock"></i>
            <span>Temps de lecture : ${readingTime} min</span>
        `;
        
        const sidebarFooter = document.querySelector('.legal-sidebar-footer');
        if (sidebarFooter) {
            readingTimeDiv.style.cssText = `
                display: flex;
                align-items: center;
                gap: 0.5rem;
                margin-top: 1rem;
                padding-top: 1rem;
                border-top: 1px solid var(--border-color);
                color: var(--text-muted);
                font-size: 0.9rem;
            `;
            readingTimeDiv.querySelector('i').style.color = 'var(--primary-color)';
            sidebarFooter.appendChild(readingTimeDiv);
        }
    }
    
    calculateReadingTime();
});

// ===== FONCTION D'IMPRESSION =====
function printLegalMentions() {
    window.print();
}

// ===== FONCTION DE PARTAGE =====
function shareLegalPage() {
    if (navigator.share) {
        navigator.share({
            title: 'Mentions légales - MO Sublimation',
            text: 'Consultez les mentions légales de MO Sublimation',
            url: window.location.href
        })
        .catch(error => console.log('Erreur de partage:', error));
    } else {
        // Fallback
        navigator.clipboard.writeText(window.location.href);
        alert('Lien copié dans le presse-papier !');
    }
}
// ===== AMBASSADEURS SCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== FAQ ACCORDION =====
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Fermer tous les autres items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Basculer l'état de l'item courant
            item.classList.toggle('active');
        });
    });
    
    // ===== FORMULAIRE D'INSCRIPTION =====
    const ambassadorForm = document.getElementById('ambassador-form');
    
    if (ambassadorForm) {
        ambassadorForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données du formulaire
            const formData = new FormData(this);
            const formValues = Object.fromEntries(formData.entries());
            
            // Validation basique
            if (!formValues['full-name'] || !formValues['whatsapp'] || !formValues['city'] || !formValues['reference']) {
                alert('Veuillez remplir tous les champs obligatoires (*)');
                return;
            }
            
            // Valider le format du numéro WhatsApp
            const phoneRegex = /^509[0-9]{8}$/;
            if (!phoneRegex.test(formValues['whatsapp'].replace(/\s/g, ''))) {
                alert('Veuillez entrer un numéro WhatsApp valide au format 509XXXXXXXX (sans espaces)');
                return;
            }
            
            // Créer le message WhatsApp
            const message = `*NOUVELLE CANDIDATURE AMBASSADEUR*%0A%0A` +
                          `👤 *Nom complet:* ${formValues['full-name']}%0A` +
                          `📱 *WhatsApp:* ${formValues['whatsapp']}%0A` +
                          `📍 *Ville:* ${formValues['city']}%0A` +
                          `🎯 *Expérience en vente:* ${formValues['experience'] || 'Non spécifiée'}%0A` +
                          `🔍 *Comment nous a connu:* ${formValues['reference']}%0A` +
                          `💡 *Motivation:* ${formValues['motivation'] || 'Non spécifiée'}%0A%0A` +
                          `_Candidature envoyée depuis le site web mosublimation.ht_`;
            
            // Numéro WhatsApp de MO Sublimation
            const phoneNumber = '50941955178';
            
            // Ouvrir WhatsApp
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
            
            // Message de confirmation
            showFormSuccess(formValues['full-name']);
            
            // Réinitialiser le formulaire
            this.reset();
        });
    }
    
    // ===== AFFICHER SUCCÈS =====
    function showFormSuccess(name) {
        // Créer une notification
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success glass';
        successMessage.innerHTML = `
            <div class="success-content">
                <i class="fas fa-check-circle"></i>
                <div>
                    <h4>Merci ${name} !</h4>
                    <p>Votre candidature a été envoyée avec succès. Nous vous contacterons sur WhatsApp dans les 24 heures.</p>
                </div>
                <button class="close-success">&times;</button>
            </div>
        `;
        
        // Style de la notification
        successMessage.style.position = 'fixed';
        successMessage.style.top = '20px';
        successMessage.style.right = '20px';
        successMessage.style.zIndex = '9999';
        successMessage.style.maxWidth = '400px';
        successMessage.style.animation = 'slideIn 0.3s ease';
        
        // Ajouter au body
        document.body.appendChild(successMessage);
        
        // Fermer la notification
        const closeButton = successMessage.querySelector('.close-success');
        closeButton.addEventListener('click', function() {
            successMessage.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(successMessage);
            }, 300);
        });
        
        // Fermer automatiquement après 10 secondes
        setTimeout(() => {
            if (document.body.contains(successMessage)) {
                successMessage.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    if (document.body.contains(successMessage)) {
                        document.body.removeChild(successMessage);
                    }
                }, 300);
            }
        }, 10000);
        
        // Ajouter les animations CSS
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
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            
            .form-success {
                border-left: 4px solid var(--success-color);
            }
            
            .success-content {
                display: flex;
                align-items: flex-start;
                gap: 1rem;
                padding: 1.5rem;
            }
            
            .success-content i {
                color: var(--success-color);
                font-size: 1.5rem;
                flex-shrink: 0;
            }
            
            .success-content h4 {
                color: var(--text-primary);
                margin-bottom: 0.5rem;
            }
            
            .success-content p {
                color: var(--text-secondary);
                margin: 0;
                font-size: 0.9rem;
                line-height: 1.4;
            }
            
            .close-success {
                background: none;
                border: none;
                color: var(--text-muted);
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0;
                margin-left: auto;
                flex-shrink: 0;
            }
            
            .close-success:hover {
                color: var(--text-primary);
            }
        `;
        document.head.appendChild(style);
    }
    
    // ===== ANIMATION TIMELINE AU SCROLL =====
    const timelineSteps = document.querySelectorAll('.timeline-step');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, {
        threshold: 0.2
    });
    
    timelineSteps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transition = 'all 0.6s ease';
        step.style.transitionDelay = `${index * 0.2}s`;
        
        if (index % 2 === 0) {
            step.style.transform = 'translateX(-50px)';
        } else {
            step.style.transform = 'translateX(50px)';
        }
        
        observer.observe(step);
    });
    
    // ===== SIMULATEUR DE GAINS (optionnel, simple) =====
    function initCommissionCalculator() {
        const commissionCalculator = document.createElement('div');
        commissionCalculator.className = 'commission-calculator glass';
        commissionCalculator.innerHTML = `
            <h3><i class="fas fa-calculator"></i> Simulateur de gains</h3>
            <div class="calculator-content">
                <div class="calc-input">
                    <label>Ventes mensuelles:</label>
                    <input type="range" id="sales-range" min="5" max="100" value="20">
                    <span id="sales-value">20 ventes</span>
                </div>
                <div class="calc-input">
                    <label>Valeur moyenne par vente:</label>
                    <input type="range" id="value-range" min="500" max="5000" step="100" value="1500">
                    <span id="value-amount">1 500 HTG</span>
                </div>
                <div class="calc-result">
                    <h4>Gains mensuels estimés:</h4>
                    <div class="result-amount">
                        <span id="commission-result">4 500 HTG</span>
                        <small>Commission à 15%</small>
                    </div>
                </div>
            </div>
        `;
        
        // Insérer après la section niveaux
        const levelsSection = document.querySelector('.levels');
        if (levelsSection) {
            levelsSection.insertAdjacentElement('afterend', commissionCalculator);
            
            // Initialiser le calculateur
            const salesRange = document.getElementById('sales-range');
            const salesValue = document.getElementById('sales-value');
            const valueRange = document.getElementById('value-range');
            const valueAmount = document.getElementById('value-amount');
            const commissionResult = document.getElementById('commission-result');
            
            function updateCommission() {
                const sales = parseInt(salesRange.value);
                const value = parseInt(valueRange.value);
                const commission = Math.round((sales * value) * 0.15); // 15% commission
                
                salesValue.textContent = `${sales} vente${sales > 1 ? 's' : ''}`;
                valueAmount.textContent = `${value.toLocaleString('fr-FR')} HTG`;
                commissionResult.textContent = `${commission.toLocaleString('fr-FR')} HTG`;
            }
            
            salesRange.addEventListener('input', updateCommission);
            valueRange.addEventListener('input', updateCommission);
            
            updateCommission(); // Calcul initial
        }
    }
    
    // Démarrer le calculateur (optionnel, décommentez si vous le voulez)
    // initCommissionCalculator();
    
    // ===== SCROLL VERS FORMULAIRE =====
    const applyButtons = document.querySelectorAll('a[href="#application"]');
    
    applyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#application') {
                e.preventDefault();
                const formSection = document.getElementById('application');
                if (formSection) {
                    formSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});
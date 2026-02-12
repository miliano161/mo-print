// ===== DESIGN PERSONNALISÉ SCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== WIZARD NAVIGATION =====
    const wizardSteps = document.querySelectorAll('.wizard-step');
    const nextButtons = document.querySelectorAll('.next-step');
    const prevButtons = document.querySelectorAll('.prev-step');
    const submitButton = document.querySelector('.submit-design');
    
    // Initialiser la première étape
    showStep(1);
    
    // Écouter les boutons "Suivant"
    nextButtons.forEach(button => {
        button.addEventListener('click', function() {
            const currentStep = getCurrentStep();
            const nextStep = parseInt(this.getAttribute('data-next'));
            
            // Valider l'étape courante avant de continuer
            if (validateStep(currentStep)) {
                showStep(nextStep);
            }
        });
    });
    
    // Écouter les boutons "Précédent"
    prevButtons.forEach(button => {
        button.addEventListener('click', function() {
            const prevStep = parseInt(this.getAttribute('data-prev'));
            showStep(prevStep);
        });
    });
    
    // Fonction pour afficher une étape spécifique
    function showStep(stepNumber) {
        // Cacher toutes les étapes
        wizardSteps.forEach(step => {
            step.classList.remove('active');
        });
        
        // Afficher l'étape demandée
        const stepToShow = document.getElementById(`step-${stepNumber}`);
        if (stepToShow) {
            stepToShow.classList.add('active');
            
            // Scroll vers le formulaire
            stepToShow.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        // Mettre à jour la barre de progression (si elle existe)
        updateProgressBar(stepNumber);
    }
    
    // Fonction pour récupérer l'étape courante
    function getCurrentStep() {
        const activeStep = document.querySelector('.wizard-step.active');
        if (activeStep) {
            return parseInt(activeStep.id.split('-')[1]);
        }
        return 1;
    }
    
    // Fonction pour valider une étape
    function validateStep(stepNumber) {
        const step = document.getElementById(`step-${stepNumber}`);
        const requiredInputs = step.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;
        
        requiredInputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                highlightError(input);
            } else {
                removeError(input);
                
                // Validation spécifique pour le téléphone
                if (input.id === 'client-whatsapp') {
                    const phoneRegex = /^509[0-9]{8}$/;
                    if (!phoneRegex.test(input.value.trim().replace(/\s/g, ''))) {
                        isValid = false;
                        showValidationError(input, 'Format: 509XXXXXXXX (sans espaces)');
                    }
                }
            }
        });
        
        if (!isValid) {
            showStepError(stepNumber);
        }
        
        return isValid;
    }
    
    // Fonction pour mettre en évidence une erreur
    function highlightError(input) {
        input.style.borderColor = '#ff6b6b';
        input.style.boxShadow = '0 0 0 2px rgba(255, 107, 107, 0.2)';
        
        // Ajouter un message d'erreur s'il n'existe pas déjà
        if (!input.nextElementSibling || !input.nextElementSibling.classList.contains('error-message')) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.style.color = '#ff6b6b';
            errorMsg.style.fontSize = '0.8rem';
            errorMsg.style.marginTop = '0.3rem';
            errorMsg.textContent = 'Ce champ est obligatoire';
            input.parentNode.appendChild(errorMsg);
        }
    }
    
    // Fonction pour afficher une erreur de validation spécifique
    function showValidationError(input, message) {
        input.style.borderColor = '#ff6b6b';
        input.style.boxShadow = '0 0 0 2px rgba(255, 107, 107, 0.2)';
        
        // Ajouter ou mettre à jour le message d'erreur
        let errorMsg = input.nextElementSibling;
        if (!errorMsg || !errorMsg.classList.contains('error-message')) {
            errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.style.color = '#ff6b6b';
            errorMsg.style.fontSize = '0.8rem';
            errorMsg.style.marginTop = '0.3rem';
            input.parentNode.appendChild(errorMsg);
        }
        errorMsg.textContent = message;
    }
    
    // Fonction pour supprimer l'erreur
    function removeError(input) {
        input.style.borderColor = '';
        input.style.boxShadow = '';
        
        // Supprimer le message d'erreur
        const errorMsg = input.nextElementSibling;
        if (errorMsg && errorMsg.classList.contains('error-message')) {
            errorMsg.remove();
        }
    }
    
    // Fonction pour afficher une erreur d'étape
    function showStepError(stepNumber) {
        const step = document.getElementById(`step-${stepNumber}`);
        
        // Créer une notification d'erreur
        const errorNotification = document.createElement('div');
        errorNotification.className = 'step-error glass';
        errorNotification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem;">
                <i class="fas fa-exclamation-circle" style="color: #ff6b6b; font-size: 1.2rem;"></i>
                <div>
                    <strong style="color: #ff6b6b;">Veuillez remplir tous les champs obligatoires</strong>
                    <p style="color: var(--text-secondary); margin: 0.3rem 0 0; font-size: 0.9rem;">
                        Les champs marqués d'un * sont obligatoires
                    </p>
                </div>
                <button class="close-error" style="margin-left: auto; background: none; border: none; color: var(--text-muted); font-size: 1.2rem; cursor: pointer;">&times;</button>
            </div>
        `;
        
        errorNotification.style.borderLeft = '4px solid #ff6b6b';
        errorNotification.style.marginBottom = '1.5rem';
        errorNotification.style.animation = 'fadeIn 0.3s ease';
        
        // Insérer au début du formulaire
        const stepForm = step.querySelector('.step-form');
        stepForm.insertBefore(errorNotification, stepForm.firstChild);
        
        // Fermer l'erreur
        const closeButton = errorNotification.querySelector('.close-error');
        closeButton.addEventListener('click', function() {
            errorNotification.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                errorNotification.remove();
            }, 300);
        });
        
        // Supprimer automatiquement après 10 secondes
        setTimeout(() => {
            if (errorNotification.parentNode) {
                errorNotification.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    if (errorNotification.parentNode) {
                        errorNotification.remove();
                    }
                }, 300);
            }
        }, 10000);
        
        // Ajouter les animations CSS si nécessaire
        if (!document.querySelector('#error-animations')) {
            const style = document.createElement('style');
            style.id = 'error-animations';
            style.textContent = `
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeOut {
                    from { opacity: 1; transform: translateY(0); }
                    to { opacity: 0; transform: translateY(-10px); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // ===== BARRE DE PROGRESSION =====
    function updateProgressBar(currentStep) {
        // Créer la barre de progression si elle n'existe pas
        let progressBar = document.querySelector('.wizard-progress');
        
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.className = 'wizard-progress';
            progressBar.innerHTML = `
                <div class="progress-step" data-step="1">
                    <div class="progress-circle">1</div>
                    <div class="progress-label">Contact</div>
                </div>
                <div class="progress-step" data-step="2">
                    <div class="progress-circle">2</div>
                    <div class="progress-label">Design</div>
                </div>
                <div class="progress-step" data-step="3">
                    <div class="progress-circle">3</div>
                    <div class="progress-label">Finalisation</div>
                </div>
            `;
            
            // Insérer la barre de progression
            const firstStep = document.querySelector('.wizard-step');
            if (firstStep) {
                firstStep.parentNode.insertBefore(progressBar, firstStep);
            }
        }
        
        // Mettre à jour l'état des étapes
        const progressSteps = progressBar.querySelectorAll('.progress-step');
        progressSteps.forEach(step => {
            const stepNumber = parseInt(step.getAttribute('data-step'));
            
            // Retirer toutes les classes
            step.classList.remove('active', 'completed');
            
            // Ajouter les classes appropriées
            if (stepNumber < currentStep) {
                step.classList.add('completed');
            } else if (stepNumber === currentStep) {
                step.classList.add('active');
            }
        });
    }
    
    // ===== SOUMISSION DU FORMULAIRE =====
    if (submitButton) {
        submitButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Valider toutes les étapes
            let allValid = true;
            for (let i = 1; i <= 3; i++) {
                if (!validateStep(i)) {
                    allValid = false;
                    showStep(i); // Montrer la première étape avec erreur
                    break;
                }
            }
            
            if (!allValid) {
                return;
            }
            
            // Récupérer toutes les données du formulaire
            const formData = {
                name: document.getElementById('client-name').value,
                whatsapp: document.getElementById('client-whatsapp').value,
                email: document.getElementById('client-email').value || 'Non fourni',
                projectType: document.getElementById('project-type').value,
                articleType: document.getElementById('article-type').value,
                designDescription: document.getElementById('design-description').value,
                designColors: document.getElementById('design-colors').value || 'Non spécifié',
                hasImage: document.querySelector('input[name="has-image"]:checked')?.value || 'Non',
                quantity: document.getElementById('quantity').value,
                deadline: document.getElementById('deadline').value || 'Pas de date limite',
                budget: document.getElementById('budget').value || 'Non spécifié',
                additionalNotes: document.getElementById('additional-notes').value || 'Aucune'
            };
            
            // Créer le message WhatsApp détaillé
            const message = `*NOUVELLE DEMANDE DE DESIGN PERSONNALISÉ*%0A%0A` +
                          `👤 *Client:* ${formData.name}%0A` +
                          `📱 *WhatsApp:* ${formData.whatsapp}%0A` +
                          `📧 *Email:* ${formData.email}%0A` +
                          `🏷️ *Type de projet:* ${formData.projectType}%0A%0A` +
                          `🎨 *DESIGN DÉTAILS*%0A` +
                          `📦 *Article:* ${formData.articleType}%0A` +
                          `💡 *Description:* ${formData.designDescription}%0A` +
                          `🎨 *Couleurs:* ${formData.designColors}%0A` +
                          `🖼️ *Image/Logo:* ${formData.hasImage === 'yes' ? 'Oui, disponible' : 'Non, besoin d\'aide'}%0A%0A` +
                          `📊 *COMMANDE*%0A` +
                          `📦 *Quantité:* ${formData.quantity}%0A` +
                          `📅 *Date limite:* ${formData.deadline}%0A` +
                          `💰 *Budget:* ${formData.budget}%0A%0A` +
                          `📝 *NOTES ADDITIONNELLES*%0A` +
                          `${formData.additionalNotes}%0A%0A` +
                          `_Demande envoyée depuis Design Personnalisé - mosublimation.ht_`;
            
            // Ouvrir WhatsApp
            window.open(`https://wa.me/50941955178?text=${message}`, '_blank');
            
            // Afficher le message de succès
            showSuccessMessage(formData.name);
            
            // Réinitialiser le formulaire
            resetForm();
        });
    }
    
    // ===== MESSAGE DE SUCCÈS =====
    function showSuccessMessage(clientName) {
        // Créer la modal de succès
        const successModal = document.createElement('div');
        successModal.className = 'success-modal';
        successModal.innerHTML = `
            <div class="success-content glass">
                <div class="success-header">
                    <i class="fas fa-check-circle"></i>
                    <h3>Merci ${clientName} !</h3>
                    <button class="close-success">&times;</button>
                </div>
                <div class="success-body">
                    <p>Votre demande de design personnalisé a été envoyée avec succès.</p>
                    <div class="success-details">
                        <div class="detail">
                            <i class="fas fa-clock"></i>
                            <div>
                                <strong>Prochaine étape</strong>
                                <p>Nous vous contacterons sur WhatsApp dans les 24 heures pour discuter de votre idée.</p>
                            </div>
                        </div>
                        <div class="detail">
                            <i class="fas fa-palette"></i>
                            <div>
                                <strong>Maquette digitale</strong>
                                <p>Vous recevrez une première maquette sous 48 heures ouvrables.</p>
                            </div>
                        </div>
                        <div class="detail">
                            <i class="fab fa-whatsapp"></i>
                            <div>
                                <strong>Communication</strong>
                                <p>Toute la communication se fera via WhatsApp pour plus de rapidité.</p>
                            </div>
                        </div>
                    </div>
                    <div class="success-actions">
                        <a href="catalogue.html" class="btn btn-outline">
                            <i class="fas fa-store"></i> Voir le catalogue
                        </a>
                        <button class="btn btn-primary close-success-btn">
                            <i class="fas fa-check"></i> Compris
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Styles de la modal
        successModal.style.position = 'fixed';
        successModal.style.top = '0';
        successModal.style.left = '0';
        successModal.style.width = '100%';
        successModal.style.height = '100%';
        successModal.style.background = 'rgba(0, 0, 0, 0.8)';
        successModal.style.display = 'flex';
        successModal.style.alignItems = 'center';
        successModal.style.justifyContent = 'center';
        successModal.style.zIndex = '9999';
        successModal.style.padding = '1rem';
        successModal.style.backdropFilter = 'blur(5px)';
        successModal.style.animation = 'fadeIn 0.3s ease';
        
        // Ajouter au body
        document.body.appendChild(successModal);
        document.body.style.overflow = 'hidden';
        
        // Fermer la modal
        const closeButtons = successModal.querySelectorAll('.close-success, .close-success-btn');
        closeButtons.forEach(button => {
            button.addEventListener('click', function() {
                successModal.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(successModal);
                    document.body.style.overflow = 'auto';
                }, 300);
            });
        });
        
        // Fermer en cliquant à l'extérieur
        successModal.addEventListener('click', function(e) {
            if (e.target === this) {
                successModal.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(successModal);
                    document.body.style.overflow = 'auto';
                }, 300);
            }
        });
        
        // Ajouter les styles CSS
        const style = document.createElement('style');
        style.textContent = `
            .success-content {
                width: 100%;
                max-width: 500px;
                animation: slideUp 0.4s ease;
            }
            
            .success-header {
                display: flex;
                align-items: center;
                gap: 1rem;
                padding: 1.5rem;
                border-bottom: 1px solid var(--border-color);
            }
            
            .success-header i {
                color: var(--success-color);
                font-size: 2rem;
            }
            
            .success-header h3 {
                margin: 0;
                color: var(--text-primary);
                flex-grow: 1;
            }
            
            .success-header .close-success {
                background: none;
                border: none;
                color: var(--text-muted);
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0;
            }
            
            .success-body {
                padding: 1.5rem;
            }
            
            .success-body > p {
                color: var(--text-secondary);
                margin-bottom: 1.5rem;
                text-align: center;
            }
            
            .success-details {
                margin-bottom: 2rem;
            }
            
            .detail {
                display: flex;
                gap: 1rem;
                margin-bottom: 1.5rem;
                align-items: flex-start;
            }
            
            .detail i {
                color: var(--primary-color);
                font-size: 1.2rem;
                margin-top: 0.2rem;
                flex-shrink: 0;
            }
            
            .detail strong {
                color: var(--text-primary);
                display: block;
                margin-bottom: 0.3rem;
                font-size: 0.95rem;
            }
            
            .detail p {
                color: var(--text-secondary);
                margin: 0;
                font-size: 0.9rem;
                line-height: 1.4;
            }
            
            .success-actions {
                display: flex;
                gap: 1rem;
                justify-content: center;
            }
            
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // ===== RÉINITIALISATION DU FORMULAIRE =====
    function resetForm() {
        // Réinitialiser tous les champs
        const formInputs = document.querySelectorAll('#formulaire input, #formulaire select, #formulaire textarea');
        formInputs.forEach(input => {
            input.value = '';
            
            // Pour les radios, décocher
            if (input.type === 'radio') {
                input.checked = false;
            }
            
            // Pour le premier radio, cocher "non"
            if (input.name === 'has-image' && input.value === 'no') {
                input.checked = true;
            }
        });
        
        // Retourner à la première étape
        showStep(1);
    }
    
    // ===== FAQ ACCORDÉON =====
    const faqItems = document.querySelectorAll('.design-faq .faq-item');
    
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
    
    // ===== ANIMATION DES ÉLÉMENTS =====
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.benefit-card, .step-card, .example-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });
        
        elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    };
    
    // Démarrer l'animation au scroll
    animateOnScroll();
    
    // ===== DATE MINIMALE POUR LE DATE PICKER =====
    const deadlineInput = document.getElementById('deadline');
    if (deadlineInput) {
        // Définir la date minimale à aujourd'hui
        const today = new Date().toISOString().split('T')[0];
        deadlineInput.min = today;
        
        // Ajouter un placeholder
        deadlineInput.placeholder = 'JJ/MM/AAAA';
    }
    
    // ===== FORMATAGE DU BUDGET =====
    const budgetInput = document.getElementById('budget');
    if (budgetInput) {
        budgetInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value) {
                value = parseInt(value).toLocaleString('fr-FR');
                this.value = value + ' HTG';
                
                // Placer le curseur avant " HTG"
                const pos = this.value.length - 4;
                this.setSelectionRange(pos, pos);
            }
        });
        
        // Quand le champ perd le focus, s'assurer qu'il a "HTG"
        budgetInput.addEventListener('blur', function() {
            if (this.value && !this.value.includes('HTG')) {
                let value = this.value.replace(/\D/g, '');
                if (value) {
                    this.value = parseInt(value).toLocaleString('fr-FR') + ' HTG';
                }
            }
        });
    }
});
// ===== CONTACT PAGE SCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== INITIALISATION DE LA CARTE =====
    function initMap() {
        // Coordonnées de Port-au-Prince (approximatives)
        const portAuPrince = [18.5944, -72.3074];
        
        // Créer la carte
        const map = L.map('map').setView(portAuPrince, 13);
        
        // Ajouter la couche de tuiles (OpenStreetMap)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 19,
        }).addTo(map);
        
        // Style du marqueur personnalisé
        const customIcon = L.divIcon({
            className: 'custom-marker',
            html: `
                <div style="
                    width: 40px;
                    height: 40px;
                    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 1.2rem;
                    border: 3px solid white;
                    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
                ">
                    <i class="fas fa-map-marker-alt"></i>
                </div>
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 40],
            popupAnchor: [0, -40]
        });
        
        // Ajouter le marqueur
        const marker = L.marker(portAuPrince, { icon: customIcon }).addTo(map);
        
        // Ajouter une popup
        marker.bindPopup(`
            <div style="padding: 0.5rem;">
                <h4 style="margin: 0 0 0.5rem; color: var(--primary-color);">MO Sublimation</h4>
                <p style="margin: 0; color: #333;">Port-au-Prince, Haïti</p>
                <p style="margin: 0.3rem 0 0; color: #666; font-size: 0.9rem;">Atelier professionnel</p>
            </div>
        `);
        
        // Style personnalisé pour la carte
        map._container.style.borderRadius = 'var(--border-radius)';
        map._container.style.overflow = 'hidden';
        
        return map;
    }
    
    // Initialiser la carte si l'élément existe
    if (document.getElementById('map')) {
        const map = initMap();
        
        // Redimensionner la carte quand la fenêtre change de taille
        window.addEventListener('resize', function() {
            setTimeout(() => {
                map.invalidateSize();
            }, 100);
        });
    }
    
    // ===== COMPTEUR DE CARACTÈRES =====
    const messageTextarea = document.getElementById('contact-message');
    const charCount = document.getElementById('char-count');
    
    if (messageTextarea && charCount) {
        messageTextarea.addEventListener('input', function() {
            const currentLength = this.value.length;
            charCount.textContent = currentLength;
            
            // Changer la couleur si on approche de la limite
            if (currentLength > 900) {
                charCount.style.color = '#ff6b6b';
            } else if (currentLength > 700) {
                charCount.style.color = '#ffaa00';
            } else {
                charCount.style.color = 'var(--primary-color)';
            }
            
            // Limiter à 1000 caractères
            if (currentLength > 1000) {
                this.value = this.value.substring(0, 1000);
                charCount.textContent = 1000;
            }
        });
        
        // Initialiser le compteur
        charCount.textContent = messageTextarea.value.length;
    }
    
    // ===== GESTION DES FICHIERS =====
    const fileInput = document.getElementById('contact-attachments');
    const fileList = document.getElementById('file-list');
    
    if (fileInput && fileList) {
        fileInput.addEventListener('change', function() {
            fileList.innerHTML = '';
            
            if (this.files.length > 0) {
                for (let i = 0; i < this.files.length; i++) {
                    const file = this.files[i];
                    
                    // Vérifier la taille (max 10MB)
                    if (file.size > 10 * 1024 * 1024) {
                        showFileError(`Le fichier "${file.name}" dépasse 10MB`);
                        continue;
                    }
                    
                    // Vérifier l'extension
                    const validExtensions = ['.jpg', '.jpeg', '.png', '.pdf', '.ai', '.psd'];
                    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
                    
                    if (!validExtensions.includes(fileExtension)) {
                        showFileError(`Le format "${fileExtension}" n'est pas supporté`);
                        continue;
                    }
                    
                    // Créer l'élément de fichier
                    const fileItem = document.createElement('div');
                    fileItem.className = 'file-item';
                    fileItem.innerHTML = `
                        <i class="fas fa-file"></i>
                        <span>${file.name} (${formatFileSize(file.size)})</span>
                        <button type="button" class="remove-file" data-index="${i}">
                            <i class="fas fa-times"></i>
                        </button>
                    `;
                    
                    fileList.appendChild(fileItem);
                }
                
                // Ajouter les événements pour supprimer les fichiers
                document.querySelectorAll('.remove-file').forEach(button => {
                    button.addEventListener('click', function() {
                        const index = parseInt(this.getAttribute('data-index'));
                        removeFileFromInput(index);
                        this.closest('.file-item').remove();
                    });
                });
            }
        });
    }
    
    // Fonction pour supprimer un fichier du input
    function removeFileFromInput(index) {
        const dt = new DataTransfer();
        const files = fileInput.files;
        
        for (let i = 0; i < files.length; i++) {
            if (i !== index) {
                dt.items.add(files[i]);
            }
        }
        
        fileInput.files = dt.files;
    }
    
    // Fonction pour formater la taille du fichier
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    // Fonction pour afficher les erreurs de fichiers
    function showFileError(message) {
        // Créer une notification d'erreur
        const errorElement = document.createElement('div');
        errorElement.className = 'file-error glass';
        errorElement.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem;">
                <i class="fas fa-exclamation-triangle" style="color: #ff6b6b; font-size: 1.2rem;"></i>
                <div style="flex-grow: 1;">
                    <p style="color: var(--text-secondary); margin: 0; font-size: 0.9rem;">${message}</p>
                </div>
                <button class="close-error" style="background: none; border: none; color: var(--text-muted); font-size: 1.2rem; cursor: pointer;">&times;</button>
            </div>
        `;
        
        errorElement.style.borderLeft = '4px solid #ff6b6b';
        errorElement.style.marginTop = '1rem';
        errorElement.style.animation = 'slideIn 0.3s ease';
        
        // Insérer après la liste de fichiers
        fileList.parentNode.insertBefore(errorElement, fileList.nextSibling);
        
        // Fermer l'erreur
        const closeButton = errorElement.querySelector('.close-error');
        closeButton.addEventListener('click', function() {
            errorElement.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                errorElement.remove();
            }, 300);
        });
        
        // Supprimer automatiquement après 5 secondes
        setTimeout(() => {
            if (errorElement.parentNode) {
                errorElement.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    if (errorElement.parentNode) {
                        errorElement.remove();
                    }
                }, 300);
            }
        }, 5000);
    }
    
    // ===== VALIDATION DU FORMULAIRE =====
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Valider tous les champs
            if (validateContactForm()) {
                // Récupérer les données du formulaire
                const formData = new FormData(this);
                const formValues = Object.fromEntries(formData.entries());
                
                // Créer le message WhatsApp
                const message = createWhatsAppMessage(formValues);
                
                // Ouvrir WhatsApp
                window.open(`https://wa.me/50941955178?text=${encodeURIComponent(message)}`, '_blank');
                
                // Afficher le message de succès
                showSuccessMessage(formValues.name);
                
                // Réinitialiser le formulaire
                this.reset();
                
                // Réinitialiser la liste de fichiers
                if (fileList) {
                    fileList.innerHTML = '';
                }
                
                // Réinitialiser le compteur de caractères
                if (charCount) {
                    charCount.textContent = '0';
                }
            }
        });
    }
    
    // Fonction de validation du formulaire
    function validateContactForm() {
        let isValid = true;
        const requiredFields = [
            'contact-name',
            'contact-whatsapp',
            'contact-subject',
            'contact-message'
        ];
        
        // Valider les champs requis
        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (!field || !field.value.trim()) {
                isValid = false;
                highlightError(field, 'Ce champ est obligatoire');
            } else {
                removeError(field);
                
                // Validation spécifique pour WhatsApp
                if (fieldId === 'contact-whatsapp') {
                    const phoneRegex = /^509[0-9]{8}$/;
                    if (!phoneRegex.test(field.value.trim().replace(/\s/g, ''))) {
                        isValid = false;
                        highlightError(field, 'Format: 509XXXXXXXX (sans espaces)');
                    }
                }
            }
        });
        
        // Valider la checkbox des conditions
        const termsCheckbox = document.getElementById('contact-terms');
        if (termsCheckbox && !termsCheckbox.checked) {
            isValid = false;
            const termsLabel = termsCheckbox.nextElementSibling;
            termsLabel.style.color = '#ff6b6b';
            
            // Ajouter un message d'erreur
            let errorMsg = termsLabel.nextElementSibling;
            if (!errorMsg || !errorMsg.classList.contains('error-message')) {
                errorMsg = document.createElement('div');
                errorMsg.className = 'error-message';
                errorMsg.style.color = '#ff6b6b';
                errorMsg.style.fontSize = '0.8rem';
                errorMsg.style.marginTop = '0.3rem';
                errorMsg.textContent = 'Vous devez accepter les conditions';
                termsLabel.parentNode.appendChild(errorMsg);
            }
        } else if (termsCheckbox) {
            const termsLabel = termsCheckbox.nextElementSibling;
            termsLabel.style.color = '';
            
            // Supprimer le message d'erreur
            const errorMsg = termsLabel.nextElementSibling;
            if (errorMsg && errorMsg.classList.contains('error-message')) {
                errorMsg.remove();
            }
        }
        
        if (!isValid) {
            showFormError();
        }
        
        return isValid;
    }
    
    // Fonction pour mettre en évidence une erreur
    function highlightError(input, message) {
        input.style.borderColor = '#ff6b6b';
        input.style.boxShadow = '0 0 0 2px rgba(255, 107, 107, 0.2)';
        
        // Ajouter un message d'erreur s'il n'existe pas déjà
        if (!input.nextElementSibling || !input.nextElementSibling.classList.contains('error-message')) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.style.color = '#ff6b6b';
            errorMsg.style.fontSize = '0.8rem';
            errorMsg.style.marginTop = '0.3rem';
            errorMsg.textContent = message;
            input.parentNode.appendChild(errorMsg);
        }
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
    
    // Fonction pour créer le message WhatsApp
    function createWhatsAppMessage(formData) {
        const subjectMap = {
            'devis': 'Demande de devis',
            'catalogue': 'Question sur le catalogue',
            'design': 'Design personnalisé',
            'ambassadeur': 'Programme ambassadeur',
            'partenariat': 'Partenariat entreprise',
            'evenement': 'Événement spécial',
            'autre': 'Autre demande'
        };
        
        const subject = subjectMap[formData.subject] || formData.subject;
        
        let message = `*NOUVELLE DEMANDE DE CONTACT*%0A%0A` +
                     `👤 *Nom:* ${formData.name}%0A` +
                     `📱 *WhatsApp:* ${formData.whatsapp}%0A` +
                     `📧 *Email:* ${formData.email || 'Non fourni'}%0A` +
                     `🏷️ *Sujet:* ${subject}%0A%0A` +
                     `💬 *Message:*%0A${formData.message}%0A%0A`;
        
        if (formData.newsletter === 'on') {
            message += `📧 *Newsletter:* Oui%0A`;
        }
        
        message += `_Envoyé depuis le formulaire de contact - mosublimation.ht_`;
        
        return message;
    }
    
    // Fonction pour afficher une erreur de formulaire
    function showFormError() {
        // Créer une notification d'erreur
        const errorElement = document.createElement('div');
        errorElement.className = 'form-error glass';
        errorElement.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem; padding: 1.5rem;">
                <i class="fas fa-exclamation-circle" style="color: #ff6b6b; font-size: 1.5rem;"></i>
                <div style="flex-grow: 1;">
                    <h4 style="color: #ff6b6b; margin: 0 0 0.5rem;">Veuillez corriger les erreurs</h4>
                    <p style="color: var(--text-secondary); margin: 0; font-size: 0.9rem;">
                        Certains champs sont invalides ou manquants. Vérifiez les messages en rouge.
                    </p>
                </div>
                <button class="close-error" style="background: none; border: none; color: var(--text-muted); font-size: 1.5rem; cursor: pointer;">&times;</button>
            </div>
        `;
        
        errorElement.style.borderLeft = '4px solid #ff6b6b';
        errorElement.style.marginBottom = '1.5rem';
        errorElement.style.animation = 'slideIn 0.3s ease';
        
        // Insérer au début du formulaire
        const formMain = document.querySelector('.form-main');
        formMain.insertBefore(errorElement, formMain.firstChild);
        
        // Scroll vers l'erreur
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Fermer l'erreur
        const closeButton = errorElement.querySelector('.close-error');
        closeButton.addEventListener('click', function() {
            errorElement.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                errorElement.remove();
            }, 300);
        });
        
        // Supprimer automatiquement après 10 secondes
        setTimeout(() => {
            if (errorElement.parentNode) {
                errorElement.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    if (errorElement.parentNode) {
                        errorElement.remove();
                    }
                }, 300);
            }
        }, 10000);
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
                    <h3>Message envoyé, ${clientName} !</h3>
                    <button class="close-success">&times;</button>
                </div>
                <div class="success-body">
                    <p>Votre message a été envoyé avec succès. Vous allez être redirigé vers WhatsApp pour continuer la conversation.</p>
                    <div class="success-steps">
                        <div class="step">
                            <div class="step-number">1</div>
                            <div class="step-content">
                                <h4>WhatsApp ouvert</h4>
                                <p>Notre numéro est pré-rempli avec votre message</p>
                            </div>
                        </div>
                        <div class="step">
                            <div class="step-number">2</div>
                            <div class="step-content">
                                <h4>Envoi du message</h4>
                                <p>Cliquez sur "Envoyer" dans l'application WhatsApp</p>
                            </div>
                        </div>
                        <div class="step">
                            <div class="step-number">3</div>
                            <div class="step-content">
                                <h4>Réponse rapide</h4>
                                <p>Nous vous répondrons dans les 30 minutes</p>
                            </div>
                        </div>
                    </div>
                    <div class="success-actions">
                        <button class="btn btn-primary close-success-btn">
                            <i class="fas fa-check"></i> Compris, merci !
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
                line-height: 1.5;
            }
            
            .success-steps {
                margin-bottom: 2rem;
            }
            
            .step {
                display: flex;
                gap: 1rem;
                margin-bottom: 1.5rem;
                align-items: flex-start;
            }
            
            .step:last-child {
                margin-bottom: 0;
            }
            
            .step-number {
                width: 30px;
                height: 30px;
                background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                color: white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
                font-size: 0.9rem;
                flex-shrink: 0;
            }
            
            .step-content h4 {
                color: var(--text-primary);
                margin-bottom: 0.3rem;
                font-size: 1rem;
            }
            
            .step-content p {
                color: var(--text-secondary);
                margin: 0;
                font-size: 0.9rem;
                line-height: 1.4;
            }
            
            .success-actions {
                text-align: center;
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
    
    // ===== FAQ ACCORDÉON =====
    const faqItems = document.querySelectorAll('.contact-faq .faq-item');
    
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
    
    // ===== ANIMATION DES CANAUX DE CONTACT =====
    const channelCards = document.querySelectorAll('.channel-card');
    
    channelCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        card.style.transitionDelay = `${index * 0.2}s`;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(card);
    });
    
    // ===== FORMATAGE AUTOMATIQUE DU TÉLÉPHONE =====
    const whatsappInput = document.getElementById('contact-whatsapp');
    
    if (whatsappInput) {
        whatsappInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                if (!value.startsWith('509')) {
                    value = '509' + value;
                }
                
                if (value.length > 11) {
                    value = value.substring(0, 11);
                }
                
                this.value = value;
            }
        });
        
        // Validation visuelle
        whatsappInput.addEventListener('blur', function() {
            const phoneRegex = /^509[0-9]{8}$/;
            if (this.value && !phoneRegex.test(this.value)) {
                this.style.borderColor = '#ff6b6b';
            } else {
                this.style.borderColor = '';
            }
        });
    }
    
    // ===== AJOUTER LES ANIMATIONS CSS =====
    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes slideOut {
            from {
                opacity: 1;
                transform: translateY(0);
            }
            to {
                opacity: 0;
                transform: translateY(-10px);
            }
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(animationStyles);
    
    // ===== INITIALISATION =====
    console.log('%c📱 MO Sublimation - Contact 📱', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
    console.log('%cFormulaire de contact prêt !', 'color: #7b2cbf;');
});
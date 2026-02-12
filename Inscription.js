// Fichier: inscription.js
// Rôle: Scripts JavaScript pour la page d'inscription

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== GESTION DES TYPES DE COMPTE =====
    const accountTypeRadios = document.querySelectorAll('input[name="type_compte"]');
    const entrepriseFields = document.getElementById('entreprise-fields');
    const ambassadeurFields = document.getElementById('ambassadeur-fields');
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
    
    function toggleConditionalFields() {
        const selectedType = document.querySelector('input[name="type_compte"]:checked')?.value;
        
        // Cacher tous les champs conditionnels
        if (entrepriseFields) entrepriseFields.style.display = 'none';
        if (ambassadeurFields) ambassadeurFields.style.display = 'none';
        
        // Afficher les champs selon le type sélectionné
        if (selectedType === 'entreprise' && entrepriseFields) {
            entrepriseFields.style.display = 'block';
            document.getElementById('entreprise-nom').required = true;
        } else if (selectedType === 'ambassadeur' && ambassadeurFields) {
            ambassadeurFields.style.display = 'block';
            document.getElementById('ambassadeur-source').required = true;
            document.getElementById('ambassadeur-motivation').required = true;
        }
        
        // Retirer required des champs cachés
        if (selectedType !== 'entreprise' && entrepriseFields) {
            document.getElementById('entreprise-nom').required = false;
        }
        if (selectedType !== 'ambassadeur' && ambassadeurFields) {
            document.getElementById('ambassadeur-source').required = false;
            document.getElementById('ambassadeur-motivation').required = false;
        }
    }
    
    accountTypeRadios.forEach(radio => {
        radio.addEventListener('change', toggleConditionalFields);
    });
    
    // Initialiser l'affichage
    toggleConditionalFields();

    // ===== VALIDATION EN TEMPS RÉEL =====
    
    // Vérification email
    const emailInput = document.getElementById('email');
    let emailTimeout;
    
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            clearTimeout(emailTimeout);
            const email = this.value;
            const errorDiv = document.getElementById('error-email');
            const successDiv = document.getElementById('success-email');
            
            if (!email) {
                errorDiv.textContent = '';
                successDiv.textContent = '';
                return;
            }
            
            if (!isValidEmail(email)) {
                errorDiv.textContent = 'Format d\'email invalide';
                successDiv.textContent = '';
                return;
            }
            
            // Vérifier si l'email existe déjà (AJAX)
            emailTimeout = setTimeout(() => {
                checkEmail(email);
            }, 500);
        });
    }
    
    function checkEmail(email) {
        const errorDiv = document.getElementById('error-email');
        const successDiv = document.getElementById('success-email');
        
        fetch('api/check-email.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'X-Requested-With': 'XMLHttpRequest'
            },
            body: `email=${encodeURIComponent(email)}`
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                errorDiv.textContent = data.error;
                successDiv.textContent = '';
            } else if (data.exists) {
                errorDiv.textContent = 'Cet email est déjà utilisé';
                successDiv.textContent = '';
            } else {
                errorDiv.textContent = '';
                successDiv.innerHTML = '<i class="fas fa-check-circle"></i> Email disponible';
            }
        })
        .catch(error => {
            console.error('Erreur:', error);
        });
    }
    
    // Vérification téléphone
    const phoneInput = document.getElementById('telephone');
    let phoneTimeout;
    
    if (phoneInput) {
        // Formatage automatique
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                if (value.startsWith('509')) {
                    value = '+' + value;
                } else if (!value.startsWith('+')) {
                    value = '+509' + value;
                }
            }
            
            e.target.value = value;
            
            // Vérification
            clearTimeout(phoneTimeout);
            const phone = this.value;
            
            if (phone && phone.length >= 12) {
                phoneTimeout = setTimeout(() => {
                    checkPhone(phone);
                }, 500);
            }
        });
    }
    
    function checkPhone(phone) {
        const errorDiv = document.getElementById('error-telephone');
        const successDiv = document.getElementById('success-telephone');
        
        fetch('api/check-phone.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'X-Requested-With': 'XMLHttpRequest'
            },
            body: `telephone=${encodeURIComponent(phone)}`
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                errorDiv.textContent = data.error;
                successDiv.textContent = '';
            } else if (data.exists) {
                errorDiv.textContent = 'Ce numéro est déjà utilisé';
                successDiv.textContent = '';
            } else {
                errorDiv.textContent = '';
                successDiv.innerHTML = '<i class="fas fa-check-circle"></i> Numéro disponible';
            }
        })
        .catch(error => {
            console.error('Erreur:', error);
        });
    }
    
    // Validation email
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // ===== VALIDATION DU MOT DE PASSE =====
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    const matchDiv = document.querySelector('.password-match');
    
    function checkPasswordStrength(password) {
        let strength = 0;
        
        // Longueur
        if (password.length >= 8) strength += 1;
        if (password.length >= 12) strength += 1;
        
        // Lettres majuscules et minuscules
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 1;
        
        // Chiffres
        if (/[0-9]/.test(password)) strength += 1;
        
        // Caractères spéciaux
        if (/[^a-zA-Z0-9]/.test(password)) strength += 1;
        
        return strength;
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            
            if (password.length === 0) {
                strengthBar.className = 'strength-bar';
                strengthText.textContent = 'Entrez un mot de passe';
                strengthText.style.color = 'var(--text-muted)';
                return;
            }
            
            const strength = checkPasswordStrength(password);
            
            strengthBar.className = 'strength-bar';
            
            if (strength <= 2) {
                strengthBar.classList.add('weak');
                strengthText.textContent = 'Faible';
                strengthText.style.color = '#ff4757';
            } else if (strength <= 3) {
                strengthBar.classList.add('medium');
                strengthText.textContent = 'Moyen';
                strengthText.style.color = '#ffa502';
            } else if (strength <= 4) {
                strengthBar.classList.add('strong');
                strengthText.textContent = 'Fort';
                strengthText.style.color = '#2ed573';
            } else {
                strengthBar.classList.add('very-strong');
                strengthText.textContent = 'Très fort';
                strengthText.style.color = '#00d4ff';
            }
            
            checkPasswordMatch();
        });
    }
    
    function checkPasswordMatch() {
        if (!passwordInput || !confirmPasswordInput) return;
        
        const password = passwordInput.value;
        const confirm = confirmPasswordInput.value;
        
        if (!matchDiv) return;
        
        if (confirm.length === 0) {
            matchDiv.textContent = '';
            return;
        }
        
        if (password === confirm) {
            matchDiv.textContent = '✓ Les mots de passe correspondent';
            matchDiv.className = 'password-match match';
        } else {
            matchDiv.textContent = '✗ Les mots de passe ne correspondent pas';
            matchDiv.className = 'password-match no-match';
        }
    }
    
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', checkPasswordMatch);
    }
    
    // ===== AFFICHER/MASQUER MOT DE PASSE =====
    const toggleButtons = document.querySelectorAll('.toggle-password');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const passwordField = this.parentElement.querySelector('input');
            const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordField.setAttribute('type', type);
            
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    });
    
    // ===== VALIDATION DU FORMULAIRE AVANT SOUMISSION =====
    const inscriptionForm = document.getElementById('inscription-form');
    const submitBtn = document.getElementById('submit-btn');
    
    if (inscriptionForm) {
        inscriptionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Désactiver le bouton pour éviter les doubles soumissions
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Inscription en cours...';
            
            // Récupérer les valeurs
            const prenom = document.getElementById('prenom').value;
            const nom = document.getElementById('nom').value;
            const email = document.getElementById('email').value;
            const telephone = document.getElementById('telephone').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            const acceptTerms = document.getElementById('accept-terms').checked;
            
            // Validations basiques
            let errors = [];
            
            if (!prenom || !nom) errors.push('Veuillez remplir votre prénom et nom');
            if (!email || !isValidEmail(email)) errors.push('Veuillez entrer une adresse email valide');
            if (!telephone || telephone.length < 12) errors.push('Veuillez entrer un numéro de téléphone valide');
            if (password.length < 8) errors.push('Le mot de passe doit contenir au moins 8 caractères');
            if (password !== confirmPassword) errors.push('Les mots de passe ne correspondent pas');
            if (!acceptTerms) errors.push('Vous devez accepter les conditions générales');
            
            if (errors.length > 0) {
                showNotification(errors[0], 'error');
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-user-plus"></i> Créer mon compte';
                return;
            }
            
            // Soumettre le formulaire
            this.submit();
        });
    }
    
    // ===== NOTIFICATION =====
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">&times;</button>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? 'linear-gradient(135deg, #2ed573, #00d4ff)' : 'linear-gradient(135deg, #ff4757, #ff6b81)'};
            color: white;
            border-radius: 50px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
            z-index: 9999;
            display: flex;
            align-items: center;
            gap: 1rem;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
        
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
    
    // ===== ANNÉE COURANTE =====
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
});

// ===== STYLES POUR LES NOTIFICATIONS =====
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
    
    .notification {
        animation: slideIn 0.3s ease;
    }
    
    .notification-close {
        background: transparent;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0 0.5rem;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(style);
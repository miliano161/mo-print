// ===== PAGE PARTENAIRES ENTREPRISE =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== GESTION DES ONGLETS SECTEURS =====
    const secteurTabs = document.querySelectorAll('.secteur-tab');
    const secteurContents = document.querySelectorAll('.secteur-content');
    
    secteurTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const secteur = this.getAttribute('data-secteur');
            
            // Mettre à jour les onglets
            secteurTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Afficher le contenu correspondant
            secteurContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === secteur) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // ===== CALCULATEUR DE PRIX =====
    const produitSelect = document.getElementById('produit');
    const quantiteSlider = document.getElementById('quantite');
    const quantiteValue = document.getElementById('quantite-value');
    const designSelect = document.getElementById('design');
    const prixEstime = document.getElementById('prix-estime');
    const totalEstime = document.getElementById('total-estime');
    
    // Prix de base par produit (HTG)
    const prixBase = {
        tshirt: 1000,
        tasse: 800,
        casquette: 1200,
        stylo: 300,
        sac: 1500,
        autre: 1000
    };
    
    // Multiplicateurs de quantité
    const multiplicateursQuantite = {
        50: 1.0,
        100: 0.9,
        250: 0.8,
        500: 0.7,
        750: 0.65,
        1000: 0.6
    };
    
    // Multiplicateurs de design
    const multiplicateursDesign = {
        simple: 0.9,
        standard: 1.0,
        complexe: 1.5
    };
    
    function calculerPrix() {
        const produit = produitSelect.value;
        const quantite = parseInt(quantiteSlider.value);
        const design = designSelect.value;
        
        // Trouver le multiplicateur de quantité
        let multiQuantite = 1.0;
        for (const [seuil, multi] of Object.entries(multiplicateursQuantite)) {
            if (quantite >= parseInt(seuil)) {
                multiQuantite = multi;
            } else {
                break;
            }
        }
        
        // Calcul du prix
        let prixUnitaire = prixBase[produit] * multiQuantite * multiplicateursDesign[design];
        
        // Arrondir
        prixUnitaire = Math.round(prixUnitaire / 50) * 50;
        
        // Mettre à jour l'affichage
        quantiteValue.textContent = quantite;
        prixEstime.textContent = prixUnitaire.toLocaleString('fr-FR');
        totalEstime.textContent = (prixUnitaire * quantite).toLocaleString('fr-FR') + ' HTG';
    }
    
    // Écouter les changements
    [produitSelect, quantiteSlider, designSelect].forEach(element => {
        element.addEventListener('input', calculerPrix);
        element.addEventListener('change', calculerPrix);
    });
    
    // Initialiser le calcul
    calculerPrix();
    
    // ===== FORMULAIRE DE DEVIS ENTREPRISE =====
    const formDevis = document.getElementById('form-devis-entreprise');
    
    if (formDevis) {
        formDevis.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données du formulaire
            const formData = new FormData(this);
            const entreprise = document.getElementById('nom-entreprise').value;
            const contact = document.getElementById('contact').value;
            const email = document.getElementById('email').value;
            const telephone = document.getElementById('telephone').value;
            const description = document.getElementById('description').value;
            
            // Récupérer les données du calculateur
            const produit = produitSelect.options[produitSelect.selectedIndex].text;
            const quantite = quantiteSlider.value;
            const design = designSelect.options[designSelect.selectedIndex].text;
            const prix = prixEstime.textContent;
            const total = totalEstime.textContent;
            
            // Créer le message WhatsApp
            const message = `🎯 DEMANDE DE DEVIS ENTREPRISE 🎯%0A%0A` +
                           `Entreprise: ${entreprise}%0A` +
                           `Contact: ${contact}%0A` +
                           `Email: ${email}%0A` +
                           `Téléphone: ${telephone}%0A%0A` +
                           `📋 ESTIMATION CALCULÉE:%0A` +
                           `Produit: ${produit}%0A` +
                           `Quantité: ${quantite} unités%0A` +
                           `Design: ${design}%0A` +
                           `Prix unitaire estimé: ${prix} HTG%0A` +
                           `Total estimé: ${total}%0A%0A` +
                           `📝 DESCRIPTION DU PROJET:%0A${description}`;
            
            // Encoder le message pour URL
            const encodedMessage = encodeURIComponent(message);
            
            // Numéro WhatsApp B2B
            const phoneNumber = '50941955178';
            
            // Ouvrir WhatsApp
            window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
            
            // Message de confirmation
            alert('Merci pour votre demande ! Vous allez être redirigé vers WhatsApp pour finaliser votre demande de devis. Notre équipe B2B vous répondra sous 24 heures.');
            
            // Réinitialiser le formulaire
            this.reset();
        });
    }
    
    // ===== ANIMATION DES STATISTIQUES =====
    const stats = document.querySelectorAll('.stat-number');
    
    function animateStats() {
        stats.forEach(stat => {
            const target = parseInt(stat.textContent);
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + (stat.textContent.includes('+') ? '+' : '');
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + (stat.textContent.includes('+') ? '+' : '');
                }
            }, 30);
        });
    }
    
    // Observer les stats
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat').forEach(stat => {
        statsObserver.observe(stat);
    });
    
    // ===== GESTION DES FICHIERS =====
    const fileInput = document.getElementById('fichier');
    
    if (fileInput) {
        fileInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                // Vérifier la taille (5MB max)
                if (file.size > 5 * 1024 * 1024) {
                    alert('Le fichier est trop volumineux (max 5MB).');
                    this.value = '';
                    return;
                }
                
                // Vérifier l'extension
                const allowedExtensions = /(\.jpg|\.jpeg|\.png|\.pdf|\.ai)$/i;
                if (!allowedExtensions.exec(file.name)) {
                    alert('Format de fichier non supporté. Formats acceptés: JPG, PNG, PDF, AI.');
                    this.value = '';
                }
            }
        });
    }
    
    // ===== SCROLL SMOOTH VERS LE DEVIS =====
    document.querySelectorAll('a[href="#devis"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('devis').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    });
    
    // ===== INITIALISATION =====
    console.log('%c🏢 MO Sublimation - Page Entreprise 🏢', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
    console.log('%cPage partenaires entreprise chargée avec succès', 'color: #7b2cbf;');
    
    // Mettre à jour l'année dans le footer
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
});
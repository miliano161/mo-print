// ===== PAGE LIVRAISON =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== INITIALISATION =====
    
    function initLivraison() {
        // Initialiser le calculateur
        initCalculateur();
        
        // Initialiser le suivi
        initSuivi();
        
        // Initialiser la carte
        initCarte();
        
        // Initialiser la FAQ
        initFAQ();
        
        // Mettre à jour l'année
        updateCurrentYear();
        
        console.log('%c🚚 MO Sublimation - Livraison initialisée', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
    }
    
    // ===== CALCULATEUR DE LIVRAISON =====
    
    function initCalculateur() {
        const btnCalculer = document.getElementById('calculer-livraison');
        const zoneSelect = document.getElementById('zone-livraison');
        const typeSelect = document.getElementById('type-commande');
        const urgenceRadios = document.querySelectorAll('input[name="urgence"]');
        
        if (!btnCalculer) return;
        
        btnCalculer.addEventListener('click', calculerLivraison);
        
        // Écouter les changements pour calcul automatique (optionnel)
        // zoneSelect.addEventListener('change', calculerLivraison);
        // typeSelect.addEventListener('change', calculerLivraison);
        // urgenceRadios.forEach(radio => {
        //     radio.addEventListener('change', calculerLivraison);
        // });
    }
    
    function calculerLivraison() {
        const zone = document.getElementById('zone-livraison').value;
        const type = document.getElementById('type-commande').value;
        const urgence = document.querySelector('input[name="urgence"]:checked').value;
        
        // Validation
        if (!zone) {
            afficherMessage('Veuillez sélectionner une zone de livraison', 'error');
            return;
        }
        
        // Données de tarification
        const tarifs = getTarifsLivraison(zone, type, urgence);
        
        // Mettre à jour l'affichage
        document.getElementById('result-zone').textContent = getZoneLabel(zone);
        document.getElementById('result-delai').textContent = tarifs.delai;
        document.getElementById('result-frais').textContent = formatPrix(tarifs.frais);
        document.getElementById('result-type').textContent = getTypeLabel(type);
        document.getElementById('result-total').textContent = formatPrix(tarifs.total);
        
        // Animation
        animerCalculLivraison();
    }
    
    function getTarifsLivraison(zone, type, urgence) {
        // Prix de base par zone
        let prixBase = 0;
        let delaiBase = '';
        
        switch(zone) {
            case 'port-au-prince-centre':
                prixBase = 250;
                delaiBase = '24-48h';
                break;
            case 'port-au-prince':
                prixBase = 300;
                delaiBase = '24-48h';
                break;
            case 'petion-ville':
                prixBase = 300;
                delaiBase = '24-48h';
                break;
            case 'delmas':
                prixBase = 300;
                delaiBase = '24-48h';
                break;
            case 'carrefour':
                prixBase = 350;
                delaiBase = '48-72h';
                break;
            case 'tabarre':
                prixBase = 350;
                delaiBase = '48-72h';
                break;
            case 'croix-des-bouquets':
                prixBase = 400;
                delaiBase = '48-72h';
                break;
            case 'province-nord':
                prixBase = 1500;
                delaiBase = '5-7 jours';
                break;
            case 'province-sud':
                prixBase = 1500;
                delaiBase = '5-7 jours';
                break;
            case 'province-artibonite':
                prixBase = 1200;
                delaiBase = '4-6 jours';
                break;
            case 'province-autres':
                prixBase = 1800;
                delaiBase = '6-8 jours';
                break;
            default:
                prixBase = 0;
                delaiBase = '-';
        }
        
        // Multiplicateur selon le type de commande
        let multiplicateurType = 1;
        switch(type) {
            case 'moyenne':
                multiplicateurType = 1.3;
                break;
            case 'gros-volume':
                multiplicateurType = 1.7;
                break;
        }
        
        // Multiplicateur selon l'urgence
        let multiplicateurUrgence = 1;
        if (urgence === 'express') {
            multiplicateurUrgence = 1.5;
            // Ajustement du délai pour express
            if (delaiBase.includes('24-48h')) delaiBase = '24h';
            if (delaiBase.includes('48-72h')) delaiBase = '48h';
            if (delaiBase.includes('jours')) {
                const jours = parseInt(delaiBase);
                delaiBase = `${Math.max(1, Math.floor(jours/2))}-${Math.max(2, Math.floor(jours/1.5))} jours`;
            }
        }
        
        // Calcul final
        const frais = Math.round(prixBase * multiplicateurType * multiplicateurUrgence / 50) * 50;
        
        return {
            frais: frais,
            total: frais,
            delai: delaiBase
        };
    }
    
    function getZoneLabel(zoneValue) {
        const zones = {
            'port-au-prince-centre': 'Port-au-Prince (Centre)',
            'port-au-prince': 'Port-au-Prince',
            'petion-ville': 'Pétion-Ville',
            'delmas': 'Delmas',
            'carrefour': 'Carrefour',
            'tabarre': 'Tabarre',
            'croix-des-bouquets': 'Croix-des-Bouquets',
            'province-nord': 'Province (Nord)',
            'province-sud': 'Province (Sud)',
            'province-artibonite': 'Province (Artibonite)',
            'province-autres': 'Autres provinces'
        };
        return zones[zoneValue] || zoneValue;
    }
    
    function getTypeLabel(typeValue) {
        const types = {
            'standard': 'Standard',
            'moyenne': 'Moyenne',
            'gros-volume': 'Gros volume'
        };
        return types[typeValue] || typeValue;
    }
    
    function formatPrix(prix) {
        return prix.toLocaleString('fr-FR') + ' HTG';
    }
    
    function animerCalculLivraison() {
        const totalElement = document.getElementById('result-total');
        const currentValue = parseInt(totalElement.textContent.replace(/\D/g, '')) || 0;
        const targetValue = parseInt(document.getElementById('result-total').textContent.replace(/\D/g, '')) || 0;
        
        if (currentValue === targetValue) return;
        
        let current = currentValue;
        const step = Math.max(1, Math.abs(targetValue - currentValue) / 20);
        
        const interval = setInterval(() => {
            if (targetValue > currentValue) {
                current += step;
                if (current >= targetValue) {
                    current = targetValue;
                    clearInterval(interval);
                }
            } else {
                current -= step;
                if (current <= targetValue) {
                    current = targetValue;
                    clearInterval(interval);
                }
            }
            
            totalElement.textContent = Math.round(current).toLocaleString('fr-FR') + ' HTG';
            totalElement.style.transform = 'scale(1.1)';
            setTimeout(() => {
                totalElement.style.transform = 'scale(1)';
            }, 100);
        }, 30);
    }
    
    // ===== SUIVI DE COMMANDE =====
    
    function initSuivi() {
        const btnSuivre = document.getElementById('suivre-commande');
        
        if (!btnSuivre) return;
        
        btnSuivre.addEventListener('click', function() {
            suivreCommande();
        });
        
        // Permettre Enter pour valider
        const inputs = document.querySelectorAll('#numero-commande, #whatsapp-suivi');
        inputs.forEach(input => {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    suivreCommande();
                }
            });
        });
    }
    
    function suivreCommande() {
        const numeroCommande = document.getElementById('numero-commande').value.trim();
        const whatsapp = document.getElementById('whatsapp-suivi').value.trim();
        
        // Validation
        if (!numeroCommande) {
            afficherMessage('Veuillez entrer votre numéro de commande', 'error');
            return;
        }
        
        if (!whatsapp) {
            afficherMessage('Veuillez entrer votre numéro WhatsApp', 'error');
            return;
        }
        
        // Format validation
        const regexCommande = /^MOSUB-\d{4}-\d{3}$/;
        if (!regexCommande.test(numeroCommande)) {
            afficherMessage('Format de numéro de commande invalide. Exemple: MOSUB-2024-001', 'error');
            return;
        }
        
        const regexWhatsapp = /^509\d{8}$/;
        if (!regexWhatsapp.test(whatsapp.replace(/\D/g, ''))) {
            afficherMessage('Format de numéro WhatsApp invalide. Exemple: 50941955178', 'error');
            return;
        }
        
        // Simulation de recherche de commande
        const commande = simulerRechercheCommande(numeroCommande, whatsapp);
        
        // Mettre à jour l'affichage
        afficherEtatCommande(commande);
        
        // Message de confirmation
        afficherMessage('Commande trouvée ! État mis à jour.', 'success');
    }
    
    function simulerRechercheCommande(numero, whatsapp) {
        // Simulation de données (à remplacer par une vraie API)
        const etatsPossibles = [
            {
                etat: 'confirmed',
                etapes: [
                    { etape: 1, date: '2024-03-15 10:30', active: true },
                    { etape: 2, date: null, active: false },
                    { etape: 3, date: null, active: false },
                    { etape: 4, date: null, active: false },
                    { etape: 5, date: null, active: false }
                ]
            },
            {
                etat: 'production',
                etapes: [
                    { etape: 1, date: '2024-03-14 09:15', active: true },
                    { etape: 2, date: '2024-03-15 14:20', active: true },
                    { etape: 3, date: null, active: false },
                    { etape: 4, date: null, active: false },
                    { etape: 5, date: null, active: false }
                ]
            },
            {
                etat: 'ready',
                etapes: [
                    { etape: 1, date: '2024-03-13 11:45', active: true },
                    { etape: 2, date: '2024-03-14 16:30', active: true },
                    { etape: 3, date: '2024-03-15 10:00', active: true },
                    { etape: 4, date: null, active: false },
                    { etape: 5, date: null, active: false }
                ]
            },
            {
                etat: 'shipping',
                etapes: [
                    { etape: 1, date: '2024-03-12 09:00', active: true },
                    { etape: 2, date: '2024-03-13 14:15', active: true },
                    { etape: 3, date: '2024-03-14 11:30', active: true },
                    { etape: 4, date: '2024-03-15 08:45', active: true },
                    { etape: 5, date: null, active: false }
                ]
            },
            {
                etat: 'delivered',
                etapes: [
                    { etape: 1, date: '2024-03-10 10:20', active: true },
                    { etape: 2, date: '2024-03-11 15:45', active: true },
                    { etape: 3, date: '2024-03-12 09:30', active: true },
                    { etape: 4, date: '2024-03-13 14:00', active: true },
                    { etape: 5, date: '2024-03-14 16:15', active: true }
                ]
            }
        ];
        
        // Choisir un état aléatoire pour la démo
        const randomIndex = Math.floor(Math.random() * etatsPossibles.length);
        const etat = etatsPossibles[randomIndex];
        
        return {
            numero: numero,
            whatsapp: whatsapp,
            etat: etat.etat,
            etapes: etat.etapes,
            dateCreation: '2024-03-10',
            articles: ['T-shirt personnalisé', 'Tasse personnalisée'],
            montant: '2,500 HTG',
            zone: 'Port-au-Prince'
        };
    }
    
    function afficherEtatCommande(commande) {
        // Afficher le numéro de commande
        document.getElementById('commande-numero-display').textContent = commande.numero;
        
        // Mettre à jour la timeline
        const steps = document.querySelectorAll('.timeline-step');
        
        steps.forEach((step, index) => {
            const etapeInfo = commande.etapes[index];
            
            if (etapeInfo.active) {
                step.classList.add('active');
                if (etapeInfo.date) {
                    step.classList.add('completed');
                    const dateElement = step.querySelector('.step-date');
                    if (dateElement) {
                        dateElement.textContent = formatDate(etapeInfo.date);
                    }
                }
            } else {
                step.classList.remove('active', 'completed');
                const dateElement = step.querySelector('.step-date');
                if (dateElement) {
                    dateElement.textContent = '-';
                }
            }
        });
        
        // Animation
        animerTimeline();
    }
    
    function formatDate(dateString) {
        if (!dateString) return '-';
        
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
    
    function animerTimeline() {
        const steps = document.querySelectorAll('.timeline-step');
        
        steps.forEach((step, index) => {
            step.style.opacity = '0';
            step.style.transform = 'translateX(-20px)';
            step.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            step.style.transitionDelay = `${index * 0.2}s`;
            
            setTimeout(() => {
                step.style.opacity = '1';
                step.style.transform = 'translateX(0)';
            }, 100);
        });
    }
    
    // ===== CARTE INTERACTIVE =====
    
    function initCarte() {
        const mapElement = document.getElementById('map');
        
        if (!mapElement) return;
        
        try {
            // Coordonnées d'Haïti (Port-au-Prince)
            const haitiCoords = [18.5944, -72.3074];
            
            // Initialiser la carte
            const map = L.map('map').setView(haitiCoords, 8);
            
            // Ajouter le fond de carte
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 18
            }).addTo(map);
            
            // Marqueurs pour les zones de livraison
            const zones = [
                {
                    nom: 'Port-au-Prince',
                    coords: [18.5944, -72.3074],
                    zone: 1,
                    delai: '24-48h',
                    couleur: '#00d4ff'
                },
                {
                    nom: 'Pétion-Ville',
                    coords: [18.5125, -72.2856],
                    zone: 1,
                    delai: '24-48h',
                    couleur: '#00d4ff'
                },
                {
                    nom: 'Delmas',
                    coords: [18.5500, -72.3000],
                    zone: 1,
                    delai: '24-48h',
                    couleur: '#00d4ff'
                },
                {
                    nom: 'Carrefour',
                    coords: [18.5342, -72.3950],
                    zone: 1,
                    delai: '48-72h',
                    couleur: '#00d4ff'
                },
                {
                    nom: 'Cap-Haïtien',
                    coords: [19.7596, -72.1982],
                    zone: 2,
                    delai: '5-7 jours',
                    couleur: '#7b2cbf'
                },
                {
                    nom: 'Gonaïves',
                    coords: [19.4456, -72.6882],
                    zone: 2,
                    delai: '4-6 jours',
                    couleur: '#7b2cbf'
                },
                {
                    nom: 'Jacmel',
                    coords: [18.2343, -72.5347],
                    zone: 2,
                    delai: '3-5 jours',
                    couleur: '#7b2cbf'
                },
                {
                    nom: 'Les Cayes',
                    coords: [18.2000, -73.7500],
                    zone: 3,
                    delai: '5-7 jours',
                    couleur: '#ff6b6b'
                },
                {
                    nom: 'Jérémie',
                    coords: [18.6500, -74.1167],
                    zone: 3,
                    delai: '6-8 jours',
                    couleur: '#ff6b6b'
                }
            ];
            
            // Ajouter les marqueurs
            zones.forEach(zone => {
                const marker = L.circleMarker(zone.coords, {
                    color: zone.couleur,
                    fillColor: zone.couleur,
                    fillOpacity: 0.7,
                    radius: 8
                }).addTo(map);
                
                marker.bindPopup(`
                    <div style="text-align: center;">
                        <h4 style="margin: 0 0 5px 0; color: ${zone.couleur};">${zone.nom}</h4>
                        <p style="margin: 0;"><strong>Zone:</strong> ${zone.zone}</p>
                        <p style="margin: 0;"><strong>Délai:</strong> ${zone.delai}</p>
                    </div>
                `);
            });
            
            // Marqueur pour l'atelier MO Sublimation
            const atelierIcon = L.divIcon({
                html: '<i class="fas fa-warehouse" style="color: #7b2cbf; font-size: 24px;"></i>',
                iconSize: [24, 24],
                className: 'atelier-marker'
            });
            
            L.marker([18.5944, -72.3074], { icon: atelierIcon })
                .addTo(map)
                .bindPopup(`
                    <div style="text-align: center;">
                        <h4 style="margin: 0 0 5px 0; color: #7b2cbf;">Atelier MO Sublimation</h4>
                        <p style="margin: 0;"><strong>Localisation:</strong> Port-au-Prince</p>
                        <p style="margin: 0;"><strong>Retrait gratuit possible</strong></p>
                    </div>
                `);
            
            // Style pour le marqueur atelier
            const style = document.createElement('style');
            style.textContent = `
                .atelier-marker {
                    background: none;
                    border: none;
                }
            `;
            document.head.appendChild(style);
            
        } catch (error) {
            console.error('Erreur initialisation carte:', error);
            // Fallback : image de carte statique
            mapElement.innerHTML = `
                <div style="width: 100%; height: 100%; background: rgba(0, 0, 0, 0.1); 
                          display: flex; align-items: center; justify-content: center; 
                          border-radius: var(--border-radius);">
                    <div style="text-align: center; color: var(--text-secondary);">
                        <i class="fas fa-map" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                        <p>Carte non disponible<br><small>Connexion requise</small></p>
                    </div>
                </div>
            `;
        }
    }
    
    // ===== FAQ =====
    
    function initFAQ() {
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        faqQuestions.forEach(question => {
            question.addEventListener('click', function() {
                const item = this.parentElement;
                item.classList.toggle('active');
                
                // Fermer les autres items (optionnel)
                // faqQuestions.forEach(otherQuestion => {
                //     if (otherQuestion !== this) {
                //         otherQuestion.parentElement.classList.remove('active');
                //     }
                // });
            });
        });
    }
    
    // ===== UTILITAIRE =====
    
    function afficherMessage(message, type = 'info') {
        // Créer le message
        const messageDiv = document.createElement('div');
        messageDiv.className = `message-${type} glass`;
        messageDiv.innerHTML = `
            <div style="padding: 1rem; display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}" 
                       style="color: ${type === 'success' ? 'var(--success-color)' : type === 'error' ? 'var(--warning-color)' : 'var(--primary-color)'}"></i>
                    <p style="margin: 0; color: var(--text-secondary);">${message}</p>
                </div>
                <button class="close-message" style="background: none; border: none; color: var(--text-muted); cursor: pointer;">&times;</button>
            </div>
        `;
        
        // Styles
        messageDiv.style.position = 'fixed';
        messageDiv.style.top = '20px';
        messageDiv.style.right = '20px';
        messageDiv.style.zIndex = '9999';
        messageDiv.style.maxWidth = '400px';
        messageDiv.style.borderLeft = `4px solid ${type === 'success' ? 'var(--success-color)' : type === 'error' ? 'var(--warning-color)' : 'var(--primary-color)'}`;
        messageDiv.style.animation = 'slideInRight 0.3s ease';
        
        // Ajouter au DOM
        document.body.appendChild(messageDiv);
        
        // Fermer le message
        messageDiv.querySelector('.close-message').addEventListener('click', function() {
            messageDiv.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                messageDiv.remove();
            }, 300);
        });
        
        // Fermer automatiquement après 5 secondes
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => {
                    messageDiv.remove();
                }, 300);
            }
        }, 5000);
    }
    
    function updateCurrentYear() {
        const yearElement = document.getElementById('current-year');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }
    
    // ===== ANIMATIONS CSS =====
    
    const animations = document.createElement('style');
    animations.textContent = `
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
        
        .message-success {
            background: rgba(0, 255, 136, 0.1) !important;
        }
        
        .message-error {
            background: rgba(255, 170, 0, 0.1) !important;
        }
        
        .message-info {
            background: rgba(0, 212, 255, 0.1) !important;
        }
    `;
    document.head.appendChild(animations);
    
    // ===== INITIALISATION =====
    
    initLivraison();
    
    // Animation des sections au scroll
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
    
    // Observer les sections
    document.querySelectorAll('.processus-step, .faq-item, .zone-category').forEach(el => {
        observer.observe(el);
    });
});
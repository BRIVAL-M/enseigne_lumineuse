document.addEventListener('DOMContentLoaded', () => {
    const inputOverlay = document.getElementById('inputOverlay');
    const topText = document.getElementById('topText');
    const middleText = document.getElementById('middleText');
    const bottomText = document.getElementById('bottomText');

    const topTextInput = document.getElementById('topTextInput');
    const middleTextInput = document.getElementById('middleTextInput');
    const bottomTextInput = document.getElementById('bottomTextInput');

    let enterPressCount = 0;

    // Fonction pour demander le mode plein écran
    function toggleFullScreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log(`Erreur de plein écran: ${err.message}`);
            });
        }
    }

    // Fonction pour appliquer les animations aux textes après la validation
    function updatePanelDisplay() {
        // Ligne du haut (Clignotement lent + Changement de couleur)
        topText.textContent = topTextInput.value.toUpperCase();
        topText.style.animation = 'slow-blink 4s infinite alternate, top-color-change 5s infinite alternate';
        // La couleur initiale est définie par CSS, l'animation la gérera
        topText.style.setProperty('--color', 'var(--top-color-start)');

        // Ligne du milieu (Clignotement rapide + Changement de couleur dynamique)
        middleText.textContent = middleTextInput.value.toUpperCase();
        middleText.style.animation = 'fast-blink 1s infinite step-end, middle-color-cycle 6s infinite alternate';
        // La couleur initiale est définie par CSS, l'animation la gérera
        middleText.style.setProperty('--color', 'var(--middle-color-start)');

        // Ligne du bas (Pulsation / Changement de couleur)
        bottomText.textContent = bottomTextInput.value.toUpperCase();
        bottomText.style.animation = 'pulse-color 3s infinite alternate';
        // La couleur initiale est définie par CSS, l'animation la gérera
        bottomText.style.setProperty('--color', 'var(--bottom-color-start)');
    }


    // Gestion de l'événement clavier
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();

            if (!document.fullscreenElement) {
                toggleFullScreen();
            }

            enterPressCount++;

            if (enterPressCount === 1) {
                // 1ère fois : Afficher la div d'input
                inputOverlay.style.display = 'flex';

            } else if (enterPressCount === 2) {
                // 2ème fois : Mettre à jour et afficher les textes
                updatePanelDisplay();
                
                // Cacher l'overlay
                inputOverlay.style.display = 'none';
                
                // Réinitialiser le compteur
                enterPressCount = 0; 
            }
        }
    });

    // --- Initialisation au chargement de la page ---
    inputOverlay.style.display = 'none';
    
    // Efface les textes initiaux pour afficher "PRESS ENTER"
    topText.textContent = "";
    bottomText.textContent = "";
    
    middleText.textContent = "PRESS ENTER";
    middleText.style.setProperty('--color', '#FFFF00'); // Jaune vif pour l'instruction
    middleText.style.animation = 'fast-blink 1s infinite step-end'; // Seulement clignotement rapide

    // Après 3 secondes, on affiche les textes initiaux avec leurs animations complètes
    setTimeout(() => {
        updatePanelDisplay();
    }, 3000);
});
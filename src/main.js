// Sélection des éléments
const cartCountElement = document.getElementById('cart-count'); // La cible (le badge)
const addButtons = document.querySelectorAll('.add-to-cart');   // Les déclencheurs

let count = 1; // On commence à 1 selon la maquette

/**
 * Fonction principale d'animation
 */
function animateToCart(startElement) {
    // 1. Repérage des positions
    // On part du centre du bouton cliqué
    const startRect = startElement.getBoundingClientRect();
    const startX = startRect.left;
    const startY = startRect.top;

    // On vise le centre du BADGE rouge/jaune (pas tout le bouton panier)
    const endRect = cartCountElement.getBoundingClientRect();
    const endX = endRect.left;
    const endY = endRect.top;

    // Calcul des distances
    const deltaX = endX - startX;
    const deltaY = endY - startY;

    // 2. Création de la structure HTML pour la courbe (Nested Divs)
    // Wrapper X : gère le mouvement horizontal
    const wrapperX = document.createElement('div');
    wrapperX.style.position = 'fixed';
    wrapperX.style.left = `${startX}px`;
    wrapperX.style.top = `${startY}px`;
    wrapperX.style.zIndex = '9999';
    wrapperX.style.pointerEvents = 'none';
    // Transition linéaire pour X
    wrapperX.style.transition = 'transform 1.8s cubic-bezier(0.62, 0.00, 0.77, 1.00)';

    // Wrapper Y : gère le mouvement vertical (dans le wrapper X)
    const wrapperY = document.createElement('div');
    // Cubic-bezier pour simuler une courbe/gravité (démarre doucement en Y, accélère à la fin)
    wrapperY.style.transition = 'transform 1.8s cubic-bezier(0.39, 0.01, 0.54, 1.00)'; 
    
    // La Bulle (Le visuel blanc)
    const bubble = document.createElement('div');
    bubble.className = 'w-10 h-10 bg-white rounded-full shadow-lg';
    // État initial : minuscule (scale 0)
    bubble.style.transform = 'scale(0)';
    bubble.style.transition = 'transform 0.2s ease-out'; // Transition rapide pour le pop
    

    // Assemblage
    wrapperY.appendChild(bubble);
    wrapperX.appendChild(wrapperY);
    document.body.appendChild(wrapperX);

    const img = document.createElement('img');
    img.src = '/griffe.svg'; // Le chemin absolu depuis le dossier public
    img.alt = 'Animation produit';
    img.className = 'w-full h-full p-2 object-contain drop-shadow-md'; // object-contain évite de déformer le svg

    bubble.appendChild(img);

    // --- SÉQUENCE D'ANIMATION ---

    // Étape A : Apparition (0 -> 100%)
    // On utilise un requestAnimationFrame pour s'assurer que le DOM est prêt
    requestAnimationFrame(() => {
        bubble.style.transform = 'scale(1)';
    });

    // Étape B : Le vol (après que la bulle soit apparue)
    setTimeout(() => {
        // Mouvement X
        wrapperX.style.transform = `translateX(${deltaX}px)`;
        // Mouvement Y
        wrapperY.style.transform = `translateY(${deltaY}px)`;
    }, 150); // Petit délai pour laisser le temps de grandir

    // Étape C : Rétrécir à l'arrivée
    // On lance ça un peu avant la fin du vol (à 700ms sur les 800ms de trajet)
    setTimeout(() => {
        bubble.style.transform = 'scale(0)';
    }, 1800);

    // Étape D : Nettoyage et Mise à jour du Panier
    setTimeout(() => {
        wrapperX.remove(); // On supprime l'élément volant
        incrementCart();   // On met à jour le compteur
    }, 1950); // 150 (délai) + 800 (vol) = 950ms
}

/**
 * Mise à jour du panier et effet "Pulse"
 */
function incrementCart() {
    count++;
    cartCountElement.textContent = count;

    // Effet Pulse sur le badge spécifiquement
    // On utilise une transformation Tailwind via JS
    cartCountElement.classList.add('scale-150', 'bg-white', 'text-black'); // Gros zoom + flash blanc
    cartCountElement.classList.remove('bg-yellow-500'); // On enlève temporairement la couleur jaune

    // Retour à la normale
    setTimeout(() => {
        cartCountElement.classList.remove('scale-150', 'bg-white', 'text-black');
        cartCountElement.classList.add('transition-all', 'duration-300', 'bg-yellow-500'); // Retour doux
    }, 200);
}

// Ajout des écouteurs
addButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Empêcher le spam clic
        button.disabled = true;
        
        // Lancer l'animation
        animateToCart(button);

        // Réactiver le bouton après l'anim
        setTimeout(() => {
            button.disabled = false;
        }, 1000);
    });
});
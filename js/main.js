document.addEventListener("DOMContentLoaded", function() {

    loadNavbar();

    loadFooter();

});



/**

 * Charge la Barre de Navigation

 */function loadNavbar() {

    fetch("Components/navbar.html")

        .then(res => {

            if (!res.ok) throw new Error("Fichier navbar.html introuvable");

            return res.text();

        })

        .then(data => {

            const navbarContainer = document.getElementById("navbar");

            if (!navbarContainer) return;

            

            navbarContainer.innerHTML = data;



            // --- 1. Logique du Lien Actif ---

            highlightActiveLink();



            // --- 2. Logique du Menu Burger ---

            const burger = document.getElementById("burger");

            const menu = document.getElementById("menu");

            

            if (burger && menu) {

                burger.addEventListener("click", function() {

                    menu.classList.toggle("hidden");

                    document.body.classList.toggle("overflow-hidden");

                });



                const menuLinks = menu.querySelectorAll("a");

                menuLinks.forEach(link => {

                    link.addEventListener("click", () => {

                        menu.classList.add("hidden");

                        document.body.classList.remove("overflow-hidden");

                    });

                });

            }

        })

        .catch(err => console.error("Erreur Navbar :", err));

}


/**

 * Fonction pour surligner le lien de la page actuelle

 */

function highlightActiveLink() {

    // Récupère le nom du fichier actuel (ex: "projet.html")

    // Si on est à la racine "/", on considère que c'est "index.html"

    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    

    // On sélectionne tous les liens dans la nav et le menu mobile

    const links = document.querySelectorAll("nav a, #menu a");



    links.forEach(link => {

        const href = link.getAttribute("href");



        // Si le href correspond au chemin actuel

        if (href === currentPath) {

            // On ajoute la couleur orange et on s'assure que le texte reste gras

            link.classList.add("text-[#ff8c00]");

            // On retire la couleur blanche initiale pour éviter les conflits

            link.classList.remove("text-white");

        }

    });

}



/**

 * Charge le Pied de Page (Footer)

 */

function loadFooter() {

    fetch("Components/footer.html")

        .then(res => {

            if (!res.ok) throw new Error("Fichier footer.html introuvable");

            return res.text();

        })

        .then(data => {

            const footerContainer = document.getElementById("footer");

            if (footerContainer) {

                footerContainer.innerHTML = data;

            }

        })

        .catch(err => console.error("Erreur Footer :", err));

}




// On utilise un objet pour éviter de polluer l'espace global
const GalleryApp = {
    currentImages: [],
    currentIdx: 0,

    init() {
        // Cette fonction peut servir à initialiser des écouteurs si besoin
    },

    open(card) {
        // On récupère la modal AU MOMENT du clic pour être sûr qu'elle existe
        const modal = document.getElementById('gallery-modal');
        if (!modal) return console.error("Modal introuvable dans le DOM");

        const category = card.dataset.category;
        const title = card.dataset.title;
        const desc = card.dataset.desc;
        
        if (!card.dataset.images) return;
        
        this.currentImages = card.dataset.images.split(',').map(s => s.trim());
        this.currentIdx = 0;

        // Mise à jour textes
        document.getElementById('modal-title').innerText = title;
        document.getElementById('modal-desc').innerText = desc;

        // Suggestions
        const suggestionsBox = document.getElementById('modal-suggestions');
        if (suggestionsBox) {
            suggestionsBox.innerHTML = "";
            document.querySelectorAll('.project-card').forEach(p => {
                if(p.dataset.category === category && p !== card) {
                    const thumb = p.querySelector('img').src;
                    const pTitle = p.querySelector('h3').innerText;
                    const item = document.createElement('div');
                    item.className = "min-w-[140px] cursor-pointer group/item";
                    item.innerHTML = `
                        <div class="h-20 w-full overflow-hidden rounded-lg mb-2 bg-gray-100">
                            <img src="${thumb}" class="w-full h-full object-cover opacity-70 group-hover/item:opacity-100 transition-all">
                        </div>
                        <p class="text-[10px] font-bold text-gray-600 truncate uppercase">${pTitle}</p>
                    `;
                    item.onclick = () => this.open(p);
                    suggestionsBox.appendChild(item);
                }
            });
        }

        this.updateUI(true);

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        setTimeout(() => modal.classList.add('opacity-100'), 10);
        document.body.classList.add('no-scroll');
    },

    updateUI(init = false) {
        const img = document.getElementById('modal-img');
        if (!img) return;
        
        img.style.opacity = '0';
        setTimeout(() => {
            img.src = this.currentImages[this.currentIdx];
            document.getElementById('modal-counter').innerText = `PHOTO ${this.currentIdx + 1} / ${this.currentImages.length}`;
            const dots = document.getElementById('modal-dots');
            if (dots) {
                dots.innerHTML = this.currentImages.map((_, i) => 
                    `<span class="dot ${i === this.currentIdx ? 'active' : ''}"></span>`
                ).join('');
            }
            img.style.opacity = '1';
        }, init ? 0 : 200);
    },

    next() {
        this.currentIdx = (this.currentIdx + 1) % this.currentImages.length;
        this.updateUI();
    },

    prev() {
        this.currentIdx = (this.currentIdx - 1 + this.currentImages.length) % this.currentImages.length;
        this.updateUI();
    },

    close() {
        const modal = document.getElementById('gallery-modal');
        modal.classList.remove('opacity-100');
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.classList.remove('no-scroll');
        }, 500);
    }
};

// Fonctions globales pour tes attributs onclick=""
function openGallery(card) { GalleryApp.open(card); }
function next() { GalleryApp.next(); }
function prev() { GalleryApp.prev(); }
function closeGallery() { GalleryApp.close(); }

// Filtrage (Indépendant)
function filterProjects(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active-tab'));
    btn.classList.add('active-tab');
    document.querySelectorAll('.project-card').forEach(c => {
        c.style.display = (cat === 'tout' || c.dataset.category === cat) ? 'block' : 'none';
    });
}




//Api



document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Empêche le rechargement de la page

            // Récupération des données du formulaire
            const formData = {
                nom: document.getElementById('nom').value,
                telephone: document.getElementById('telephone').value,
                sujet: document.getElementById('sujet').value,
                message: document.getElementById('message').value
            };

            // Affichage d'un état de chargement avec SweetAlert2 (déjà inclus dans votre HTML)
            Swal.fire({
                title: 'Envoi en cours...',
                didOpen: () => {
                    Swal.showLoading();
                },
                allowOutsideClick: false
            });

            try {
                const response = await fetch('http://127.0.0.1:8000/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (response.ok) {
                    // Succès
                    Swal.fire({
                        icon: 'success',
                        title: 'Message envoyé !',
                        text: 'Merci, nous vous recontacterons très prochainement.',
                        confirmButtonColor: '#064e3b' // Vert emerald-900
                    });
                    contactForm.reset(); // Vide le formulaire
                } else {
                    // Erreur serveur (ex: validation)
                    throw new Error(result.message || 'Une erreur est survenue lors de l\'envoi.');
                }
            } catch (error) {
                // Erreur réseau ou autre
                Swal.fire({
                    icon: 'error',
                    title: 'Oups...',
                    text: error.message,
                    confirmButtonColor: '#ea580c' // Orange-600
                });
            }
        });
    }
});








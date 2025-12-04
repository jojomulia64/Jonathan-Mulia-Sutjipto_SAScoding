// Database Resep (Bisa ditambah sesuai keinginan)
const recipes = [
    {
        id: 1,
        title: "Nasi Goreng Spesial",
        category: "makanan",
        image: "asset/nasi goreng.jpg",
        description: "Nasi goreng lezat dengan bumbu rahasia dan telur mata sapi.",
        ingredients: ["2 piring nasi putih", "2 butir telur", "3 siung bawang merah", "2 sdm kecap manis", "Garam & Merica"],
        steps: ["Tumis bawang merah hingga harum.", "Masukkan telur, orak-arik.", "Masukkan nasi dan bumbu.", "Aduk rata hingga matang."],
        video: "https://www.youtube.com/embed/k4Jik5eZ2z8" // Contoh ID Video Youtube
    },
    {
        id: 2,
        title: "Es Teh Lemon Segar",
        category: "minuman",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Minuman penyegar dahaga yang sempurna untuk hari panas.",
        ingredients: ["1 kantong teh celup", "2 sdm gula pasir", "1/2 buah lemon", "Es batu secukupnya", "250ml air panas"],
        steps: ["Seduh teh dengan air panas.", "Tambahkan gula, aduk rata.", "Peras lemon.", "Tambahkan es batu."],
        video: "https://www.youtube.com/embed/y5d8vjJbQj4"
    },
    {
        id: 3,
        title: "Rendang Daging Sapi",
        category: "makanan",
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Masakan daging sapi asli Indonesia yang kaya rempah.",
        ingredients: ["500gr daging sapi", "1 liter santan", "Bumbu rendang instan/ulek", "Daun jeruk & sereh"],
        steps: ["Rebus daging dengan santan cair.", "Masukkan bumbu halus.", "Masak dengan api kecil hingga santan mengering.", "Aduk terus agar tidak gosong."],
        video: "https://www.youtube.com/embed/Q6v0h_iGGoE"
    },
    {
        id: 4,
        title: "Pancake Fluffy",
        category: "dessert",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Pancake lembut ala Jepang yang meleleh di mulut.",
        ingredients: ["2 butir telur", "30ml susu cair", "35gr tepung terigu", "25gr gula pasir"],
        steps: ["Pisahkan kuning dan putih telur.", "Kocok putih telur hingga kaku.", "Campur kuning telur dengan tepung.", "Satukan adonan dan masak di teflon."],
        video: "https://www.youtube.com/embed/W_5p9V7X8Ew"
    },
    {
        id: 5,
        title: "Kopi Dalgona",
        category: "minuman",
        image: "asset/kopi.jpg",
        description: "Kopi viral yang creamy dan manis.",
        ingredients: ["2 sdm kopi instan", "2 sdm gula pasir", "2 sdm air panas", "Susu cair"],
        steps: ["Campur kopi, gula, air panas.", "Mixer hingga mengembang kaku.", "Tuang susu ke gelas.", "Taruh krim kopi di atasnya."],
        video: "https://www.youtube.com/embed/2M-sF64O4YE"
    }
];

// Inisialisasi Elemen
const recipeContainer = document.getElementById('recipeContainer');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('recipeModal');

// Fungsi Menampilkan Resep
function displayRecipes(data) {
    recipeContainer.innerHTML = '';
    
    if(data.length === 0) {
        recipeContainer.innerHTML = '<p style="text-align:center; width:100%;">Resep tidak ditemukan.</p>';
        return;
    }

    data.forEach(recipe => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <div class="card-body">
                <span class="card-category">${recipe.category}</span>
                <h3>${recipe.title}</h3>
                <p>${recipe.description.substring(0, 50)}...</p>
                <a href="#" class="card-btn" onclick="openModal(${recipe.id})">Lihat Resep & Video <i class="fas fa-arrow-right"></i></a>
            </div>
        `;
        recipeContainer.appendChild(card);
    });
}

// Fungsi Filter Kategori
function filterRecipes(category) {
    // Ubah warna tombol aktif
    const buttons = document.querySelectorAll('.btn-cat');
    buttons.forEach(btn => btn.classList.remove('active-cat'));
    event.target.classList.add('active-cat');

    if (category === 'all') {
        displayRecipes(recipes);
    } else {
        const filtered = recipes.filter(r => r.category === category);
        displayRecipes(filtered);
    }
}

// Fungsi Pencarian
searchInput.addEventListener('keyup', (e) => {
    const searchString = e.target.value.toLowerCase();
    const filteredRecipes = recipes.filter(recipe => {
        return recipe.title.toLowerCase().includes(searchString) || 
               recipe.category.toLowerCase().includes(searchString);
    });
    displayRecipes(filteredRecipes);
});

// Fungsi Buka Modal (Detail Resep)
function openModal(id) {
    const recipe = recipes.find(r => r.id === id);
    
    document.getElementById('modalTitle').innerText = recipe.title;
    document.getElementById('modalCategory').innerText = recipe.category;
    document.getElementById('modalDesc').innerText = recipe.description;
    
    // Set Video
    document.getElementById('modalVideo').innerHTML = `
        <iframe src="${recipe.video}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    `;

    // Set Ingredients
    const ingList = document.getElementById('modalIngredients');
    ingList.innerHTML = '';
    recipe.ingredients.forEach(ing => {
        const li = document.createElement('li');
        li.innerText = ing;
        ingList.appendChild(li);
    });

    // Set Steps
    const stepList = document.getElementById('modalSteps');
    stepList.innerHTML = '';
    recipe.steps.forEach(step => {
        const li = document.createElement('li');
        li.innerText = step;
        stepList.appendChild(li);
    });

    modal.style.display = "block";
}

// Fungsi Tutup Modal
function closeModal() {
    modal.style.display = "none";
    // Hentikan video saat ditutup
    document.getElementById('modalVideo').innerHTML = ''; 
}

// Tutup modal jika klik di luar area konten
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Tampilkan semua resep saat pertama kali load
displayRecipes(recipes);
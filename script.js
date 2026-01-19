const menuData = [
    {
        id: 1,
        title: "Adana Kebap",
        category: "Kebaplar",
        price: "280 ₺",
        image: "urfa_kebap_light_hero_1768837793451.png",
        desc: "Zırh kıyması ile hazırlanan, közlenmiş biber ve domates eşliğinde servis edilen acılı kebap."
    },
    {
        id: 2,
        title: "Urfa Kebap",
        category: "Kebaplar",
        price: "280 ₺",
        image: "urfa_kebap_light_hero_1768837793451.png",
        desc: "Zırh kıyması ile hazırlanan acısız, yumuşak aromalı geleneksel Urfa kebabı."
    },
    {
        id: 3,
        title: "Lahmacun",
        category: "Lahmacun & Pide",
        price: "95 ₺",
        image: "lahmacun_light_modern_1768837823337.png",
        desc: "İnce çıtır hamur üzerine özel Urfa baharatlı kıyma harcı."
    },
    {
        id: 4,
        title: "Süzme Mercimek Çorbası",
        category: "Çorbalar",
        price: "85 ₺",
        image: "corba_light_mercimek_1768837845392.png",
        desc: "Tereyağlı sos eşliğinde, taze limon ile servis edilen geleneksel mercimek çorbası."
    },
    {
        id: 5,
        title: "Fıstıklı Künefe",
        category: "Tatlılar",
        price: "160 ₺",
        image: "kunefe_light_dessert_1768837870130.png",
        desc: "Peynirli, sıcak şerbetli ve bol fıstıklı geleneksel Hatay usulü künefe."
    },
    {
        id: 6,
        title: "Beyti Sarma",
        category: "Kebaplar",
        price: "320 ₺",
        image: "urfa_kebap_light_hero_1768837793451.png",
        desc: "Lavaş ekmeğine sarılı dana eti, üzerine domates sosu ve yoğurt ile servis edilir."
    }
];

const categories = ["Tümü", ...new Set(menuData.map(item => item.category))];

const categoryList = document.getElementById('category-list');
const menuGrid = document.getElementById('menu-grid');
const loader = document.getElementById('loader');

// Page Load
window.addEventListener('DOMContentLoaded', () => {
    displayCategories();
    displayMenuItems(menuData);

    // Hide loader
    setTimeout(() => {
        loader.classList.add('fade-out');
    }, 1000);
});

function displayCategories() {
    categoryList.innerHTML = categories.map((cat, index) => `
        <li>
            <button class="category-btn ${index === 0 ? 'active' : ''}" onclick="filterMenu('${cat}', this)">
                ${cat}
            </button>
        </li>
    `).join('');
}

function displayMenuItems(items) {
    menuGrid.innerHTML = items.map(item => `
        <article class="menu-item" onclick="openItemDetail(${item.id})">
            <img src="${item.image}" alt="${item.title}" class="menu-item-img">
            <div class="menu-item-info">
                <div class="menu-item-header">
                    <h3 class="menu-item-title">${item.title}</h3>
                    <span class="menu-item-price">${item.price}</span>
                </div>
                <p class="menu-item-desc">${item.desc}</p>
            </div>
        </article>
    `).join('');
}

function filterMenu(category, btn) {
    // Update active button
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Filter items
    if (category === "Tümü") {
        displayMenuItems(menuData);
    } else {
        const filtered = menuData.filter(item => item.category === category);
        displayMenuItems(filtered);
    }
}

// Modal Logic
const modal = document.getElementById('item-modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close-modal');

function openItemDetail(id) {
    const item = menuData.find(i => i.id === id);
    if (!item) return;

    modalBody.innerHTML = `
        <img src="${item.image}" style="width:100%; height:300px; object-fit:cover;">
        <div style="padding: 2rem;">
            <h2 style="font-family: var(--font-heading); margin-bottom: 0.5rem;">${item.title}</h2>
            <p style="color: var(--primary); font-weight:700; font-size: 1.5rem; margin-bottom: 1rem;">${item.price}</p>
            <p style="color: var(--text-muted); line-height: 1.8;">${item.desc}</p>
        </div>
    `;
    modal.style.display = "block";
}

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => {
    if (e.target == modal) modal.style.display = "none";
}

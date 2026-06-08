// Source of truth comes from `js/products-data.js` (window.cars).
const cars = Array.isArray(window.cars) ? window.cars : [];

const catalogGalleryFallback = {
    '15': 'img/15/1.jpg',
    '15 Plus': 'img/15/1.jpg',
    '15 Pro': 'img/15p/1.jpg',
    '15 Pro Max': 'img/15pm/1.jpeg',
    '16': 'img/16/1.jpg',
    '16 Plus': 'img/16pm/1.jpg',
    '16 Pro': 'img/16/1.jpg',
    '16 Pro Max': 'img/16pm/1.jpg',
    '17': 'img/17/1.jpg',
    '17e': 'img/17e/2.jpeg',
    '17 Pro': 'img/17/1.jpg',
    '17 Pro Max': 'img/17promax/1.jpg'
};

function getCatalogCardImage(product) {
    if (!product) return 'img/1.jpg';
    if (product.image) return product.image;
    if (product.brand === 'iPhone') {
        return catalogGalleryFallback[product.model] || 'img/1.jpg';
    }
    return 'img/1.jpg';
}

// Функция для фильтрации автомобилей
function filterCars() {
    const query = (document.getElementById('query')?.value || '').trim().toLowerCase();
    const brand = document.getElementById('brand')?.value || '';
    const price = document.getElementById('price')?.value || '';
    const memory = document.getElementById('memory')?.value || '';
    const year = document.getElementById('year')?.value || '';
    const sort = document.getElementById('sort')?.value || 'popular';

    let filtered = [...cars];

    if (brand) filtered = filtered.filter(p => p.brand === brand);

    if (price) {
        const [min, max] = price.split('-');
        const minPrice = Number(min);
        const maxPrice = max ? Number(max) : Infinity;
        filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);
    }

    if (memory) {
        const mem = Number(memory);
        filtered = filtered.filter(p => Number(p.storageGb) === mem);
    }

    if (year) {
        const y = parseInt(year, 10);
        filtered = filtered.filter(p => p.year === y);
    }

    if (query) {
        filtered = filtered.filter(p => {
            const hay = `${p.brand} ${p.model} ${p.year} ${p.storageGb || ''} ${p.color || ''}`.toLowerCase();
            return hay.includes(query);
        });
    }

    // Sorting
    if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    if (sort === 'newest') filtered.sort((a, b) => (b.year - a.year) || (b.price - a.price));

    displayCars(filtered);
    renderResultsCount(filtered.length);
}

function resetFilters() {
    const ids = ['query', 'brand', 'price', 'memory', 'year', 'sort'];
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (el.tagName === 'SELECT') el.value = '';
        else el.value = '';
    });
    const sortEl = document.getElementById('sort');
    if (sortEl) sortEl.value = 'popular';
    filterCars();
}

function renderResultsCount(count) {
    const el = document.getElementById('resultsCount');
    if (!el) return;
    el.textContent = `Найдено: ${count}`;
}

// Функция для отображения автомобилей
function displayCars(carsToShow) {
    const carsGrid = document.querySelector('.cars-grid');
    if (!carsGrid) return;
    carsGrid.innerHTML = '';

    if (!Array.isArray(carsToShow) || carsToShow.length === 0) {
        carsGrid.innerHTML = `
          <div class="empty-state">
            <h3>Ничего не найдено</h3>
            <p>Попробуйте изменить фильтры или поиск.</p>
          </div>
        `;
        return;
    }
    
    carsToShow.forEach(car => {
        const badgeText = car.year >= 2024 ? 'Новинка' : 'Хит';
        const cardImage = getCatalogCardImage(car);
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.setAttribute('data-brand', (car.brand || '').toLowerCase());
        carCard.innerHTML = `
            <div class="car-card-image">
                <a class="product-link" href="product.html?id=${encodeURIComponent(car.id)}" aria-label="${car.brand} ${car.model}">
                    <img src="${cardImage}" alt="${car.brand} ${car.model}">
                </a>
                <span class="car-badge">${badgeText}</span>
            </div>
            <div class="car-card-content">
                <h3><a class="product-title-link" href="product.html?id=${encodeURIComponent(car.id)}">${car.brand} ${car.model}</a></h3>
                <p class="price">${Number(car.price).toLocaleString()}</p>
                <div class="chip-row">
                  ${car.year ? `<span class="chip">${car.year}</span>` : ''}
                  ${car.brand ? `<span class="chip">${car.brand}</span>` : ''}
                </div>
                <p class="stock-status">В наличии</p>
                <div class="car-actions">
                    <button class="favorite-btn" id="favorite-${car.id}" onclick="toggleFavorite(${car.id})">
                        ${isFavorite(car.id) ? 'В избранном' : 'Добавить в избранное'}
                    </button>
                </div>
            </div>
        `;
        carCard.addEventListener('click', event => {
            if (event.target.closest('button, a')) return;
            window.location.href = `product.html?id=${encodeURIComponent(car.id)}`;
        });
        carsGrid.appendChild(carCard);
    });
}

// Функция для добавления в корзину
function addToCart(carId) {
    if (!requireAuth()) return;

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const car = cars.find(c => c.id === carId);
    
    if (car) {
        const existingItem = cart.find(item => item.id === car.id);
        
        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
            cart.push({ ...car, quantity: 1 });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        const button = document.querySelector(`button[onclick*="addToCart(${carId})"]`);
        if (button) {
            const quantity = cart.filter(item => item.id === carId)[0]?.quantity || 0;
            button.innerHTML = `
                <i class="fas fa-shopping-cart"></i>
                В корзину (${quantity})
            `;
        }
        
        Toast.success('Товар добавлен в корзину!', 'Успешно');
    }
}


// Обновление счетчика корзины
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalQuantity = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        cartCount.textContent = totalQuantity;
    }
}

// Инициализация
window.addEventListener('DOMContentLoaded', () => {
    // Поддержка deep-link: catalog.html?brand=iphone
    try {
        const params = new URLSearchParams(window.location.search);
        const b = params.get('brand');
        const brandSelect = document.getElementById('brand');
        if (b && brandSelect) {
            const normalized = b.toLowerCase();
            const map = {
                iphone: 'iPhone',
                mac: 'Mac',
                ipad: 'iPad',
                'apple watch': 'Apple Watch',
                applewatch: 'Apple Watch',
                airpods: 'AirPods'
            };
            brandSelect.value = map[normalized] || map[b] || '';
        }
    } catch (e) {}

    // Первый рендер
    filterCars();
    updateCartCount();
});


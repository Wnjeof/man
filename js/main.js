// Source of truth comes from `js/products-data.js` (window.cars).
const cars = Array.isArray(window.cars) ? window.cars.slice(0, 6) : [];

// Функция для отображения автомобилей
function displayCars(cars) {
    const carsGrid = document.querySelector('.cars-grid');
    if (!carsGrid) return;
    carsGrid.innerHTML = '';

    cars.forEach(car => {
        const badgeText = car.year >= 2024 ? 'Новинка' : 'Хит';
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <div class="car-card-image">
                <img src="${car.image}" alt="${car.brand} ${car.model}">
                <span class="car-badge">${badgeText}</span>
            </div>
            <div class="car-card-content">
                <h3>${car.brand} ${car.model}</h3>
                <p class="car-subtitle">${car.year || ''}${car.storageGb ? ` • ${car.storageGb} GB` : ''}</p>
                <p class="price">${Number(car.price).toLocaleString()}</p>
                <button class="add-to-cart" onclick="addToCart(${car.id})">
                    <i class="fas fa-shopping-cart"></i> В корзину
                </button>
            </div>
        `;
        carsGrid.appendChild(carCard);
    });
}

// Функция для добавления в корзину
function addToCart(carId) {
    if (!requireAuth()) return;

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const car = cars.find(c => c.id === carId);
    
    if (car) {
        cart.push(car);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        Toast.success('Товар добавлен в корзину!', 'Успешно');
    }
}

// Функция для обновления счетчика корзины
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// Слайдер
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[n].classList.add('active');
    currentSlide = n;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// Автоматическая смена слайдов каждые 5 секунд
setInterval(nextSlide, 5000);

// Функция для закрытия рекламы
function closeAd() {
    const ad = document.querySelector('.one-win-ad');
    ad.style.display = 'none';
}

// Добавляем обработчик для кнопки закрытия
const closeButton = document.querySelector('.close-ad');
if (closeButton) {
    closeButton.addEventListener('click', closeAd);
}

// Инициализация
window.addEventListener('DOMContentLoaded', () => {
    showSlide(0);
    
    // Обновляем счетчик корзины
    updateCartCount();

    // Инициализация счетчика посетителей
    const counterElement = document.querySelector('.counter-number');
    if (counterElement) {
        // Увеличиваем счетчик при каждом посещении
        const currentCount = localStorage.getItem('visitorCount') || '0';
        const newCount = parseInt(currentCount) + 1;
        localStorage.setItem('visitorCount', newCount.toString());
        counterElement.textContent = newCount;
    }

    // Обработчик формы подписки на новости
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.querySelector('input[type="email"]').value;
            
            // Здесь можно добавить отправку на сервер
            Toast.success('Спасибо за подписку! Вы будете получать наши новости.', 'Подписка успешна');
            form.reset();
        });
    });

    // Отображаем популярные автомобили
    displayCars(cars);

    // Добавляем обработчики кликов для кнопок баннера
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const href = button.getAttribute('href');
            window.location.href = href;
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    // Инициализация профиля
    initializeProfile();
    
    // Инициализация автоформатирования телефона
    initPhoneFormatting();
    
    // Ждем загрузки cars
    setTimeout(() => {
        if (!window.cars) {
            console.log('Cars not loaded, trying to load from products-data.js');
        }
    }, 100);
});

// Функция для валидации российского номера телефона
function validatePhone(phone) {
    const phoneRegex = /^(\+7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
    return phoneRegex.test(phone);
}

// Функция для автоформатирования телефона
function formatPhone(value) {
    // Удаляем все нецифровые символы
    let digits = value.replace(/\D/g, '');
    
    // Если начинается с 8, заменяем на 7
    if (digits.length > 0 && digits[0] === '8') {
        digits = '7' + digits.substring(1);
    }
    
    // Если начинается с 7, оставляем, иначе добавляем 7
    if (digits.length > 0 && digits[0] !== '7') {
        digits = '7' + digits;
    }
    
    // Ограничиваем до 11 цифр (с +7)
    if (digits.length > 11) {
        digits = digits.substring(0, 11);
    }
    
    // Форматируем номер
    let formatted = '+' + digits[0] + ' ';
    if (digits.length > 1) {
        formatted += '(' + digits.substring(1, 4);
    }
    if (digits.length >= 4) {
        formatted += ') ' + digits.substring(4, 7);
    }
    if (digits.length >= 7) {
        formatted += '-' + digits.substring(7, 9);
    }
    if (digits.length >= 9) {
        formatted += '-' + digits.substring(9, 11);
    }
    
    return formatted;
}

// Инициализация автоформатирования телефона
function initPhoneFormatting() {
    const phoneInput = document.getElementById('phone');
    if (!phoneInput) return;
    
    // При фокусе - добавляем +7 если поле пустое
    phoneInput.addEventListener('focus', function() {
        if (!this.value) {
            this.value = '+7 ';
        }
    });
    
    // При вводе - форматируем
    phoneInput.addEventListener('input', function(e) {
        let value = this.value;
        
        // Если пользователь удаляет +7, возвращаем его
        if (!value.startsWith('+7') && !value.startsWith('+8')) {
            value = '+7 ' + value.replace(/\D/g, '');
        }
        
        this.value = formatPhone(value);
    });
    
    // При потере фокуса - если только +7, очищаем
    phoneInput.addEventListener('blur', function() {
        if (this.value === '+7 ' || this.value === '+7') {
            this.value = '';
        }
    });
}

function saveCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
        users[userIndex] = user;
    } else {
        users.push(user);
    }
    localStorage.setItem('users', JSON.stringify(users));
}

function initializeProfile() {
    // Загрузка данных пользователя
    const user = JSON.parse(localStorage.getItem('currentUser')) || {};
    // Имя в header
    const usernameEl = document.getElementById('profile-username');
    if (usernameEl) {
        usernameEl.textContent = user.name || 'Пользователь';
    }
    // Заполнение формы персональных данных
    document.getElementById('name').value = user.name || '';
    document.getElementById('email').value = user.email || '';
    document.getElementById('phone').value = user.phone || '';
    // Заполнение формы адреса доставки
    document.getElementById('address').value = user.address || '';
    document.getElementById('index').value = user.index || '';
    // Аватар пользователя
    const avatarImg = document.getElementById('profile-avatar');
    if (avatarImg) {
        avatarImg.src = user.avatar || 'images/default-avatar.png';
    }
}

// Загрузка аватара
const avatarUpload = document.getElementById('avatar-upload');
if (avatarUpload) {
    avatarUpload.addEventListener('change', function() {
        const file = this.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const user = JSON.parse(localStorage.getItem('currentUser')) || {};
                user.avatar = e.target.result;
                saveCurrentUser(user);
                const avatarImg = document.getElementById('profile-avatar');
                if (avatarImg) {
                    avatarImg.src = e.target.result;
                }
            };
            reader.readAsDataURL(file);
        }
    });
}

// Обработчик формы личных данных
// Универсальный обработчик для всех .profile-form
const forms = document.querySelectorAll('.profile-form');
forms.forEach(form => {
    // Персональные данные
    if (form.querySelector('#name')) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const phone = document.getElementById('phone').value;
            
            // Валидация телефона
            if (!validatePhone(phone)) {
                Toast.error('Введите корректный номер телефона в формате +7 (999) 123-45-67', 'Ошибка');
                return;
            }
            
            const currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};
            const user = {
                ...currentUser,
                id: currentUser.id || Date.now(),
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: phone
            };
            saveCurrentUser(user);
            
            // Обновление имени в header
            const usernameEl = document.getElementById('profile-username');
            if (usernameEl) {
                usernameEl.textContent = user.name || 'Пользователь';
            }
            Toast.success('Данные успешно сохранены!', 'Успешно');
        });
    }
    // Адрес доставки
    if (form.querySelector('#address')) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};
            const user = {
                ...currentUser,
                address: document.getElementById('address').value,
                index: document.getElementById('index').value
            };
            saveCurrentUser(user);
            Toast.success('Адрес успешно сохранен!', 'Успешно');
        });
    }
});

// Переключение вкладок в профиле
const navLinks = document.querySelectorAll('.profile-nav a');
const personalSection = document.getElementById('personal-section');
const addressSection = document.getElementById('address-section');
const favoritesSection = document.getElementById('favorites-section');
const ordersSection = document.getElementById('orders-section');

function showSection(section) {
    // Скрыть все
    personalSection.style.display = 'none';
    addressSection.style.display = 'none';
    favoritesSection.style.display = 'none';
    ordersSection.style.display = 'none';
    // Показать нужные
    if (section === 'profile') {
        personalSection.style.display = '';
        addressSection.style.display = '';
    }
    if (section === 'favorites') {
        favoritesSection.style.display = '';
        displayFavorites();
    }
    if (section === 'orders') {
        ordersSection.style.display = '';
        displayOrders();
    }
}

// Функция для отображения избранного
function displayFavorites() {
    const favoritesList = document.getElementById('favoritesList');
    if (!favoritesList) return;
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;
    
    const allFavorites = JSON.parse(localStorage.getItem('userFavorites')) || {};
    const favorites = allFavorites[currentUser.id] || [];
    const cars = window.cars || [];
    
    console.log('Current user:', currentUser);
    console.log('All favorites:', allFavorites);
    console.log('User favorites:', favorites);
    console.log('Available cars:', cars);
    
    if (favorites.length === 0) {
        favoritesList.innerHTML = `
            <div style="text-align: center; padding: 2rem; background: rgba(255, 255, 255, 0.03); border-radius: 20px;">
                <p style="color: var(--muted); margin-bottom: 1rem;">Избранное пусто</p>
                <a href="catalog.html" class="btn">Перейти в каталог</a>
            </div>
        `;
        return;
    }
    
    const favoriteCars = cars.filter(car => favorites.includes(car.id));
    
    console.log('Favorite cars:', favoriteCars);
    
    favoritesList.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1rem;">
            ${favoriteCars.map(car => `
                <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 16px; padding: 1rem;">
                    <img src="${car.image}" alt="${car.brand} ${car.model}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 12px; margin-bottom: 0.8rem;">
                    <h4 style="color: var(--text-color); margin-bottom: 0.5rem;">${car.brand} ${car.model}</h4>
                    <p style="color: var(--text-color); font-weight: 700; margin-bottom: 0.8rem;">${Number(car.price).toLocaleString()} ₽</p>
                    <button onclick="toggleFavorite(${car.id}); setTimeout(() => displayFavorites(), 100);" style="width: 100%; padding: 0.6rem; background: rgba(255, 59, 48, 0.1); border: 1px solid rgba(255, 59, 48, 0.2); color: #ff3b30; border-radius: 12px; cursor: pointer;">Удалить</button>
                </div>
            `).join('')}
        </div>
    `;
}

// Функция для отображения заказов
function displayOrders() {
    const ordersList = document.getElementById('ordersList');
    if (!ordersList) return;
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;
    
    const allOrders = JSON.parse(localStorage.getItem('userOrders')) || {};
    const userOrders = allOrders[currentUser.id] || [];
    const cars = window.cars || [];
    
    if (userOrders.length === 0) {
        ordersList.innerHTML = `
            <div style="text-align: center; padding: 2rem; background: rgba(255, 255, 255, 0.03); border-radius: 20px;">
                <p style="color: var(--muted); margin-bottom: 1rem;">У вас пока нет заказов</p>
                <a href="catalog.html" class="btn">Перейти в каталог</a>
            </div>
        `;
        return;
    }
    
    const sortedOrders = userOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    ordersList.innerHTML = sortedOrders.map(order => {
        const date = new Date(order.createdAt).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
        
        const itemsHtml = order.items.map(item => {
            const car = cars.find(c => c.id === item.id);
            if (car) {
                return `<div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
                    <span style="color: var(--text-color);">${car.brand} ${car.model} ${item.quantity > 1 ? `x${item.quantity}` : ''}</span>
                    <span style="color: var(--text-color); font-weight: 600;">${Number(car.price * (item.quantity || 1)).toLocaleString()} ₽</span>
                </div>`;
            }
            return '';
        }).join('');
        
        return `
            <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 16px; padding: 1.5rem; margin-bottom: 1rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
                    <span style="color: var(--text-color); font-weight: 600;">Заказ #${order.id}</span>
                    <span style="color: var(--muted);">${date}</span>
                    <span style="padding: 0.3rem 0.8rem; background: rgba(255, 193, 7, 0.2); color: #ffc107; border-radius: 20px; font-size: 0.85rem;">${order.status}</span>
                </div>
                <div style="margin-bottom: 1rem;">
                    <h4 style="color: var(--text-color); margin-bottom: 0.5rem;">Товары</h4>
                    ${itemsHtml}
                </div>
                <div style="display: flex; justify-content: space-between; padding-top: 1rem; border-top: 2px solid rgba(255, 255, 255, 0.1);">
                    <span style="color: var(--text-color); font-weight: 600;">Итого:</span>
                    <span style="color: var(--text-color); font-size: 1.3rem; font-weight: 700;">${Number(order.total).toLocaleString()} ₽</span>
                </div>
            </div>
        `;
    }).join('');
}

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Не обрабатывать выход
        if (this.classList.contains('logout-link')) return;
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        if (this.innerText.includes('Профиль')) {
            showSection('profile');
        } else if (this.innerText.includes('Избранное')) {
            showSection('favorites');
        } else if (this.innerText.includes('Заказы')) {
            showSection('orders');
        }
    });
});
// По умолчанию показываем профиль
showSection('profile');

// Обработчик выхода из профиля
const logoutLinks = document.querySelectorAll('.logout-link');
logoutLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('authToken');
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    });
});


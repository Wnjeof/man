// Функция для проверки авторизации
function checkAuth() {
    const authToken = localStorage.getItem('authToken');
    return !!authToken;
}

// Функция, требующая авторизации для действий
function requireAuth() {
    if (!checkAuth()) {
        Toast.warning('Войдите в аккаунт, чтобы продолжить', 'Требуется авторизация');
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Функция для получения текущего пользователя
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser')) || null;
}

// Функция для обновления UI в зависимости от авторизации
function updateAuthUI() {
    const authButtons = document.querySelector('.auth-buttons');
    const cartCount = document.querySelector('.cart-count');
    
    if (checkAuth()) {
        // Пользователь авторизован
        const user = getCurrentUser();
        authButtons.innerHTML = `
            <a href="profile.html" class="btn">
                <i class="fas fa-user"></i> ${user.name}
            </a>
            <a href="cart.html" class="btn">
                <i class="fas fa-shopping-cart"></i> Корзина
                ${cartCount ? `<span class="cart-count">${JSON.parse(localStorage.getItem('cart') || '[]').length}</span>` : ''}
            </a>
        `;
    } else {
        // Пользователь не авторизован
        authButtons.innerHTML = `
            <a href="login.html" class="btn">Войти</a>
            <a href="register.html" class="btn">Регистрация</a>
        `;
    }
}

// Функция для выхода из системы
function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    updateAuthUI();
    window.location.href = 'index.html';
}

// Инициализация при загрузке страницы
window.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();
});

// Обработчик логина
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Проверка пользователя
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Успешный вход
        localStorage.setItem('authToken', 'auth-token-' + Date.now());
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateAuthUI();
        Toast.success('Вы успешно вошли в систему!', 'Добро пожаловать');
        window.location.href = 'index.html';
    } else {
        Toast.error('Неверный email или пароль', 'Ошибка авторизации');
    }
    
    return false;
}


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

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    initPhoneFormatting();
});

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Валидация телефона
    const phoneRegex = /^(\+7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
    if (!phoneRegex.test(phone)) {
        Toast.error('Введите корректный номер телефона в формате +7 (999) 123-45-67', 'Ошибка');
        return false;
    }
    
    // Проверка паролей
    if (password !== confirmPassword) {
        Toast.error('Пароли не совпадают!', 'Ошибка');
        return false;
    }
    
    // Проверка наличия пользователя
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some(user => user.email === email)) {
        Toast.error('Пользователь с таким email уже существует!', 'Ошибка');
        return false;
    }
    
    // Создание нового пользователя
    const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        password,
        avatar: 'images/default-avatar.png',
        address: '',
        index: '',
        createdAt: new Date().toISOString()
    };
    
    // Сохранение пользователя
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Установка токена авторизации
    const authToken = 'user-token-' + Date.now();
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    // Инициализируем пустые списки для нового пользователя
    const allFavorites = JSON.parse(localStorage.getItem('userFavorites')) || {};
    allFavorites[newUser.id] = [];
    localStorage.setItem('userFavorites', JSON.stringify(allFavorites));
    
    const allOrders = JSON.parse(localStorage.getItem('userOrders')) || {};
    allOrders[newUser.id] = [];
    localStorage.setItem('userOrders', JSON.stringify(allOrders));
    
    // Перенаправление на главную страницу
    Toast.success('Регистрация успешна!', 'Добро пожаловать');
    window.location.href = 'index.html';
    
    return false;
}


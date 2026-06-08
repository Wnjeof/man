// Функция для поиска товара по ID
function findCarById(id) {
    const cars = Array.isArray(window.cars) ? window.cars : [];
    return cars.find(car => car.id === id);
}

function isSameCartItem(target, item) {
    return item.id === target.id && item.selectedStorage === target.selectedStorage && item.selectedColor === target.selectedColor;
}

function getCartItemPrice(item, car) {
    if (Number.isFinite(Number(item.selectedPrice))) {
        return Number(item.selectedPrice);
    }
    if (car && Number.isFinite(Number(car.price))) {
        return Number(car.price);
    }
    return 0;
}

// Функция для отображения корзины
function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItems = document.querySelector('.cart-items');
    const totalPrice = document.querySelector('.total-price');

    if (!cartItems) return;
    cartItems.innerHTML = '';

    if (!Array.isArray(cart) || cart.length === 0) {
        cartItems.innerHTML = `
          <div class="cart-empty">
            <h3 style="margin:0 0 8px;">Корзина пуста</h3>
            <p style="margin:0; color: rgba(255,255,255,0.68);">Добавьте товары из каталога — и они появятся здесь.</p>
            <a class="btn" href="catalog.html" style="margin-top:14px; justify-content:center; width: fit-content;">Перейти в каталог</a>
          </div>
        `;
        if (totalPrice) totalPrice.textContent = '0 ₽';
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const car = findCarById(item.id);
        const quantity = item.quantity || 1;
        const itemPrice = getCartItemPrice(item, car);
        const storageLabel = item.selectedStorage ? ` ${item.selectedStorage}GB` : (car && car.storageGb ? ` ${car.storageGb}GB` : '');
        const colorLabel = item.selectedColor ? `<p class="cart-item-variant">Цвет: ${item.selectedColor}</p>` : '';
        const productTitle = car ? `${car.brand} ${car.model}` : `Товар ${item.id}`;
        const imageSrc = car ? car.image : (item.image || 'img/default.png');
        const storageValue = encodeURIComponent(item.selectedStorage || '');
        const colorValue = encodeURIComponent(item.selectedColor || '');

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${imageSrc}" alt="${productTitle}">
            <div class="cart-item-content">
                <h3>${productTitle}${storageLabel}</h3>
                ${colorLabel}
                <p class="price" style="white-space: nowrap;">${(itemPrice * quantity).toLocaleString()} ₽</p>
                <div class="quantity-controls">
                    <button data-action="decrease" data-id="${item.id}" data-storage="${storageValue}" data-color="${colorValue}" class="quantity-btn">-</button>
                    <span class="quantity">${quantity}</span>
                    <button data-action="increase" data-id="${item.id}" data-storage="${storageValue}" data-color="${colorValue}" class="quantity-btn">+</button>
                </div>
                <button data-action="remove" data-id="${item.id}" data-storage="${storageValue}" data-color="${colorValue}" class="remove-btn">
                    <i class="fas fa-trash"></i> Удалить
                </button>
            </div>
        `;
        cartItems.appendChild(cartItem);
        total += itemPrice * quantity;
    });

    totalPrice.textContent = total.toLocaleString() + ' ₽';

    if (!cartItems.dataset.listenerAttached) {
        cartItems.addEventListener('click', event => {
            const button = event.target.closest('button');
            if (!button || !button.dataset.action) return;
            const id = Number(button.dataset.id);
            const storage = decodeURIComponent(button.dataset.storage || '');
            const color = decodeURIComponent(button.dataset.color || '');
            if (button.dataset.action === 'decrease') {
                decreaseQuantity(id, storage, color);
            } else if (button.dataset.action === 'increase') {
                increaseQuantity(id, storage, color);
            } else if (button.dataset.action === 'remove') {
                removeFromCart(id, storage, color);
            }
        });
        cartItems.dataset.listenerAttached = 'true';
    }
}

// Функция для увеличения количества
function increaseQuantity(carId, selectedStorage = '', selectedColor = '') {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(item => item.id === carId && item.selectedStorage === selectedStorage && item.selectedColor === selectedColor);
    
    if (item) {
        item.quantity = (item.quantity || 1) + 1;
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
        updateCartCount();
    }
}

// Функция для уменьшения количества
function decreaseQuantity(carId, selectedStorage = '', selectedColor = '') {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(item => item.id === carId && item.selectedStorage === selectedStorage && item.selectedColor === selectedColor);
    
    if (item) {
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            const index = cart.indexOf(item);
            cart.splice(index, 1);
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
        updateCartCount();
    }
}

// Функция для удаления из корзины
function removeFromCart(carId, selectedStorage = '', selectedColor = '') {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const updatedCart = cart.filter(item => !(item.id === carId && item.selectedStorage === selectedStorage && item.selectedColor === selectedColor));
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    displayCart();
    updateCartCount();
}

// Функция для обновления счетчика корзины
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalQuantity = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        cartCount.textContent = totalQuantity;
    }
}

// Функция для оформления заказа
function checkout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        Toast.warning('Ваша корзина пуста!', 'Предупреждение');
        return;
    }

    // Здесь будет логика оформления заказа
    // В реальном приложении это будет запрос к серверу
    
    Toast.success('Заказ успешно оформлен!', 'Успешно');
    localStorage.removeItem('cart');
    displayCart();
    updateCartCount();
}

// Инициализация
window.addEventListener('DOMContentLoaded', () => {
    displayCart();
    updateCartCount();
});


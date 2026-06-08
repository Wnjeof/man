// Favorites functionality with user support
function getUserFavorites() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || !currentUser.id) return [];
    
    const allFavorites = JSON.parse(localStorage.getItem('userFavorites')) || {};
    return allFavorites[currentUser.id] || [];
}

function setUserFavorites(favorites) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || !currentUser.id) return;
    
    const allFavorites = JSON.parse(localStorage.getItem('userFavorites')) || {};
    allFavorites[currentUser.id] = favorites;
    localStorage.setItem('userFavorites', JSON.stringify(allFavorites));
}

// Function to add/remove from favorites
function toggleFavorite(carId) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        Toast.warning('Войдите в систему, чтобы добавлять товары в избранное', 'Требуется авторизация');
        return;
    }
    
    let favorites = getUserFavorites();
    const index = favorites.indexOf(carId);
    if (index === -1) {
        favorites.push(carId);
        Toast.success('Товар добавлен в избранное', 'Успешно');
    } else {
        favorites.splice(index, 1);
        Toast.info('Товар удален из избранного', 'Информация');
    }
    setUserFavorites(favorites);
    updateFavoriteButton(carId);
}

// Function to check if car is in favorites
function isFavorite(carId) {
    const favorites = getUserFavorites();
    return favorites.includes(carId);
}

// Function to update favorite button
function updateFavoriteButton(carId) {
    const button = document.querySelector(`#favorite-${carId}`);
    if (button) {
        button.innerHTML = isFavorite(carId) 
            ? '<i class="fas fa-heart"></i> В избранном'
            : '<i class="far fa-heart"></i> Добавить в избранное';
        button.classList.toggle('favorited', isFavorite(carId));
    }
}

// Function to get all favorite cars
function getFavoriteCars() {
    const favorites = getUserFavorites();
    const cars = window.cars || [];
    return cars.filter(car => favorites.includes(car.id));
}

// Initialize favorites when page loads
window.addEventListener('DOMContentLoaded', () => {
    // Update all favorite buttons
    document.querySelectorAll('.favorite-btn').forEach(button => {
        const carId = parseInt(button.id.replace('favorite-', ''));
        updateFavoriteButton(carId);
    });
});


// Single source of truth for products.
// We keep the legacy global name `cars` for compatibility with existing scripts.
window.cars = [
  { id: 60, brand: 'iPhone', model: '17 Pro Max', year: 2026, price: 209990, storageOptions: [256, 512, 1024, 2048], colorOptions: ['Titanium Black', 'Titanium Silver', 'Blue Titanium', 'Red Titanium'], image: 'img/1.jpg', description: 'Самый большой и мощный iPhone с лучшим экраном и автономностью.' },
  { id: 59, brand: 'iPhone', model: '17 Pro', year: 2026, price: 169990, storageOptions: [128, 256, 512, 1024], colorOptions: ['Titanium Black', 'Titanium Silver', 'Blue Titanium', 'Red Titanium'], image: 'img/1.jpg', description: 'Флагманский Pro c A19 Pro и мощным набором камер.' },
  { id: 58, brand: 'iPhone', model: '17e', year: 2026, price: 129990, storageOptions: [128, 256, 512], colorOptions: ['Black', 'White', 'Red', 'Green', 'Blue'], image: 'img/2.jpg', description: 'Большой экран, премиальный звук и высокая автономность.' },
  { id: 57, brand: 'iPhone', model: '17', year: 2026, price: 119990, storageOptions: [128, 256, 512], colorOptions: ['Black', 'White', 'Red', 'Green', 'Blue'], image: 'img/2.jpg', description: 'Новое поколение iPhone с долгоживущим аккумулятором и свежими цветами.' },
  { id: 56, brand: 'iPhone', model: '16 Pro Max', year: 2025, price: 189990, storageOptions: [256, 512, 1024, 2048], colorOptions: ['Titanium Black', 'Titanium Silver', 'Blue Titanium', 'White Titanium'], image: 'img/1.jpg', description: 'Максимальный экран, длительное время работы и лучшая камера.' },
  { id: 55, brand: 'iPhone', model: '16 Pro', year: 2025, price: 149990, storageOptions: [128, 256, 512, 1024], colorOptions: ['Titanium Black', 'Titanium Silver', 'Blue Titanium', 'White Titanium'], image: 'img/1.jpg', description: 'Производительность на уровне флагмана с A18 Pro и улучшенным фотомодулем.' },
  { id: 54, brand: 'iPhone', model: '16 Plus', year: 2025, price: 119990, storageOptions: [128, 256, 512], colorOptions: ['Black', 'White', 'Green', 'Blue', 'Pink'], image: 'img/2.jpg', description: 'Большой экран, увеличенная батарея и удобная производительность.' },
  { id: 53, brand: 'iPhone', model: '16', year: 2025, price: 109990, storageOptions: [128, 256, 512], colorOptions: ['Black', 'White', 'Green', 'Blue', 'Silver'], image: 'img/2.jpg', description: 'Переходная модель с улучшенным экраном и аккумулятором.' },
  { id: 9, brand: 'iPhone', model: '15 Pro Max', year: 2024, price: 189990, storageOptions: [256, 512, 1024], colorOptions: ['Natural Titanium', 'Blue Titanium', 'Black Titanium', 'White Titanium'], image: 'img/1.jpg', description: 'Максимум экрана и высочайшая производительность.' },
  { id: 1, brand: 'iPhone', model: '15 Pro', year: 2024, price: 129990, storageOptions: [128, 256, 512, 1024], colorOptions: ['Natural Titanium', 'Blue Titanium', 'Black Titanium', 'White Titanium'], image: 'img/1.jpg', description: 'A17 Pro, Pro‑камера, USB‑C.' },
  { id: 5, brand: 'iPhone', model: '15 Plus', year: 2024, price: 109990, storageOptions: [128, 256, 512], colorOptions: ['Black', 'White', 'Green', 'Yellow', 'Blue', 'Pink'], image: 'img/2.jpg', description: 'Большой экран и длительная работа от батареи.' },
  { id: 2, brand: 'iPhone', model: '15', year: 2024, price: 99990, storageOptions: [128, 256, 512], colorOptions: ['Black', 'Green', 'Yellow', 'Pink', 'Blue'], image: 'img/2.jpg', description: 'Яркий OLED, отличная автономность.' },
  { id: 11, brand: 'Mac', model: 'Book Pro 13" M2', year: 2024, price: 159990, storageOptions: [256, 512, 1024], colorOptions: ['Silver', 'Space Black'], image: 'img/m2.png', description: 'Тонкий и лёгкий ноутбук для креативной работы.' },
  { id: 14, brand: 'Mac', model: 'mini M2', year: 2024, price: 89990, storageOptions: [256, 512, 1024], colorOptions: ['Space Gray', 'Silver'], image: 'img/eqsamg.webp', description: 'Компактный мощный десктоп для домашнего кабинета.' },
  { id: 17, brand: 'Mac', model: 'Book Pro 16" M2', year: 2024, price: 279990, storageOptions: [512, 1024, 2048, 4096], colorOptions: ['Space Black', 'Silver'], image: 'img/m2.png', description: 'Максимальная мощность для монтажа и разработки.' },
  { id: 21, brand: 'iPad', model: 'Mini 6', year: 2023, price: 52990, storageOptions: [64, 256, 512], colorOptions: ['Purple', 'Pink', 'Silver', 'Space Gray'], image: 'img/911gt3.webp', description: 'Компактный планшет для чтения и путешествий.' },
  { id: 23, brand: 'iPad', model: 'Pro 11"', year: 2024, price: 84990, storageOptions: [256, 512, 1024, 2048], colorOptions: ['Silver', 'Space Gray'], image: 'img/911gt3.webp', description: 'Планшет для работы с графикой и мультимедиа.' },
  { id: 24, brand: 'Apple Watch', model: 'Series 9 45mm', year: 2024, price: 39990, storageOptions: [], colorOptions: ['Midnight', 'Silver', 'Gold', 'Starlight'], image: 'img/panameraiii.webp', description: 'Здоровье, тренировки и уведомления.' },
  { id: 25, brand: 'Apple Watch', model: 'Series 9 41mm', year: 2024, price: 37990, storageOptions: [], colorOptions: ['Pink', 'Midnight', 'Silver', 'Starlight'], image: 'img/panameraiii.webp', description: 'Стильные часы с новыми функциями здоровья.' },
  { id: 26, brand: 'Apple Watch', model: 'Ultra 49mm', year: 2024, price: 79990, storageOptions: [], colorOptions: ['Black', 'Yellow', 'Orange'], image: 'img/panameraiii.webp', description: 'Надежный часы для активного отдыха и спорта.' },
  { id: 27, brand: 'Apple Watch', model: 'SE 40mm', year: 2024, price: 19990, storageOptions: [], colorOptions: ['Starlight', 'Midnight', 'Silver'], image: 'img/panameraiii.webp', description: 'Фитнес и уведомления в стильном корпусе.' },
  { id: 29, brand: 'AirPods', model: 'Pro (2nd gen)', year: 2023, price: 23990, storageOptions: [], colorOptions: ['White', 'Black'], image: 'img/panameraturbo3.webp', description: 'Шумоподавление и отличный звук.' },
  { id: 30, brand: 'AirPods', model: 'Max', year: 2023, price: 41990, storageOptions: [], colorOptions: ['Space Gray', 'Silver', 'Pink', 'Blue', 'Orange'], image: 'img/panameraturbo3.webp', description: 'Премиальный звук и активное шумоподавление.' },
  { id: 31, brand: 'AirPods', model: '3', year: 2022, price: 17990, storageOptions: [], colorOptions: ['White'], image: 'img/panameraturbo3.webp', description: 'Легкие наушники с объемным звуком.' },
  { id: 35, brand: 'Mac', model: 'Book Air 13" M2', year: 2024, price: 124990, storageOptions: [256, 512, 1024], colorOptions: ['Starlight', 'Space Gray', 'Midnight', 'Silver'], image: 'img/eqsamg.webp', description: 'Легкий и тихий ноутбук для повседневных задач.' },
  { id: 37, brand: 'iPad', model: '10', year: 2023, price: 53990, storageOptions: [64, 256], colorOptions: ['Rose', 'Silver', 'Blue', 'Yellow'], image: 'img/911carrera.webp', description: 'Яркий планшет для учебы и общения.' },
  { id: 40, brand: 'iPad', model: 'Air 11"', year: 2024, price: 83990, storageOptions: [128, 256, 512], colorOptions: ['Blue', 'Purple', 'Silver', 'Space Gray', 'Pink'], image: 'img/911gt3.webp', description: 'Легкий планшет для учебы и творчества.' },
  { id: 43, brand: 'iPad', model: 'Pro 12.9"', year: 2024, price: 139990, storageOptions: [256, 512, 1024, 2048], colorOptions: ['Silver', 'Space Gray'], image: 'img/911gt3.webp', description: 'Мощный планшет для профессиональных проектов.' },
];

window.products = window.cars;




function getProductIdFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('id');
    const id = raw ? Number(raw) : NaN;
    return Number.isFinite(id) ? id : null;
  } catch (e) {
    return null;
  }
}

function getPriceForStorage(product, storageGb) {
  const storage = Number(storageGb);
  if (!product) return 0;
  if (!Number.isFinite(storage)) return Number(product.price) || 0;

  const storageOptions = Array.isArray(product.storageOptions) ? product.storageOptions : [];
  if (storageOptions.length && typeof storageOptions[0] === 'object') {
    const selectedOption = storageOptions.find(option => Number(option.gb) === storage);
    return selectedOption ? Number(selectedOption.price) || Number(product.price) || 0 : Number(product.price) || 0;
  }

  if (storageOptions.length && typeof storageOptions[0] === 'number') {
    const basePrice = Number(product.price) || 0;
    const sortedOptions = [...storageOptions].filter(Number.isFinite).sort((a, b) => a - b);
    const index = sortedOptions.indexOf(storage);
    if (index !== -1) {
      const step = Math.max(Math.round(basePrice * 0.15), 10000);
      return basePrice + step * index;
    }
  }

  return Number(product.price) || 0;
}

const galleryImageMap = {
  '15': ['img/15/1.jpg', 'img/15/2.jpg', 'img/15/3.jpg', 'img/15/4.jpg', 'img/15/5.jpg'],
  '15p': ['img/15p/1.jpg', 'img/15p/2.jpg', 'img/15p/3.jpg', 'img/15p/4.jpg', 'img/15p/5.jpg'],
  '15pm': ['img/15pm/1.jpeg', 'img/15pm/2.jpeg', 'img/15pm/3.jpeg', 'img/15pm/4.jpeg', 'img/15pm/5.jpeg'],
  '16': ['img/16/1.jpg', 'img/16/2.jpg', 'img/16/3.jpg', 'img/16/4.jpg'],
  '16pm': ['img/16pm/1.jpg', 'img/16pm/2.jpg', 'img/16pm/3.jpg', 'img/16pm/4.jpg'],
  '17': ['img/17/1.jpg', 'img/17/2.jpg', 'img/17/3.jpg', 'img/17/4.jpg', 'img/17/5.jpg', 'img/17/6.jpg'],
  '17e': ['img/17e/2.jpeg', 'img/17e/3.jpeg', 'img/17e/4.jpeg', 'img/17e/5.jpeg'],
  '17promax': ['img/17promax/1.jpg', 'img/17promax/2.jpg', 'img/17promax/3.jpg', 'img/17promax/4.jpg', 'img/17promax/5.jpg', 'img/17promax/6.jpg']
};

function getGalleryImages(product) {
  if (!product || product.brand !== 'iPhone') return [];

  const modelToFolder = {
    '15': '15',
    '15 Plus': '15',
    '15 Pro': '15p',
    '15 Pro Max': '15pm',
    '16': '16',
    '16 Plus': '16pm',
    '16 Pro': '16',
    '16 Pro Max': '16pm',
    '17': '17',
    '17e': '17e',
    '17 Pro': '17',
    '17 Pro Max': '17promax'
  };

  const folder = modelToFolder[product.model] || '';
  return galleryImageMap[folder] || [];
}

function initializeProductGallery(product) {
  const galleryRoot = document.querySelector('.product-gallery-thumbs');
  const mainImage = document.getElementById('product-main-image');
  if (!galleryRoot || !mainImage) return;

  const thumbButtons = Array.from(galleryRoot.querySelectorAll('.product-gallery-thumb'));
  thumbButtons.forEach(button => {
    button.addEventListener('click', () => {
      const nextSrc = button.dataset.src;
      if (!nextSrc) return;

      thumbButtons.forEach(item => item.classList.remove('active'));
      button.classList.add('active');

      mainImage.classList.remove('loaded');
      mainImage.src = nextSrc;
    });
  });

  mainImage.onload = () => mainImage.classList.add('loaded');
}

function addToCartById(productId) {
  if (!requireAuth()) return;

  const products = Array.isArray(window.cars) ? window.cars : [];
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const storageSelect = document.getElementById('storage-select');
  const colorSelect = document.getElementById('color-select');
  
  const selectedStorage = storageSelect ? String(storageSelect.value) : '';
  const selectedColor = colorSelect ? String(colorSelect.value) : '';
  const selectedPrice = getPriceForStorage(product, selectedStorage);

  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(item => item.id === productId && item.selectedStorage === selectedStorage && item.selectedColor === selectedColor);
  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    cart.push({ ...product, selectedStorage, selectedColor, selectedPrice, quantity: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));

  if (typeof updateCartCount === 'function') updateCartCount();
  Toast.success('Товар добавлен в корзину!', 'Успешно');
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const cartCount = document.querySelector('.cart-count');
  if (cartCount) {
    const totalQuantity = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    cartCount.textContent = totalQuantity;
  }
}

function renderProduct(product) {
  const root = document.getElementById('productRoot');
  if (!root) return;

  if (!product) {
    root.innerHTML = `
      <div class="product-not-found">
        <h2 style="margin:0 0 8px;">Товар не найден</h2>
        <p style="margin:0 0 12px; color: rgba(255,255,255,0.68);">Проверьте ссылку или вернитесь в каталог.</p>
        <a class="btn" href="catalog.html">Вернуться в каталог</a>
      </div>
    `;
    return;
  }

  document.title = `${product.brand} ${product.model} — ISTORE Apple Store`;

  const storageOptions = Array.isArray(product.storageOptions) ? product.storageOptions : [];
  const colorOptions = Array.isArray(product.colorOptions) ? product.colorOptions : [];
  const defaultStorage = storageOptions.length ? (typeof storageOptions[0] === 'object' ? storageOptions[0].gb : storageOptions[0]) : '';
  const defaultPrice = getPriceForStorage(product, defaultStorage);

  const storageSelect = storageOptions.length ? `
    <div class="option-group">
      <label for="storage-select">Память (GB)</label>
      <select id="storage-select" class="option-select">
        ${storageOptions.map(storage => {
          const size = typeof storage === 'object' ? storage.gb : storage;
          const storagePrice = getPriceForStorage(product, size);
          return `<option value="${size}"${size === defaultStorage ? ' selected' : ''}>${size} GB — ${Number(storagePrice).toLocaleString()} ₽</option>`;
        }).join('')}
      </select>
    </div>
  ` : '';

  const colorSelect = colorOptions.length ? `
    <div class="option-group">
      <label for="color-select">Цвет</label>
      <select id="color-select" class="option-select">
        ${colorOptions.map(color => `<option value="${color}">${color}</option>`).join('')}
      </select>
    </div>
  ` : '';

  const subtitleParts = [
    product.year ? String(product.year) : null
  ].filter(Boolean);
  const productGallery = getGalleryImages(product);

  root.innerHTML = `
    <div class="product-shell">
      <div class="product-media">
        <div class="product-gallery">
          <div class="product-gallery-main">
            <img id="product-main-image" class="loaded" src="${productGallery.length ? productGallery[0] : product.image}" alt="${product.brand} ${product.model}">
            <span class="product-gallery-badge">${productGallery.length ? `${productGallery.length} фото` : 'Фото нет'}</span>
          </div>
          ${productGallery.length ? `
            <div class="product-gallery-thumbs">
              ${productGallery.map((src, index) => `
                <button class="product-gallery-thumb${index === 0 ? ' active' : ''}" type="button" data-src="${src}" aria-label="Фото ${index + 1}">
                  <img src="${src}" alt="${product.brand} ${product.model} ${index + 1}">
                </button>
              `).join('')}
            </div>
          ` : '<div class="product-gallery-empty">Фотографии отсутствуют</div>'}
        </div>
      </div>

      <aside class="product-panel">
        <h1 class="product-title">${product.brand} ${product.model}</h1>
        <p class="product-subtitle">${subtitleParts.join(' • ')}</p>
        <div class="product-price" id="product-price">${Number(defaultPrice).toLocaleString()} ₽</div>
        <div class="product-storage-note" id="product-storage-note">${defaultStorage ? `Выбрано: ${defaultStorage} GB` : ''}</div>

        <div class="product-options">
          ${storageSelect}
          ${colorSelect}
        </div>

        <div class="product-actions">
          <button class="product-btn primary" type="button" onclick="addToCartById(${product.id})">
            <i class="fas fa-shopping-cart"></i> В корзину
          </button>
          <button class="product-btn favorite-btn" id="favorite-${product.id}" type="button" onclick="toggleFavorite(${product.id})">
            ${typeof isFavorite === 'function' && isFavorite(product.id) ? '<i class="fas fa-heart"></i> В избранном' : '<i class="far fa-heart"></i> Добавить в избранное'}
          </button>
        </div>

        <div class="product-specs">
          <div class="spec-row"><span>Категория</span><b>${product.brand || '—'}</b></div>
          <div class="spec-row"><span>Год</span><b>${product.year || '—'}</b></div>
        </div>

        <div class="product-desc">${product.description || ''}</div>
      </aside>
    </div>
  `;

  if (typeof updateFavoriteButton === 'function') updateFavoriteButton(product.id);

  const storageSelectElement = document.getElementById('storage-select');
  const productPriceElement = document.getElementById('product-price');
  const productStorageNote = document.getElementById('product-storage-note');

  if (storageSelectElement) {
    storageSelectElement.addEventListener('change', () => {
      const selectedValue = storageSelectElement.value;
      const selectedPriceValue = getPriceForStorage(product, selectedValue);
      if (productPriceElement) {
        productPriceElement.textContent = Number(selectedPriceValue).toLocaleString() + ' ₽';
      }
      if (productStorageNote) {
        productStorageNote.textContent = `Выбрано: ${selectedValue} GB`;
      }
    });
  }

  initializeProductGallery(product);
}

window.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  const id = getProductIdFromUrl();
  const products = Array.isArray(window.cars) ? window.cars : [];
  const product = id ? products.find(p => p.id === id) : null;
  renderProduct(product);
});



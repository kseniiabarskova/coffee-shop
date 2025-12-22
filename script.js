const coffeeData = [
    {
        id: 1,
        name: 'Классический Капучино',
        type: 'cappuccino',
        description: 'Сбалансированное сочетание эспрессо, горячего молока и молочной пены. Классический итальянский напиток с насыщенным вкусом.',
        image: 'Images/капучино.jpg',
        basePrice: 150
    },
    {
        id: 2,
        name: 'Капучино с корицей',
        type: 'cappuccino',
        description: 'Традиционный капучино с тонким ароматом корицы. Идеально для холодных дней.',
        image: 'Images/капучиноКорица.webp',
        basePrice: 155
    },
    {
        id: 3,
        name: 'Капучино с какао',
        type: 'cappuccino',
        description: 'Нежный капучино с натуральным какао. Шоколадные ноты гармонируют с кофейным вкусом.',
        image: 'Images/капучиноКакао.avif',
        basePrice: 160
    },
    {
        id: 4,
        name: 'Капучино Мокко',
        type: 'cappuccino',
        description: 'Смесь капучино и мокко. Насыщенный вкус кофе с шоколадным оттенком.',
        image: 'Images/капучиноМокко.webp',
        basePrice: 170
    },
    {
        id: 5,
        name: 'Классический Латте',
        type: 'latte',
        description: 'Мягкий кофейный напиток с преобладанием молока. Идеален для утреннего кофе.',
        image: 'Images/Латте.jpg',
        basePrice: 140
    },
    {
        id: 6,
        name: 'Латте Макиато',
        type: 'latte',
        description: 'Латте с красивыми слоями. Молоко, пена и эспрессо создают визуальный эффект.',
        image: 'Images/ЛаттеМакиато.jpg',
        basePrice: 145
    },
    {
        id: 7,
        name: 'Латте Ванильный',
        type: 'latte',
        description: 'Классический латте с ванильным сиропом. Нежный сладкий вкус.',
        image: 'Images/ЛаттеВанильный.webp',
        basePrice: 155
    },
    {
        id: 8,
        name: 'Латте Карамель',
        type: 'latte',
        description: 'Латте с карамельным сиропом. Сладкий и сбалансированный вкус.',
        image: 'Images/ЛаттеКарамель.webp',
        basePrice: 160
    },
    {
        id: 9,
        name: 'Латте Медовый',
        type: 'latte',
        description: 'Латте с натуральным медом. Натуральная сладость и нежный вкус.',
        image: 'Images/ЛаттеМедовый.jpg',
        basePrice: 165
    },
    {
        id: 10,
        name: 'Классический Американо',
        type: 'americano',
        description: 'Эспрессо с добавлением горячей воды. Крепкий, но нежный напиток.',
        image: 'Images/Американо.jpg',
        basePrice: 120
    },
    {
        id: 11,
        name: 'Американо с молоком',
        type: 'americano',
        description: 'Американо с молоком. Смягчает горечь и добавляет кремовость.',
        image: 'Images/АмериканосМолоком.jpg',
        basePrice: 130
    },
    {
        id: 12,
        name: 'Долгий Американо',
        type: 'americano',
        description: 'Американо с большим количеством воды. Мягкий вкус для долгого наслаждения.',
        image: 'Images/ДолгийАмерикано.webp',
        basePrice: 125
    },
    {
        id: 13,
        name: 'Эспрессо Одинарный',
        type: 'espresso',
        description: 'Один шот эспрессо. Концентрированный вкус настоящего кофе.',
        image: 'Images/Эспрессо.webp',
        basePrice: 80
    },
    {
        id: 14,
        name: 'Эспрессо Двойной',
        type: 'espresso',
        description: 'Два шота эспрессо. Для любителей насыщенного кофейного вкуса.',
        image: 'Images/ЭспрессоДвойной.webp',
        basePrice: 100
    },
    {
        id: 15,
        name: 'Эспрессо Макиато',
        type: 'espresso',
        description: 'Эспрессо с небольшой шапкой молочной пены. Смягчает интенсивность.',
        image: 'Images/ЭспрессоМакиато.webp',
        basePrice: 110
    },
    {
        id: 16,
        name: 'Классический Флэт Уайт',
        type: 'flatwhite',
        description: 'Два шота эспрессо с молоком. Кремовая текстура и сбалансированный вкус.',
        image: 'Images/ФлэтУайт.jfif',
        basePrice: 160
    },
    {
        id: 17,
        name: 'Флэт Уайт Интенсивный',
        type: 'flatwhite',
        description: 'Флэт уайт с дополнительным шотом эспрессо. Более насыщенный вкус.',
        image: 'Images/ФлэтУайтИнт.webp',
        basePrice: 175
    }
];

let selectedType = 'all';
let currentCoffee = null;
let currentSize = 'mini';
let currentMilk = 'standart';
let currentQuantity = 1;
let currentExtras = { sugar: false, syrup: false };
let order = [];
let orderItemId = 0; 

function saveOrderToStorage() {
    localStorage.setItem('coffeeOrder', JSON.stringify(order));
}

function loadOrderFromStorage() {
    const saved = localStorage.getItem('coffeeOrder');
    if (saved) {
        order = JSON.parse(saved);
        if (order.length > 0) {
            orderItemId = Math.max(...order.map(item => item.id || 0));
        }
    }
}

function toggleOrderPanel() {
    const orderPage = document.getElementById('orderPage');
    orderPage.classList.toggle('active');
    if (orderPage.classList.contains('active')) {
        updateOrderDisplay();
    }
}
function toggleBurgerMenu() {
    const burgerMenu = document.getElementById('burgerMenu');
    const coffeeFilters = document.querySelector('.coffee-filters');
    
    burgerMenu.classList.toggle('active');
    coffeeFilters.classList.toggle('active');
}

function filterAndRenderCoffee(searchTerm = '') {
    let filtered = coffeeData;
    if (selectedType !== 'all') {
        filtered = filtered.filter(c => c.type === selectedType);
    }
    if (searchTerm) {
        const q = searchTerm.toLowerCase();
        filtered = filtered.filter(c => c.name.toLowerCase().includes(q));
    }
    renderCoffeeCards(filtered);
}

function renderCoffeeCards(coffees) {
    const grid = document.getElementById('coffeeGrid');
    grid.innerHTML = '';

    if (coffees.length === 0) {
        grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:2rem;color:#BCAAA4;">Кофе не найден</div>';
        return;
    }
    
    coffees.forEach(coffee => {
        const card = document.createElement('div');
        card.className = 'coffee-card';
        card.innerHTML = `
            <img src="${coffee.image}" alt="${coffee.name}" class="coffee-card-image">
            <div class="coffee-card-body">
                <h3 class="coffee-card-title">${coffee.name}</h3>
                <p class="coffee-card-desc">${coffee.description}</p>
                <div class="coffee-card-footer">
                    <span class="coffee-price">${coffee.basePrice} ₽</span>
                    <button class="coffee-card-btn" data-coffee-id="${coffee.id}">Добавить</button>
                </div>
            </div>
        `;
        card.querySelector('.coffee-card-btn').addEventListener('click', () => {
            openDetail(coffee);
        });
        grid.appendChild(card);
    });
}

function openDetail(coffee) {
    currentCoffee = coffee;
    currentSize = 'mini';
    currentMilk = 'standart';
    currentQuantity = 1;
    currentExtras = { sugar: false, syrup: false };
    
    const image = document.getElementById('detailImage');
    image.src = coffee.image;
    image.alt = coffee.name;
    document.getElementById('detailTitle').textContent = coffee.name;
    document.getElementById('detailDesc').textContent = coffee.description;
    
    renderDetailOptions();
    calculateDetailPrice();
    
    document.getElementById('detailPage').classList.add('active');
    document.body.classList.add('modal-open');
}

function renderDetailOptions() {
    document.querySelectorAll('.coffee-size-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.type === currentSize) {
            btn.classList.add('active');
        }
    });
    
    document.querySelectorAll('.coffee-milk-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.type === currentMilk) {
            btn.classList.add('active');
        }
    });
    
    const sugarCheckbox = document.getElementById('sugarCheckbox');
    const syrupCheckbox = document.getElementById('syrupCheckbox');
    
    if (sugarCheckbox) 
        sugarCheckbox.checked = currentExtras.sugar;
    if (syrupCheckbox) 
        syrupCheckbox.checked = currentExtras.syrup;
    
    document.getElementById('quantityValue').textContent = currentQuantity;
}

function calculateDetailPrice() {
    let price = currentCoffee.basePrice;
    
    const sizePrices = {
        'mini': 0,     
        'medium': 50,  
        'big': 100     
    };
    const milkPrices = {
        'standart': 0,   
        'soy': 30,      
        'oves': 50,   
        'coconut': 50    
    };
    
    if (sizePrices[currentSize] !== undefined) {
        price += sizePrices[currentSize];
    }
    
    if (milkPrices[currentMilk] !== undefined) {
        price += milkPrices[currentMilk];
    }

    if (currentExtras.sugar) price += 15;
    if (currentExtras.syrup) price += 30;

    const total = price * currentQuantity;
    document.getElementById('detailPrice').textContent = total + ' ₽';
}

function addToOrder() {
    if (!currentCoffee) return;
    

    let price = currentCoffee.basePrice;
    const sizePrices = { 'mini': 0, 'medium': 50, 'big': 100 };
    const milkPrices = { 'standart': 0, 'soy': 30, 'oves': 50, 'coconut': 50 };
    
    price += sizePrices[currentSize] || 0;
    price += milkPrices[currentMilk] || 0;
    if (currentExtras.sugar) price += 15;
    if (currentExtras.syrup) price += 30;
    
    const totalPrice = price * currentQuantity;
    
    const existingItemIndex = order.findIndex(item => 
        item.coffeeId === currentCoffee.id &&
        item.size === currentSize &&
        item.milk === currentMilk &&
        item.extras.sugar === currentExtras.sugar &&
        item.extras.syrup === currentExtras.syrup
    );
    
    if (existingItemIndex !== -1) {
        order[existingItemIndex].quantity += currentQuantity;
        order[existingItemIndex].price += totalPrice;
    } else {
        orderItemId++;
        const orderItem = {
            id: orderItemId,
            coffeeId: currentCoffee.id,
            name: currentCoffee.name,
            size: currentSize,
            milk: currentMilk,
            extras: {...currentExtras},
            quantity: currentQuantity,
            price: totalPrice
        };
        order.push(orderItem);
    }
    
    saveOrderToStorage();
    updateOrderDisplay();
    closeDetail();
    alert(`Добавлено в заказ: ${currentCoffee.name} x${currentQuantity}`);
}

function updateOrderDisplay() {
    const totalItems = order.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = order.reduce((sum, item) => sum + item.price, 0);

    document.getElementById('orderCountDisplay').textContent = totalItems;

    const orderItemsContainer = document.getElementById('orderItems');
    
    if (order.length === 0) {
        orderItemsContainer.innerHTML = '<div class="empty-order">Заказ пуст</div>';
    } else {
        orderItemsContainer.innerHTML = order.map(item => `
            <div class="order-item">
                <div class="order-item-info">
                    <div class="order-item-name">${item.name}</div>
                    <div class="order-item-details">
                        ${getSizeName(item.size)} | ${getMilkName(item.milk)}
                        ${item.extras.sugar ? '| Сахар' : ''}
                        ${item.extras.syrup ? '| Сироп' : ''}
                    </div>
                    <div class="order-item-details">Кол-во: ${item.quantity}</div>
                    <div class="order-item-price">${item.price} ₽</div>
                </div>
                <button class="order-item-remove" data-id="${item.id}">✕</button>
            </div>
        `).join('');

        document.querySelectorAll('.order-item-remove').forEach(btn => {
            btn.addEventListener('click', e => {
                const id = parseInt(e.target.dataset.id);
                order = order.filter(item => item.id !== id);
                saveOrderToStorage();
                updateOrderDisplay();
            });
        });
    }

    document.getElementById('totalItems').textContent = totalItems;
    document.getElementById('totalPrice').textContent = totalPrice + ' ₽';
}

function getSizeName(size) {
    const sizeNames = {
        'mini': 'Маленький',
        'medium': 'Средний',
        'big': 'Большой'
    };
    return sizeNames[size] || size;
}

function getMilkName(milk) {
    const milkNames = {
        'standart': 'Обычное молоко',
        'soy': 'Соевое молоко',
        'oves': 'Овсяное молоко',
        'coconut': 'Кокосовое молоко'
    };
    return milkNames[milk] || milk;
}

function checkout() {
    if (order.length === 0) {
        alert('Заказ пуст!');
        return;
    }

    const totalPrice = order.reduce((sum, item) => sum + item.price, 0);

    alert(`Спасибо за заказ!\nИтого: ${totalPrice} ₽\nВаш заказ принят!`);

    order = [];
    orderItemId = 0;
    saveOrderToStorage();
    updateOrderDisplay();
    document.getElementById('orderPage').classList.remove('active'); // Исправлено здесь
}

function closeDetail() {
    document.getElementById('detailPage').classList.remove('active');
    document.body.classList.remove('modal-open');
}

document.addEventListener('DOMContentLoaded', () => {
    loadOrderFromStorage();
    setupEventListeners();
    filterAndRenderCoffee();
    updateOrderDisplay();
});

function setupEventListeners() {
    document.querySelectorAll('.coffee-type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.coffee-type-btn').forEach(b => 
                b.classList.remove('active'));
            btn.classList.add('active');
            selectedType = btn.dataset.type;
            filterAndRenderCoffee();
        });
    });

    document.getElementById('searchInput').addEventListener('input', e => {
        filterAndRenderCoffee(e.target.value);
    });

    document.getElementById('burgerMenu').addEventListener('click', toggleBurgerMenu);

    document.getElementById('detailClose').addEventListener('click', closeDetail);
    document.getElementById('detailCancelBtn').addEventListener('click', closeDetail);

    document.getElementById('sizeButtons').addEventListener('click', e => {
        if (e.target.classList.contains('coffee-size-btn')) {
            document.querySelectorAll('.coffee-size-btn').forEach(b => {
                b.classList.remove('active');
            });
            e.target.classList.add('active');
            currentSize = e.target.dataset.type;
            calculateDetailPrice();
        }
    });

    document.getElementById('milkButtons').addEventListener('click', e => {
        if (e.target.classList.contains('coffee-milk-btn')) {
            document.querySelectorAll('.coffee-milk-btn').forEach(b => {
                b.classList.remove('active');
            });
            e.target.classList.add('active');
            currentMilk = e.target.dataset.type;
            calculateDetailPrice();
        }
    });

    document.getElementById('sugarCheckbox').addEventListener('change', e => {
        currentExtras.sugar = e.target.checked;
        calculateDetailPrice();
    });

    document.getElementById('syrupCheckbox').addEventListener('change', e => {
        currentExtras.syrup = e.target.checked;
        calculateDetailPrice();
    });

    document.getElementById('quantityPlus').addEventListener('click', () => {
        currentQuantity++;
        document.getElementById('quantityValue').textContent = currentQuantity;
        calculateDetailPrice();
    });

    document.getElementById('quantityMinus').addEventListener('click', () => {
        if (currentQuantity > 1) {
            currentQuantity--;
            document.getElementById('quantityValue').textContent = currentQuantity;
            calculateDetailPrice();
        }
    });

    document.getElementById('addToOrderBtn').addEventListener('click', addToOrder);

    document.getElementById('orderStatusBtn').addEventListener('click', toggleOrderPanel);

    document.getElementById('orderPanelClose').addEventListener('click', () => {
        document.getElementById('orderPage').classList.remove('active'); // Исправлено здесь
    });

    document.getElementById('checkoutBtn').addEventListener('click', checkout);

    document.getElementById('detailPage').addEventListener('click', (e) => {
        if (e.target.id === 'detailPage') {
            closeDetail();
        }
    });

    document.getElementById('orderPage').addEventListener('click', (e) => {
        if (e.target.id === 'orderPage') {
            document.getElementById('orderPage').classList.remove('active'); // Исправлено здесь
        }
    });
}


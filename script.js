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

document.addEventListener('DOMContentLoaded', function() {
    // Обработчики для кнопок фильтров
    document.querySelectorAll('.coffee-type-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Удаляем активный класс у всех кнопок
            document.querySelectorAll('.coffee-type-btn').forEach(b => {
                b.classList.remove('active');
            });
            // Добавляем активный класс нажатой кнопке
            this.classList.add('active');
            // Обновляем выбранный тип
            selectedType = this.dataset.type;
            // Фильтруем карточки
            filterAndRenderCoffee();
        });
    });
    
    // Обработчик поиска
    document.getElementById('searchInput').addEventListener('input', function(e) {
        filterAndRenderCoffee(e.target.value);
    });
    
    // Первоначальная отрисовка
    filterAndRenderCoffee();
});

document.addEventListener('DOMContentLoaded', function() {
    filterAndRenderCoffee(); 
});

function filterAndRenderCoffee(searchTerm = '') {
    let filtered = coffeeData;

    if (selectedType !== 'all') {
        filtered = filtered.filter(c => c.type === selectedType);
    }

    if (searchTerm) {
        const q = searchTerm.toLowerCase();
        filtered = filtered.filter(c =>
            c.name.toLowerCase().includes(q)
        );
    }

    renderCoffeeCards(filtered);
}

function renderCoffeeCards(coffees) {
    const grid = document.getElementById('coffeeGrid');
    grid.innerHTML = '';
    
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
        grid.appendChild(card);
    });
}
document.addEventListener('DOMContentLoaded', function() {
    // Текущее состояние пончика
    let donutState = {
        base: 'classic',
        glaze: 'none',
        sprinkles: 'none'
    };

    // Получаем элементы DOM
    const donutBase = document.getElementById('donutBase');
    const donutGlaze = document.getElementById('donutGlaze');
    const donutSprinkles = document.getElementById('donutSprinkles');
    const donutName = document.getElementById('donutName');
    const resetBtn = document.getElementById('resetBtn');

    // Получаем все кнопки
    const baseBtns = document.querySelectorAll('.base-btn');
    const glazeBtns = document.querySelectorAll('.glaze-btn');
    const sprinklesBtns = document.querySelectorAll('.sprinkles-btn');

    // Функция обновления внешнего вида пончика
    function updateDonut() {
        // Обновляем классы для основы
        donutBase.className = 'donut-base';
        if (donutState.base !== 'classic') {
            donutBase.classList.add(`donut-base-${donutState.base}`);
        }

        // Обновляем классы для глазури
        donutGlaze.className = 'donut-glaze';
        if (donutState.glaze !== 'none') {
            donutGlaze.classList.add(`donut-glaze-${donutState.glaze}`);
        }

        // Обновляем классы для посыпки
        donutSprinkles.className = 'donut-sprinkles';
        if (donutState.sprinkles !== 'none') {
            donutSprinkles.classList.add(`donut-sprinkles-${donutState.sprinkles}`);
        }

        // Обновляем название
        updateDonutName();
    }

    // Функция обновления названия пончика
    function updateDonutName() {
        let name = 'Начинка: ';
        
        switch(donutState.base) {
            case 'classic': name += 'Классическое тесто'; break;
            case 'chocolate': name += 'Шоколадное тесто'; break;
            case 'red-velvet': name += 'Красный бархат'; break;
        }
        
        if (donutState.glaze !== 'none') {
            switch(donutState.glaze) {
                case 'strawberry': name += ' с клубничной глазурью'; break;
                case 'chocolate': name += ' с шоколадной глазурью'; break;
                case 'vanilla': name += ' с ванильной глазурью'; break;
            }
        } else {
            name += ' без глазури';
        }
        
        if (donutState.sprinkles !== 'none') {
            switch(donutState.sprinkles) {
                case 'colorful': name += ' и разноцветной посыпкой'; break;
                case 'chocolate': name += ' и шоколадной посыпкой'; break;
                case 'nuts': name += ' и орешками'; break;
            }
        }
        
        donutName.textContent = name;
    }

    // Функция обновления активного состояния кнопок
    function updateActiveButtons() {
        // Обновляем кнопки основы
        baseBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.base === donutState.base) {
                btn.classList.add('active');
            }
        });

        // Обновляем кнопки глазури
        glazeBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.glaze === donutState.glaze) {
                btn.classList.add('active');
            }
        });

        // Обновляем кнопки посыпки
        sprinklesBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.sprinkles === donutState.sprinkles) {
                btn.classList.add('active');
            }
        });
    }

    // Обработчики событий для кнопок основы
    baseBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            donutState.base = this.dataset.base;
            updateActiveButtons();
            updateDonut();
        });
    });

    // Обработчики событий для кнопок глазури
    glazeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            donutState.glaze = this.dataset.glaze;
            updateActiveButtons();
            updateDonut();
        });
    });

    // Обработчики событий для кнопок посыпки
    sprinklesBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            donutState.sprinkles = this.dataset.sprinkles;
            updateActiveButtons();
            updateDonut();
        });
    });

    // Обработчик для кнопки сброса
    resetBtn.addEventListener('click', function() {
        donutState = {
            base: 'classic',
            glaze: 'none',
            sprinkles: 'none'
        };
        updateActiveButtons();
        updateDonut();
    });

    // Инициализация - устанавливаем начальное состояние
    updateDonut();
});
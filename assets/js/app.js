(function () {
    var selectedCategory = 'ranks';
    var selectedIndex = 1;
    var selectedTerm = 'На месяц';
    var products = {
        ranks: [
            { name: 'Цербер', price: { month: 14, forever: 64 } },
            { name: 'Маркиз', price: { month: 39, forever: 99 } },
            { name: 'Граф', price: { month: 59, forever: 159 } },
            { name: 'Орион', price: { month: 99, forever: 239 } },
            { name: 'Визирь', price: { month: 149, forever: 299 } },
            { name: 'Феникс', price: { month: 239, forever: 439 } },
            { name: 'Рыцарь', price: { month: 329, forever: 539 } },
            { name: 'Правитель', price: { month: 529, forever: 689 } },
            { name: 'Властелин', price: { month: 879, forever: 1399 } },
            { name: 'Император', price: { month: 1299, forever: 2999 } }
        ],
        cases: [
            { name: 'Стартовый кейс', price: { month: 19, forever: 49 }},
            { name: 'Кейс исследователя', price: { month: 49, forever: 99 } },
            { name: 'Кейс героя', price: { month: 99, forever: 149 } },
            { name: 'Коллекция сезона', price: { month: 149, forever: 299 } }
        ],
        shards: [
            { name: '100 осколков', price: { month: 29, forever: 69 } },
            { name: '300 осколков', price: { month: 69, forever: 129 } },
            { name: '700 осколков', price: { month: 129, forever: 249 } },
            { name: '1500 осколков', price: { month: 249, forever: 499 } }
        ],
        other: [
            { name: 'Цветной ник', price: { month: 29, forever: 49 } },
            { name: 'Эффект появления', price: { month: 49, forever: 79 } },
            { name: 'Набор эмоций', price: { month: 79, forever: 199 } }
        ]
    };

    function priceOf(item, term) {
        if (!item) return 0;
        if (item.price && typeof item.price === 'object') {
            return term === 'Навсегда' ? item.price.forever : item.price.month;
        }
        return item.price;
    }

    var dialog = document.getElementById('dialog');
    var lastFocused = null;

    function dialogIsOpen() {
        return dialog && dialog.classList.contains('visible');
    }

    function openDialog(title, text) {
        if (!dialog) return;
        lastFocused = document.activeElement;
        var t = document.getElementById('dialog-title');
        var p = document.getElementById('dialog-text');
        if (t) t.textContent = title || 'Информация';
        if (p) p.textContent = text || '';
        dialog.classList.add('visible');
        var btn = dialog.querySelector('[data-close-dialog]');
        if (btn) btn.focus();
    }

    function closeDialog() {
        if (!dialog) return;
        dialog.classList.remove('visible');
        if (lastFocused && lastFocused.focus) lastFocused.focus();
        lastFocused = null;
    }

    function toggleRule(heading) {
        var rule = heading.closest('.rule');
        if (!rule) return;
        var isOpen = rule.classList.contains('open');
        rule.classList.toggle('open', !isOpen);
        heading.setAttribute('aria-expanded', String(!isOpen));
        var marker = heading.querySelector('b');
        if (marker) marker.textContent = isOpen ? '+' : '\u2212';
    }

    function renderProducts() {
        var list = document.getElementById('product-list');
        if (!list) return;
        list.innerHTML = '';
        products[selectedCategory].forEach(function (item, index) {
            var row = document.createElement('div');
            row.className = 'product-row' + (index === selectedIndex ? ' chosen' : '');
            row.setAttribute('role', 'button');
            row.setAttribute('tabindex', '0');
            row.innerHTML = '<span>' + item.name + '</span><span class="product-price">от ' +
                priceOf(item, 'На месяц') + ' ₽ ›</span>';
            row.onclick = function () { selectedIndex = index; renderProducts(); };
            list.appendChild(row);
        });

        var product = products[selectedCategory][selectedIndex];
        document.getElementById('preview-name').textContent = product.name;
        document.getElementById('product-name').textContent = product.name;

        var prevImg = document.getElementById('preview-image');
        if (prevImg) {
            if (selectedCategory === 'cases') {
                prevImg.src = 'assets/images/chest.webp';
                prevImg.width = 640; prevImg.height = 640;
            } else {
                prevImg.src = 'assets/images/player.webp';
                prevImg.width = 1446; prevImg.height = 2240;
            }
            prevImg.alt = 'Превью товара ' + product.name;
        }

        var details = selectedCategory === 'ranks'
            ? '<li>Название в чате — <span>' + product.name + '</span></li><li>Оформление профиля — <span>цвет и стиль</span></li><li>Дополнительный набор — <span>предметы</span></li><li>Коллекция эффектов — <span>для персонажа</span></li>'
            : '<li>Выбранный набор — <span>' + product.name + '</span></li><li>Описание игровой коллекции</li><li>Содержимое можно посмотреть в каталоге</li>';
        document.getElementById('product-description').innerHTML = '<ul>' + details + '</ul>';

        document.getElementById('choose-product').textContent =
            'Выбрать за ' + priceOf(product, selectedTerm) + ' ₽';
    }

    function setCategory(category) {
        selectedCategory = category;
        selectedIndex = 0;
        document.querySelectorAll('.tab').forEach(function (tab) {
            var on = tab.getAttribute('data-category') === category;
            tab.className = 'tab' + (on ? ' active' : '');
            tab.setAttribute('aria-selected', String(on));
        });
        renderProducts();
    }

    function setTerm(element, term) {
        selectedTerm = term;
        document.querySelectorAll('.terms span').forEach(function (item) {
            item.className = '';
            item.setAttribute('aria-pressed', 'false');
        });
        element.className = 'selected';
        element.setAttribute('aria-pressed', 'true');
        renderProducts(); 
    }

    function selectProduct() {
        var item = products[selectedCategory][selectedIndex];
        openDialog(item.name, 'Вы выбрали «' + item.name + '», срок: ' +
            selectedTerm.toLowerCase() + '. Это демонстрация каталога: оплата и выдача игровых товаров недоступны.');
    }

    function showReward(name) {
        openDialog(name, 'Пример награды «' + name + '». Здесь можно изучить оформление коллекции. Получение предметов на игровом сервере не подключено.');
    }

    renderProducts();
    document.querySelectorAll('[data-term]').forEach(function (el) {
        el.setAttribute('aria-pressed', el.classList.contains('selected') ? 'true' : 'false');
    });

    window.renderProducts = renderProducts;
    window.setCategory = setCategory;
    window.setTerm = setTerm;
    window.selectProduct = selectProduct;
    window.showReward = showReward;
    window.toggleRule = toggleRule;
    window.openDialog = openDialog;
    window.closeDialog = closeDialog;

    document.addEventListener('click', function (e) {
        var tab = e.target.closest('[data-category]');
        if (tab) { setCategory(tab.dataset.category); return; }

        var term = e.target.closest('[data-term]');
        if (term) { setTerm(term, term.dataset.term); return; }

        if (e.target.closest('[data-select-product]')) { selectProduct(); return; }

        var reward = e.target.closest('[data-reward]');
        if (reward) { showReward(reward.dataset.reward); return; }

        var toggle = e.target.closest('[data-toggle-rule]');
        if (toggle) { toggleRule(toggle); return; }

        if (e.target.closest('[data-close-dialog]')) { closeDialog(); }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            var el = e.target.closest("[role='button'], [role='tab']");
            if (el) { e.preventDefault(); el.click(); }
        }
        if (e.key === 'Escape' && dialogIsOpen()) { closeDialog(); }
        if (e.key === 'Tab' && dialogIsOpen()) {
            var items = Array.from(dialog.querySelectorAll("button, [href], [tabindex]:not([tabindex='-1'])"))
                .filter(function (el) { return !el.disabled && el.offsetParent !== null; });
            if (!items.length) return;
            var first = items[0], last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });

    if (dialog) {
        dialog.addEventListener('click', function (event) {
            if (event.target === this) closeDialog();
        });
    }
})();
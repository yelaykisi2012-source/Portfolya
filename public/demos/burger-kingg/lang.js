const translations = {
    "uz": {
        "nav_menu": "Menyu",
        "nav_contact": "Aloqa",
        "hero_title": "Haqiqiy Olovda Pishirilgan <br><span>Ta'mni His Eting!</span>",
        "hero_desc": "Eng sara go'sht, yangi sabzavotlar va maxsus souslar bilan tayyorlangan burgerlar. Hoziroq buyurtma bering va mazzani his qiling.",
        "hero_btn": "Menyuni ko'rish",
        "const_title": "O'zing Yasa <span>(Konstruktor)</span>",
        "const_desc": "Tasavvuringizdagi eng zo'r burgerni yarating!",
        "menu_title": "Bizning <span>Menyu</span>",
        "menu_desc": "Eng ko'p sotiladigan va sevimli taomlarimiz",
        "filter_all": "Barchasi",
        "filter_beef": "Mol Go'shtli",
        "filter_chicken": "Tovuqli",
        "filter_snacks": "Garnirlar",
        "filter_drinks": "Ichimliklar",
        "add_to_cart": "Qo'shish",
        "cart_title": "Sizning Savatchangiz",
        "cart_checkout": "Buyurtma berish",
        "contact_title": "📞 Biz bilan aloqa",
        "contact_address": "Manzil: Toshkent shahar, Chilonzor tumani",
        "rights": "© 2026 Burger Kingg. Barcha huquqlar himoyalangan."
    },
    "ru": {
        "nav_menu": "Меню",
        "nav_contact": "Контакты",
        "hero_title": "Почувствуй вкус, <br><span>приготовленный на огне!</span>",
        "hero_desc": "Бургеры из отборного мяса, свежих овощей и фирменных соусов. Закажите сейчас и почувствуйте разницу.",
        "hero_btn": "Смотреть меню",
        "const_title": "Собери Сам <span>(Конструктор)</span>",
        "const_desc": "Создай бургер своей мечты!",
        "menu_title": "Наше <span>Меню</span>",
        "menu_desc": "Самые популярные и любимые блюда",
        "filter_all": "Все",
        "filter_beef": "Говядина",
        "filter_chicken": "Курица",
        "filter_snacks": "Гарниры",
        "filter_drinks": "Напитки",
        "add_to_cart": "Добавить",
        "cart_title": "Ваша Корзина",
        "cart_checkout": "Оформить заказ",
        "contact_title": "📞 Связаться с нами",
        "contact_address": "Адрес: г. Ташкент, Чиланзарский район",
        "rights": "© 2026 Burger Kingg. Все права защищены."
    }
};

let currentLang = localStorage.getItem('burger_lang') || 'uz';

function switchLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('burger_lang', lang);
    applyTranslations();
    
    // Update button styles
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if(btn.getAttribute('data-lang') === lang) btn.classList.add('active');
    });
}

function applyTranslations() {
    const dict = translations[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if(dict[key]) {
            if(el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = dict[key];
            } else {
                el.innerHTML = dict[key];
            }
        }
    });
}

// Auto apply on load
window.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
    switchLanguage(currentLang);
});

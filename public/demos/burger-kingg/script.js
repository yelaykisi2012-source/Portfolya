// ----------------- API Configuration -----------------
const API_BASE_URL = window.location.protocol === 'file:' ? 'http://localhost:8080' : '';

// ----------------- Dark Mode Logic -----------------
const themeToggle = document.getElementById('theme-toggle');

// ----------------- Toast Notifications -----------------
window.showToast = function(msg, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `custom-toast ${type}`;
    
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';
    
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${msg.replace(/\n/g, '<br>')}</span>`;
    container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remove after 3.5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3500);
};

// ----------------- Core Initialization -----------------
const body = document.documentElement; // using root html element for theme

// Load saved theme
const savedTheme = localStorage.getItem('burgerqiroli_theme') || 'light';
if (savedTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
    if(themeToggle) themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

if(themeToggle) {
    themeToggle.addEventListener('click', () => {
        if (body.getAttribute('data-theme') === 'dark') {
            body.removeAttribute('data-theme');
            localStorage.setItem('burgerqiroli_theme', 'light');
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        } else {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('burgerqiroli_theme', 'dark');
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    });
}

// ----------------- Helper functions -----------------
// ----------------- Mobil menyu (Termez uslubida) -----------------
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

// ----------- Filter Logic -----------
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        menuCards.forEach(card => {
            card.style.display = (filter === 'all' || card.getAttribute('data-category') === filter) ? 'flex' : 'none';
        });
    });
});

// ----------- Cart & Loyalty Logic -----------
let cart = JSON.parse(localStorage.getItem('burgerqiroli_cart')) || [];
let loyaltyBurgers = parseInt(localStorage.getItem('burgerqiroli_loyalty')) || 0;

// PWA Install Logic
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    // Stash the event so it can be triggered later.
    deferredPrompt = e;
    
    // Check if we have an install button (we can use the 'Bizning ilova' button we just added)
    const installBtn = document.querySelector('.btn-download-app');
    if (installBtn) {
        installBtn.removeAttribute('href');
        installBtn.removeAttribute('download');
        installBtn.innerHTML = '<i class="fa-solid fa-download"></i> Ilovani O\'rnatish';
        
        installBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                if (outcome === 'accepted') {
                    console.log('User accepted the install prompt');
                } else {
                    console.log('User dismissed the install prompt');
                }
                deferredPrompt = null;
            } else if (!isIos()) {
                if (window.location.protocol === 'file:') {
                    showToast("⚠️ Ilovani o'rnatish uchun sayt maxsus server (masalan, Live Server) orqali yoki internetga yuklangan bo'lishi kerak.", "error");
                } else {
                    showToast("Brauzeringiz ilova o'rnatishni qo'llab-quvvatlamaydi yoki ilova allaqachon o'rnatilgan.", "info");
                }
            }
        });
    }
});

// Detect iOS for custom install message
const isIos = () => {
  const userAgent = window.navigator.userAgent.toLowerCase();
  return /iphone|ipad|ipod/.test( userAgent );
}

if (isIos() && !window.navigator.standalone) {
    const installBtn = document.querySelector('.btn-download-app');
    if (installBtn) {
        installBtn.removeAttribute('href');
        installBtn.removeAttribute('download');
        installBtn.innerHTML = '<i class="fa-brands fa-apple"></i> O\'rnatish (iOS)';
        installBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showToast("iOS da o'rnatish uchun:\n1. Pastdagi 'Ulashish' (Share) tugmasini bosing.\n2. 'Asosiy ekranga qo'shish' (Add to Home Screen) ni tanlang.", "info");
        });
    }
}

// Fallback for non-PWA environments (like file:// protocol) when no events fire
const fallbackInstallBtn = document.querySelector('.btn-download-app');
if (fallbackInstallBtn && !isIos()) {
    fallbackInstallBtn.addEventListener('click', (e) => {
        if (!deferredPrompt && window.location.protocol === 'file:') {
            e.preventDefault();
            showToast("⚠️ Ilovani o'rnatish uchun sayt maxsus server orqali ochilishi kerak.", "error");
        }
    });
}

const cartIcon = document.getElementById('cart-icon');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItemsList = document.getElementById('cart-items');
const cartCount = document.querySelector('.cart-count');
const totalPriceElement = document.getElementById('total-price');
const btnCheckout = document.getElementById('btn-checkout');

// ==========================================
// AUTHENTICATION LOGIC (Phone & Profile)
// ==========================================
const authBtn = document.getElementById('auth-btn');
const authBtnText = document.getElementById('auth-btn-text');
const authModal = document.getElementById('auth-modal');
const closeAuth = document.getElementById('close-auth');

const stepPhone = document.getElementById('auth-step-phone');
const stepSms = document.getElementById('auth-step-sms');
const stepName = document.getElementById('auth-step-name');
const stepProfile = document.getElementById('auth-step-profile');

const phoneInput = document.getElementById('auth-phone');
const smsInput = document.getElementById('auth-sms-code');
const nameInput = document.getElementById('auth-name');

let tempPhone = '';

// Check logged in state on load
function updateAuthUI() {
    const savedName = localStorage.getItem('burgerqiroli_user_name');
    const savedPhone = localStorage.getItem('burgerqiroli_user_phone');
    
    if (savedName && savedPhone) {
        if (authBtnText) authBtnText.innerText = savedName; // Show name in navbar
        const nameEl = document.getElementById('profile-display-name');
        const phoneEl = document.getElementById('profile-display-phone');
        if (nameEl) nameEl.innerText = savedName;
        if (phoneEl) phoneEl.innerText = "+998 " + savedPhone;
    } else if (authBtnText) {
        authBtnText.innerText = "Kirish";
    }
}
updateAuthUI();

// Open Auth Modal
if (authBtn) {
    authBtn.addEventListener('click', () => {
        authModal.classList.add('show');
        const savedName = localStorage.getItem('burgerqiroli_user_name');
        
        // Hide all steps first
        document.querySelectorAll('.auth-step').forEach(el => el.style.display = 'none');
        
        if (savedName) {
            stepProfile.style.display = 'block';
        } else {
            stepPhone.style.display = 'block';
            phoneInput.value = '';
        }
    });
}

// Close Auth Modal
if (closeAuth) {
    closeAuth.addEventListener('click', () => {
        authModal.classList.remove('show');
    });
}

// Phone input formatting (simple)
if (phoneInput) {
    phoneInput.addEventListener('input', function (e) {
        let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,3})(\d{0,2})(\d{0,2})/);
        e.target.value = !x[2] ? x[1] : x[1] + ' ' + x[2] + (x[3] ? ' ' + x[3] : '') + (x[4] ? ' ' + x[4] : '');
    });
}

// Telegram Auth Configuration
let expectedTelegramCode = '';
let telegramPollInterval = null;

const tgCodeInput = document.getElementById('telegram-generated-code');
const tgStatusMsg = document.getElementById('telegram-status-msg');

// Copy code on click
if(tgCodeInput) {
    tgCodeInput.addEventListener('click', () => {
        navigator.clipboard.writeText(tgCodeInput.value);
        let oldBg = tgCodeInput.style.background;
        tgCodeInput.style.background = '#10ac84';
        tgCodeInput.style.color = '#fff';
        setTimeout(() => {
            tgCodeInput.style.background = oldBg;
            tgCodeInput.style.color = 'var(--primary)';
        }, 300);
    });
}

// Step 1 -> 2: Generate Code & Start Polling
document.getElementById('btn-send-sms')?.addEventListener('click', () => {
    let rawPhone = phoneInput.value.replace(/\s/g, '');
    if (rawPhone.length < 9) {
        showToast("Iltimos, telefon raqamni to'g'ri kiriting!", "error");
        return;
    }
    tempPhone = rawPhone;
    
    // Generate 5-digit code
    expectedTelegramCode = Math.floor(10000 + Math.random() * 90000).toString();
    if(tgCodeInput) tgCodeInput.value = expectedTelegramCode;
    
    // Update Telegram link with Deep Linking
    const tgBtn = document.getElementById('btn-open-telegram');
    if(tgBtn) {
        tgBtn.href = `https://t.me/BurgerKingg_bot?start=${expectedTelegramCode}`;
    }

    if(tgStatusMsg) {
        tgStatusMsg.style.display = 'block';
        tgStatusMsg.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Telegramdan javob kutilmoqda...';
        tgStatusMsg.style.color = '#71717a';
    }
    
    // Register the code on the server
    fetch(`${API_BASE_URL}/api/register-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: expectedTelegramCode })
    }).catch(e => console.error('Register code error:', e));
    
    // Start polling the server (NOT Telegram directly)
    startServerPolling();

    stepPhone.style.display = 'none';
    stepSms.style.display = 'block';
});

// Server-Side Polling (Telegram bot confirms code -> server stores it -> we check server)
function startServerPolling() {
    if(telegramPollInterval) clearInterval(telegramPollInterval);
    
    telegramPollInterval = setInterval(async () => {
        try {
            let res = await fetch(`${API_BASE_URL}/api/verify-code?code=${expectedTelegramCode}`);
            let data = await res.json();
            
            if (data.verified) {
                // Code confirmed by Telegram bot!
                clearInterval(telegramPollInterval);
                
                if(tgStatusMsg) {
                    tgStatusMsg.innerHTML = '<i class="fa-solid fa-check-circle"></i> Tasdiqlandi!';
                    tgStatusMsg.style.color = '#10ac84';
                }
                
                showToast("Telegram orqali tasdiqlandi! ✅", "success");
                
                setTimeout(() => {
                    stepSms.style.display = 'none';
                    stepName.style.display = 'block';
                }, 1000);
            }
        } catch (err) {
            console.error("Verify polling error:", err);
        }
    }, 2000); // Har 2 soniyada serverdan tekshirish
}

// Back to Phone
document.getElementById('btn-back-to-phone')?.addEventListener('click', () => {
    if(telegramPollInterval) clearInterval(telegramPollInterval);
    stepSms.style.display = 'none';
    stepPhone.style.display = 'block';
});

// Step 3 -> Save Profile
document.getElementById('btn-save-profile')?.addEventListener('click', () => {
    let name = nameInput.value.trim();
    if (name.length < 2) {
        showToast("Iltimos ismingizni kiriting!", "error");
        return;
    }
    
    // Save to LocalStorage
    localStorage.setItem('burgerqiroli_user_name', name);
    localStorage.setItem('burgerqiroli_user_phone', tempPhone);
    
    updateAuthUI();
    authModal.classList.remove('show');
});

// Logout
document.getElementById('btn-logout')?.addEventListener('click', () => {
    localStorage.removeItem('burgerqiroli_user_name');
    localStorage.removeItem('burgerqiroli_user_phone');
    updateAuthUI();
    authModal.classList.remove('show');
});


// Loyalty Elements
const loyaltyCountEl = document.getElementById('loyalty-count');
const loyaltyFillEl = document.getElementById('loyalty-fill');
const loyaltyRewardEl = document.getElementById('loyalty-reward');

const customizeModal = document.getElementById('customize-modal');
const closeCustomize = document.getElementById('close-customize');
const customizeTitle = document.getElementById('customize-title');
const customizePrice = document.getElementById('customize-price');
const confirmAddToCart = document.getElementById('confirm-add-to-cart');
const customizeCheckboxes = document.querySelectorAll('.customize-options input[type="checkbox"]');

// Init count on page load
if(cartCount) cartCount.innerText = cart.length;
updateLoyaltyUI();

// Toggle Cart Modal
if(cartIcon) {
    cartIcon.addEventListener('click', () => {
        cartModal.classList.add('active');
        renderCart();
        updateLoyaltyUI();
    });
}

if(closeCart) closeCart.addEventListener('click', () => cartModal.classList.remove('active'));

// Close modals
window.addEventListener('click', (e) => {
    if (cartModal && e.target === cartModal) cartModal.classList.remove('active');
    if (customizeModal && e.target === customizeModal) customizeModal.classList.remove('active');
});

// Add to Cart
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
let currentItem = null;
let currentBasePrice = 0;
let currentButton = null;
let currentIsBurger = false;

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const name = button.getAttribute('data-name');
        const price = parseInt(button.getAttribute('data-price'));
        const isCustomizable = button.getAttribute('data-customizable') === 'true';
        currentIsBurger = button.getAttribute('data-type') === 'burger';
        currentButton = button;

        if (isCustomizable) {
            currentItem = name;
            currentBasePrice = price;
            customizeTitle.innerText = name;
            customizePrice.innerText = price.toLocaleString();
            customizeCheckboxes.forEach(cb => cb.checked = false);
            customizeModal.classList.add('active');
        } else {
            addItemToCart(name, price, currentIsBurger);
            triggerFlyingAnimation(currentButton);
            showButtonSuccess(currentButton);
        }
    });
});

if(closeCustomize) closeCustomize.addEventListener('click', () => customizeModal.classList.remove('active'));

if(customizeCheckboxes) {
    customizeCheckboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            let total = currentBasePrice;
            customizeCheckboxes.forEach(box => {
                if (box.checked) total += parseInt(box.value);
            });
            customizePrice.innerText = total.toLocaleString();
        });
    });
}

if(confirmAddToCart) {
    confirmAddToCart.addEventListener('click', () => {
        let finalName = currentItem;
        let finalPrice = currentBasePrice;
        let extras = [];
        if (document.getElementById('extra-cheese').checked) { extras.push("Pishloq"); finalPrice += 5000; }
        if (document.getElementById('extra-meat').checked) { extras.push("2x Kotlet"); finalPrice += 12000; }
        if (document.getElementById('no-onion').checked) { extras.push("Piyozsiz"); }
        if (extras.length > 0) finalName += ` (${extras.join(', ')})`;

        addItemToCart(finalName, finalPrice, currentIsBurger);
        customizeModal.classList.remove('active');
        triggerFlyingAnimation(currentButton);
        showButtonSuccess(currentButton);
    });
}

// Core function: Add to cart and save
function addItemToCart(name, price, isBurger) {
    cart.push({ name, price, isBurger });
    localStorage.setItem('burgerqiroli_cart', JSON.stringify(cart));
    updateCartCount();
}

// Checkout: go to checkout.html
if(btnCheckout) {
    btnCheckout.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast("Savatchangiz bo'sh! Iltimos, avval menyudan taom tanlang.", "error");
            return;
        }
        localStorage.setItem('burgerqiroli_cart', JSON.stringify(cart));
        window.location.href = 'checkout.html';
    });
}

// --- Loyalty System ---
function updateLoyaltyUI() {
    if(!loyaltyCountEl) return;
    
    // Count burgers currently in cart + previous loyalty burgers
    let burgersInCart = cart.filter(i => i.isBurger).length;
    let totalBurgers = loyaltyBurgers + burgersInCart;
    
    // Only show up to 5 in UI for the loop
    let displayCount = totalBurgers % 5;
    if(displayCount === 0 && totalBurgers > 0) displayCount = 5; // Show full bar just before reward
    if(totalBurgers === 0) displayCount = 0;

    loyaltyCountEl.innerText = displayCount;
    loyaltyFillEl.style.width = (displayCount / 5) * 100 + '%';

    if (totalBurgers >= 5) {
        loyaltyRewardEl.style.display = 'block';
    } else {
        loyaltyRewardEl.style.display = 'none';
    }
}

// --- Helper Animations ---
function showButtonSuccess(button) {
    const originalText = button.innerHTML;
    const originalBackground = button.style.background;
    button.innerHTML = "<i class='fa-solid fa-check'></i>";
    button.style.background = "#10ac84";
    button.style.color = "#fff";
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = originalBackground;
    }, 1000);
}

function triggerFlyingAnimation(button) {
    if(!cartIcon) return;
    const card = button.closest('.menu-card');
    const img = card.querySelector('img');
    const flyingImg = img.cloneNode();
    flyingImg.classList.add('flying-img');
    const imgRect = img.getBoundingClientRect();
    flyingImg.style.left = imgRect.left + 'px';
    flyingImg.style.top = imgRect.top + 'px';
    flyingImg.style.width = imgRect.width + 'px';
    flyingImg.style.height = imgRect.height + 'px';
    document.body.appendChild(flyingImg);
    const cartRect = cartIcon.getBoundingClientRect();
    flyingImg.offsetHeight;
    flyingImg.style.left = (cartRect.left + 10) + 'px';
    flyingImg.style.top = (cartRect.top + 10) + 'px';
    flyingImg.style.width = '30px';
    flyingImg.style.height = '30px';
    flyingImg.style.opacity = '0.4';
    setTimeout(() => flyingImg.remove(), 800);
}

function updateCartCount() {
    if(!cartCount) return;
    cartCount.innerText = cart.length;
    cartCount.style.transform = "scale(1.8)";
    setTimeout(() => { cartCount.style.transform = "scale(1)"; }, 200);
}

function renderCart() {
    if(!cartItemsList) return;
    cartItemsList.innerHTML = '';
    let total = 0;
    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li class="cart-item" style="color: #888;">Savatcha hozircha bo\'sh...</li>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            const li = document.createElement('li');
            li.classList.add('cart-item');
            li.innerHTML = `
                <span style="font-weight: 600; max-width: 65%;">${item.name}</span>
                <span style="white-space: nowrap;">${item.price.toLocaleString()} <i class="fa-solid fa-trash" style="color:#ff5252; cursor:pointer; margin-left:12px; transition: 0.2s;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'" onclick="removeItem(${index})"></i></span>
            `;
            cartItemsList.appendChild(li);
        });
    }
    totalPriceElement.innerText = total.toLocaleString();
}

window.removeItem = function(index) {
    cart.splice(index, 1);
    localStorage.setItem('burgerqiroli_cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    updateLoyaltyUI();
};

// ==========================================
// BURGER CONSTRUCTOR LOGIC
// ==========================================
const constState = {
    beef: 0,
    cheese: 0,
    tomato: 0,
    lettuce: 0,
    basePrice: 10000
};

const constPrices = {
    beef: 15000,
    cheese: 4000,
    tomato: 2000,
    lettuce: 2000
};

const constColors = {
    beef: '#795548',
    cheese: '#FFEB3B',
    tomato: '#F44336',
    lettuce: '#4CAF50'
};

const constHeights = {
    beef: '20px',
    cheese: '8px',
    tomato: '12px',
    lettuce: '10px'
};

window.addConstLayer = function(type) {
    if(constState[type] >= 3) {
        showToast("Bitta masalliqdan maksimum 3 ta qo'shish mumkin!", "error");
        return;
    }
    constState[type]++;
    updateConstUI();
};

window.removeConstLayer = function(type) {
    if(constState[type] > 0) {
        constState[type]--;
        updateConstUI();
    }
};

function updateConstUI() {
    let total = constState.basePrice;
    const layersDiv = document.getElementById('const-layers');
    if(!layersDiv) return;
    
    layersDiv.innerHTML = ''; // Clear layers

    // Update quantities and build visual layers
    Object.keys(constPrices).forEach(type => {
        document.getElementById(`qty-${type}`).innerText = constState[type];
        total += constState[type] * constPrices[type];
        
        // Add visual layers (from top to bottom)
        for(let i=0; i<constState[type]; i++) {
            const layer = document.createElement('div');
            layer.style.width = '130px';
            layer.style.height = constHeights[type];
            layer.style.backgroundColor = constColors[type];
            layer.style.borderRadius = '5px';
            layer.style.marginBottom = '2px';
            layer.style.boxShadow = 'inset -2px -2px 5px rgba(0,0,0,0.2)';
            layer.style.position = 'relative';
            
            // Add some texture based on type
            if(type === 'beef') {
                layer.style.borderRadius = '10px';
            } else if(type === 'cheese') {
                layer.style.width = '145px'; // Cheese melts over
                layer.style.transform = `rotate(${Math.random() > 0.5 ? 2 : -2}deg)`;
            } else if(type === 'lettuce') {
                layer.style.border = '1px dashed #388E3C';
                layer.style.width = '135px';
            } else if(type === 'tomato') {
                layer.style.borderRadius = '20px';
            }

            layersDiv.appendChild(layer);
        }
    });

    document.getElementById('const-total-price').innerText = total.toLocaleString() + ' UZS';
}

window.addConstToCart = function() {
    let total = constState.basePrice;
    let description = "O'zing yasa: ";
    let items = [];
    
    Object.keys(constPrices).forEach(type => {
        total += constState[type] * constPrices[type];
        if(constState[type] > 0) {
            let nameUz = type === 'beef' ? "Go'sht" : (type === 'cheese' ? "Pishloq" : (type === 'tomato' ? "Pomidor" : "Salat bargi"));
            items.push(`${constState[type]}x ${nameUz}`);
        }
    });
    
    if(items.length === 0) items.push("Faqat non");
    description += items.join(", ");

    const customBurger = {
        name: "Maxsus Konstruktor Burger",
        price: total,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        isBurger: true,
        type: 'burger',
        customText: description
    };

    cart.push(customBurger);
    localStorage.setItem('burgerqiroli_cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    updateLoyaltyUI();
    
    // Reset const
    Object.keys(constState).forEach(k => { if(k !== 'basePrice') constState[k] = 0; });
    updateConstUI();
    
    // Show modal correctly
    cartModal.classList.add('active');
};

// Init empty burger UI
setTimeout(updateConstUI, 500);

// ==========================================
// VOICE ORDERING LOGIC (AI)
// ==========================================
window.startVoiceOrder = function() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        showToast("Kechirasiz, sizning brauzeringiz ovozli buyurtmani qo'llab-quvvatlamaydi (Google Chrome tavsiya etiladi).", "error");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'uz-UZ';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    const micBtn = document.getElementById('ai-voice-btn');
    if(micBtn) micBtn.classList.add('listening');

    recognition.start();

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript.toLowerCase();
        console.log("Ovoz:", transcript);
        processVoiceCommand(transcript);
        if(micBtn) micBtn.classList.remove('listening');
    };

    recognition.onerror = function(event) {
        console.error("Voice error:", event.error);
        if(micBtn) micBtn.classList.remove('listening');
        showToast("Ovozni eshitishda xatolik yuz berdi. Iltimos mikrofon ruxsatlarini tekshiring.", "error");
    };
    
    recognition.onend = function() {
        if(micBtn) micBtn.classList.remove('listening');
    };
};

function processVoiceCommand(text) {
    let addedItems = [];
    
    // Simple Keyword matching
    if (text.includes("qirol") || text.includes("korol")) {
        addSpecificItemToCart("Qirol Burger");
        addedItems.push("Qirol Burger");
    }
    if (text.includes("cheese") || text.includes("chiz") || text.includes("pishloqli")) {
        addSpecificItemToCart("Cheese Burger");
        addedItems.push("Cheese Burger");
    }
    if (text.includes("tovuq")) {
        addSpecificItemToCart("Achchiq Tovuqli Burger");
        addedItems.push("Achchiq Tovuqli Burger");
    }
    if (text.includes("megabayt") || text.includes("mega")) {
        addSpecificItemToCart("Megabayt Burger");
        addedItems.push("Megabayt Burger");
    }
    if (text.includes("fri") || text.includes("kartoshka")) {
        addSpecificItemToCart("Kartoshka Fri");
        addedItems.push("Kartoshka Fri");
    }
    if (text.includes("cola") || text.includes("kola")) {
        addSpecificItemToCart("Muzdek Cola");
        addedItems.push("Muzdek Cola");
    }
    
    if (addedItems.length > 0) {
        showToast("Ovozli buyurtma tushunildi! 🎤\nSavatga qo'shildi: " + addedItems.join(", "), "success");
        cartModal.classList.add('active');
        renderCart();
    } else {
        showToast(`Kechirasiz, "${text}" degan buyurtmani tushunmadim.`, "error");
    }
}

function addSpecificItemToCart(itemName) {
    const buttons = document.querySelectorAll('.add-to-cart-btn');
    for (let btn of buttons) {
        if (btn.getAttribute('data-name') === itemName) {
            btn.click();
            return;
        }
    }
}

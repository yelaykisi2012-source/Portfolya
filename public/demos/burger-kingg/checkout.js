// Cart and loyaltyBurgers are already globally declared by script.js
const summaryItems = document.getElementById('summary-items');
const subtotalEl = document.getElementById('subtotal');
const deliveryFeeEl = document.getElementById('delivery-fee');
const deliveryFeeLine = document.getElementById('delivery-fee-line');
const grandTotalEl = document.getElementById('grand-total');
const addressGroup = document.getElementById('address-group');
const branchGroup = document.getElementById('branch-group');
const submitBtn = document.getElementById('submit-order');
const successModal = document.getElementById('success-modal');

// AUTOFILL USER DATA (If logged in)
const inputFullname = document.getElementById('fullname');
const inputPhone = document.getElementById('phone');

const savedUserName = localStorage.getItem('burgerqiroli_user_name');
const savedUserPhone = localStorage.getItem('burgerqiroli_user_phone');

if (savedUserName && savedUserPhone) {
    if (inputFullname) {
        inputFullname.value = savedUserName;
        inputFullname.readOnly = true;
        inputFullname.style.background = 'var(--glass-border)';
        inputFullname.style.cursor = 'not-allowed';
    }
    if (inputPhone) {
        inputPhone.value = '+998 ' + savedUserPhone;
        inputPhone.readOnly = true;
        inputPhone.style.background = 'var(--glass-border)';
        inputPhone.style.cursor = 'not-allowed';
    }
}

// Promo elements
const promoInput = document.getElementById('promo-code');
const promoApplyBtn = document.getElementById('apply-promo');
const promoMessage = document.getElementById('promo-message');
const promoDiscountLine = document.getElementById('promo-discount-line');
const promoDiscountEl = document.getElementById('promo-discount');

let deliveryFee = 10000;
let discountAmount = 0;
let appliedPromo = '';

const PROMO_CODES = {
    'BURGER10':  { percent: 10,  label: '10% chegirma!' },
    'BURGER20':  { percent: 20,  label: '20% chegirma!' },
    'YETKAZISH': { percent: 0,   freeDelivery: true, label: 'Bepul yetkazish!' },
    'MAZALI':    { percent: 15,  label: '15% chegirma!' },
    'DEMO':      { percent: 50,  label: '50% mega chegirma! 🔥' },
};

function renderSummary() {
    summaryItems.innerHTML = '';
    
    if (cart.length === 0) {
        summaryItems.innerHTML = `
            <div class="empty-cart-notice">
                <i class="fa-solid fa-cart-shopping"></i>
                <p>Savatchangiz bo'sh</p>
                <a href="index.html" class="btn-primary" style="text-decoration:none; font-size: 14px; padding: 10px 25px;">Menyuga qaytish</a>
            </div>
        `;
        subtotalEl.innerText = '0 UZS';
        grandTotalEl.innerText = '0 UZS';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.5';
        submitBtn.style.cursor = 'not-allowed';
        return;
    }

    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price;
        const li = document.createElement('li');
        li.classList.add('summary-item');
        li.innerHTML = `
            <span class="item-name">${item.name}</span>
            <span class="item-price">${item.price.toLocaleString()} UZS</span>
        `;
        summaryItems.appendChild(li);
    });

    subtotalEl.innerText = subtotal.toLocaleString() + ' UZS';
    updateGrandTotal(subtotal);
}

function updateGrandTotal(subtotal) {
    if (subtotal === undefined) {
        subtotal = 0;
        cart.forEach(item => subtotal += item.price);
    }
    const total = subtotal - discountAmount + deliveryFee;
    grandTotalEl.innerText = Math.max(0, total).toLocaleString() + ' UZS';
}

// Promo logic
if(promoApplyBtn) {
    promoApplyBtn.addEventListener('click', () => {
        const code = promoInput.value.trim().toUpperCase();
        if (!code) return showPromoMessage('Iltimos, promokod kiriting!', 'error');
        if (appliedPromo) return showPromoMessage('Siz allaqachon promokod qo\'llagansiz!', 'error');

        const promo = PROMO_CODES[code];
        if (!promo) {
            showPromoMessage('Noto\'g\'ri promokod. Qaytadan tekshiring!', 'error');
            promoInput.style.borderColor = '#ff5252';
            setTimeout(() => { promoInput.style.borderColor = ''; }, 2000);
            return;
        }

        appliedPromo = code;
        let subtotal = 0;
        cart.forEach(item => subtotal += item.price);

        if (promo.percent > 0) discountAmount = Math.round(subtotal * promo.percent / 100);
        if (promo.freeDelivery) {
            deliveryFee = 0;
            deliveryFeeEl.innerText = '0 UZS (Bepul!)';
        }

        if (discountAmount > 0) {
            promoDiscountLine.style.display = 'flex';
            promoDiscountEl.innerText = '-' + discountAmount.toLocaleString() + ' UZS';
        }

        showPromoMessage('✅ ' + promo.label, 'success');
        promoInput.disabled = true;
        promoInput.style.borderColor = '#4CAF50';
        promoApplyBtn.innerText = 'Qo\'llandi';
        promoApplyBtn.disabled = true;
        promoApplyBtn.style.backgroundColor = '#4CAF50';
        updateGrandTotal(subtotal);
    });
}

function showPromoMessage(text, type) {
    promoMessage.innerText = text;
    promoMessage.className = 'promo-message ' + type;
}

// Delivery Options
const deliveryRadios = document.querySelectorAll('input[name="delivery"]');
deliveryRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        document.querySelectorAll('.delivery-option').forEach(opt => opt.classList.remove('active'));
        radio.closest('.delivery-option').classList.add('active');

        if (radio.value === 'delivery') {
            if (addressGroup) addressGroup.style.display = 'block';
            if (branchGroup) branchGroup.style.display = 'none';
            const promo = PROMO_CODES[appliedPromo];
            if (promo && promo.freeDelivery) {
                deliveryFee = 0;
                deliveryFeeEl.innerText = '0 UZS (Bepul!)';
            } else {
                deliveryFee = 10000;
                deliveryFeeEl.innerText = '10,000 UZS';
            }
            deliveryFeeLine.style.display = 'flex';
        } else {
            if (addressGroup) addressGroup.style.display = 'none';
            if (branchGroup) branchGroup.style.display = 'block';
            deliveryFee = 0;
            deliveryFeeEl.innerText = '0 UZS';
            deliveryFeeLine.style.display = 'none';
        }
        updateGrandTotal();
    });
});

const paymentRadios = document.querySelectorAll('input[name="payment"]');
paymentRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('active'));
        radio.closest('.payment-option').classList.add('active');
    });
});

// Geolocation Logic
const getLocationBtn = document.getElementById('get-location-btn');
const locationStatus = document.getElementById('location-status');
const manualAddressWrapper = document.getElementById('manual-address-wrapper');
let userLocation = null;

if (getLocationBtn) {
    getLocationBtn.addEventListener('click', () => {
        if (!navigator.geolocation) {
            locationStatus.innerText = "Brauzeringiz joylashuvni qo'llab-quvvatlamaydi. Qo'lda kiriting.";
            manualAddressWrapper.style.display = 'block';
            return;
        }

        getLocationBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Aniqlanmoqda...';
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                userLocation = { lat: position.coords.latitude, lng: position.coords.longitude };
                
                // Calculate distance to main branch (Chilonzor)
                const distanceKm = getDistanceFromLatLonInKm(userLocation.lat, userLocation.lng, 41.2753, 69.2131);
                const dynamicFee = Math.round(distanceKm * 2000); // 2000 UZS per km
                
                // Apply minimum fee 5000 UZS
                const finalFee = Math.max(5000, dynamicFee);
                
                // Update global fee if delivery is selected
                const deliveryRadio = document.querySelector('input[name="delivery"]:checked');
                if(deliveryRadio && deliveryRadio.value === 'delivery') {
                    const promo = typeof PROMO_CODES !== 'undefined' && PROMO_CODES[appliedPromo];
                    if (promo && promo.freeDelivery) {
                        deliveryFee = 0;
                        deliveryFeeEl.innerText = '0 UZS (Bepul!)';
                    } else {
                        deliveryFee = finalFee;
                        deliveryFeeEl.innerText = finalFee.toLocaleString() + ' UZS (' + distanceKm.toFixed(1) + ' km)';
                    }
                    updateGrandTotal();
                }

                getLocationBtn.innerHTML = '<i class="fa-solid fa-check"></i> Joylashuv aniqlandi (' + distanceKm.toFixed(1) + ' km)';
                getLocationBtn.style.background = '#10ac84';
                getLocationBtn.style.color = '#fff';
                getLocationBtn.style.borderColor = '#10ac84';
                locationStatus.innerText = `Masofa: ${distanceKm.toFixed(1)} km, Yetkazish: ${finalFee.toLocaleString()} UZS`;
                locationStatus.style.color = '#10ac84';
                manualAddressWrapper.style.display = 'none';
            },
            (error) => {
                getLocationBtn.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> Qaytadan urinish';
                locationStatus.innerText = "Joylashuvni aniqlab bo'lmadi. Iltimos ruxsat bering yoki qo'lda kiriting.";
                locationStatus.style.color = '#ff5252';
                manualAddressWrapper.style.display = 'block';
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    });
}

// Nearest Branch Logic
const branches = [
    { id: 'Chilonzor', lat: 41.2753, lng: 69.2131 },
    { id: 'Yunusobod', lat: 41.3653, lng: 69.2866 },
    { id: 'Gorkiy', lat: 41.3262, lng: 69.3304 }
];

function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    const R = 6371; 
    const dLat = (lat2 - lat1) * (Math.PI/180);
    const dLon = (lon2 - lon1) * (Math.PI/180); 
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * (Math.PI/180)) * Math.cos(lat2 * (Math.PI/180)) * 
              Math.sin(dLon/2) * Math.sin(dLon/2); 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    return R * c;
}

const findNearestBtn = document.getElementById('find-nearest-btn');
if (findNearestBtn) {
    findNearestBtn.addEventListener('click', () => {
        if (!navigator.geolocation) {
            alert("Brauzeringiz joylashuvni qo'llab-quvvatlamaydi.");
            return;
        }
        findNearestBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Qidirilmoqda...';
        navigator.geolocation.getCurrentPosition((pos) => {
            const userLat = pos.coords.latitude;
            const userLng = pos.coords.longitude;

            let nearestBranch = null;
            let minDistance = Infinity;

            branches.forEach(branch => {
                const dist = getDistanceFromLatLonInKm(userLat, userLng, branch.lat, branch.lng);
                const input = document.querySelector(`input[name="branch"][value="${branch.id}"]`);
                if (input) {
                    const distanceText = input.closest('.branch-card-label').querySelector('.distance-text');
                    distanceText.innerText = `Masofa: ${dist.toFixed(1)} km`;
                }
                
                if (dist < minDistance) {
                    minDistance = dist;
                    nearestBranch = branch;
                }
            });

            if (nearestBranch) {
                const nearestInput = document.querySelector(`input[name="branch"][value="${nearestBranch.id}"]`);
                if (nearestInput) nearestInput.checked = true;
            }

            findNearestBtn.innerHTML = '<i class="fa-solid fa-check"></i> Eng yaqin filial tanlandi';
            findNearestBtn.style.background = '#10ac84';
            findNearestBtn.style.color = '#fff';
            findNearestBtn.style.borderColor = '#10ac84';
        }, (err) => {
            alert("Lokatsiyaga ruxsat berilmadi yoki xato yuz berdi.");
            findNearestBtn.innerHTML = '<i class="fa-solid fa-location-arrow"></i> Qaytadan urinish';
        }, { enableHighAccuracy: true });
    });
}

// Submit Order & Live Tracking
if(submitBtn) {
    submitBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast("Savatchangiz bo'sh. Iltimos, avval menyudan taom tanlang!", "error");
            setTimeout(() => window.location.href = 'index.html', 1500);
            return;
        }

        const fullname = document.getElementById('fullname').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const deliveryType = document.querySelector('input[name="delivery"]:checked').value;

        const paymentType = document.querySelector('input[name="payment"]:checked').value;

        // Validation
        if (!fullname) return highlightField('fullname');
        if (!phone) return highlightField('phone');

        if (deliveryType === 'delivery') {
            if (!userLocation) {
                const address = document.getElementById('address').value.trim();
                const district = document.getElementById('district').value;
                if (!address) {
                    if (manualAddressWrapper) manualAddressWrapper.style.display = 'block';
                    return highlightField('address');
                }
                if (!district) {
                    if (manualAddressWrapper) manualAddressWrapper.style.display = 'block';
                    return highlightField('district');
                }
            }
        }

        if (paymentType === 'card') {
            const paymentModal = document.getElementById('payment-modal');
            document.getElementById('payment-total-display').innerText = grandTotalEl.innerText;
            if (paymentModal) paymentModal.style.display = 'flex';
            
            // Set up one-time confirm for payment
            const payBtnConfirm = document.getElementById('btn-pay-confirm');
            payBtnConfirm.onclick = () => {
                const fakeCard = document.getElementById('fake-card').value;
                if(fakeCard.length < 16) {
                    return highlightField('fake-card');
                }
                payBtnConfirm.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> To\'lov amalga oshirilmoqda...';
                
                setTimeout(() => {
                    payBtnConfirm.innerHTML = '<i class="fa-solid fa-check"></i> Muvaffaqiyatli';
                    payBtnConfirm.style.background = '#10ac84';
                    
                    setTimeout(() => {
                        paymentModal.style.display = 'none';
                        finishCheckout(deliveryType);
                    }, 1000);
                }, 2000); // 2 second fake processing
            };
        } else {
            finishCheckout(deliveryType);
        }
    });
}

const closePayment = document.getElementById('close-payment');
if (closePayment) {
    closePayment.addEventListener('click', () => {
        document.getElementById('payment-modal').style.display = 'none';
    });
}

// Payment Tabs logic
const payTabs = document.querySelectorAll('.pay-tab');
payTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        payTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});

function finishCheckout(deliveryType) {
    // Update Loyalty System
    let burgersInOrder = cart.filter(item => item.isBurger).length;
    if (burgersInOrder > 0) {
        loyaltyBurgers += burgersInOrder;
        localStorage.setItem('burgerqiroli_loyalty', loyaltyBurgers.toString());
    }

    // Prepare Order Data for Backend
    const orderData = {
        user: {
            name: document.getElementById('fullname').value,
            phone: document.getElementById('phone').value
        },
        deliveryType: deliveryType,
        address: document.getElementById('address')?.value,
        district: document.getElementById('district')?.value,
        branch: document.getElementById('branch')?.value,
        comment: document.getElementById('comment')?.value,
        cart: cart,
        total: parseInt(grandTotalEl.innerText.replace(/\D/g, '')),
        // If ordered via Telegram WebApp, capture the chatId
        chatId: window.Telegram?.WebApp?.initDataUnsafe?.user?.id || null
    };

    // Send to Backend
    fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
    }).then(res => res.json())
      .then(data => console.log('Order sent to Telegram:', data))
      .catch(err => console.error('Error sending order:', err));

    // Show success modal
    successModal.classList.add('active');
    
    // Clear cart
    localStorage.removeItem('burgerqiroli_cart');

    // Start Live Tracking Simulation
    startLiveTracking(deliveryType);
}

function startLiveTracking(deliveryType) {
    const statusText = document.getElementById('tracking-status-text');
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const step3 = document.getElementById('step-3');
    const line1 = document.getElementById('line-1');
    const line2 = document.getElementById('line-2');

    // Reset
    step2.classList.remove('active');
    step3.classList.remove('active');
    line1.classList.remove('active');
    line2.classList.remove('active');
    
    // Step 1: Received (Immediate)
    statusText.innerText = "Oshpazlarimiz buyurtmangizni olovda tayyorlashni boshlashdi!";
    step1.classList.add('active');

    // Step 2: Cooking (After 4s)
    setTimeout(() => {
        line1.classList.add('active');
        step2.classList.add('active');
        statusText.innerText = "Burgeringiz pishirilmoqda va qadoqlanmoqda... 🔥";
    }, 4000);

    // Step 3: Delivering / Ready (After 8s)
    setTimeout(() => {
        line2.classList.add('active');
        step3.classList.add('active');
        
        if (deliveryType === 'delivery') {
            statusText.innerText = "Buyurtmangiz yo'lga chiqdi! Kuryer tez orada yetib boradi 🛵";
        } else {
            step3.querySelector('p').innerText = "Olib ketishga tayyor";
            step3.querySelector('i').className = "fa-solid fa-bag-shopping";
            statusText.innerText = "Buyurtmangiz tayyor! Kelib olib ketishingiz mumkin 🛍️";
        }
    }, 8000);
}

function highlightField(id) {
    const field = document.getElementById(id);
    field.style.borderColor = '#ff5252';
    field.style.boxShadow = '0 0 0 4px rgba(255,82,82,0.15)';
    field.focus();
    setTimeout(() => {
        field.style.borderColor = '';
        field.style.boxShadow = '';
    }, 2000);
}

// Init
renderSummary();

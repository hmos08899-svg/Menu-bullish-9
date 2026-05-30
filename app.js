let cart = [];
let currentCategoryId = null;
let menuItems = []; 
let categories = [];

const BASE_DB_URL = "https://homs-project-menu-tagroba-default-rtdb.firebaseio.com/";

const categoriesContainer = document.getElementById('categories-container');
const itemsContainer = document.getElementById('items-container');
const currentCategoryTitle = document.getElementById('current-category-title');
const cartTrigger = document.getElementById('cart-trigger');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const closeCart = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items-container');
const totalPriceElement = document.getElementById('total-price');
const cartCountElement = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');

function fetchAllDataFromServer() {
    itemsContainer.innerHTML = `<p class="empty-msg"><i class="fas fa-spinner fa-spin"></i> جاري تحميل منيو حمص لايف...</p>`;
    
    fetch(`${BASE_DB_URL}/categories.json`)
    .then(res => res.json())
    .then(catsData => {
        categories = [];
        if (catsData) {
            Object.keys(catsData).forEach(key => { categories.push(catsData[key]); });
        } else {
            categories = [{ id: 1, name: "وجبات رئيسية", icon: "🍔" }];
        }
        if (currentCategoryId === null && categories.length > 0) {
            currentCategoryId = categories[0].id;
            currentCategoryTitle.textContent = categories[0].name;
        }
        return fetch(`${BASE_DB_URL}/menuItems.json`);
    })
    .then(res => res.json())
    .then(itemsData => {
        menuItems = [];
        if (itemsData) {
            Object.keys(itemsData).forEach(key => { menuItems.push(itemsData[key]); });
        }
        renderCategories();
        renderMenuItems(currentCategoryId);
    })
    .catch(err => {
        console.error(err);
        itemsContainer.innerHTML = `<p class="empty-msg">خطأ في جلب البيانات من السيرفر.</p>`;
    });
}

function renderCategories() {
    categoriesContainer.innerHTML = '';
    categories.forEach(cat => {
        const activeClass = cat.id === currentCategoryId ? 'active' : '';
        const card = document.createElement('div');
        card.className = `category-card ${activeClass}`;
        card.innerHTML = `<span class="category-icon">${cat.icon}</span><span class="category-name">${cat.name}</span>`;
        card.addEventListener('click', () => {
            document.querySelector('.category-card.active')?.classList.remove('active');
            card.classList.add('active');
            currentCategoryId = cat.id;
            currentCategoryTitle.textContent = cat.name;
            renderMenuItems(cat.id);
        });
        categoriesContainer.appendChild(card);
    });
}

function renderMenuItems(categoryId) {
    itemsContainer.innerHTML = '';
    const filteredItems = menuItems.filter(item => item.categoryId === categoryId && item.available);
    
    if (filteredItems.length === 0) {
        itemsContainer.innerHTML = `<p class="empty-msg">لا توجد أصناف متاحة هنا حالياً.</p>`;
        return;
    }

    filteredItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-img-box"><img src="${item.image}" loading="lazy"></div>
            <div class="item-info">
                <h3 class="item-name">${item.name}</h3>
                <p class="item-desc">${item.description}</p>
                <div class="item-bottom">
                    <span class="item-price">${item.price.toFixed(2)} ج.م</span>
                    <button class="add-btn" data-id="${item.id}"><i class="fas fa-plus"></i></button>
                </div>
            </div>
        `;
        card.querySelector('.add-btn').addEventListener('click', () => addToCart(item.id));
        itemsContainer.appendChild(card);
    });
}

function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const cartItem = cart.find(i => i.id === itemId);
    if (cartItem) { cartItem.quantity += 1; } else { cart.push({ ...item, quantity: 1 }); }
    updateCart();
}

function updateCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0, count = 0;
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-msg">السلة فارغة حالياً..</p>`;
    } else {
        cart.forEach(item => {
            total += item.price * item.quantity;
            count += item.quantity;
            const cartItemRow = document.createElement('div');
            cartItemRow.className = 'cart-item';
            cartItemRow.innerHTML = `
                <div class="cart-item-details"><h4>${item.name}</h4><span>${(item.price * item.quantity).toFixed(2)} ج.م</span></div>
                <div class="cart-control">
                    <button class="minus-btn"><i class="fas fa-minus"></i></button>
                    <span>${item.quantity}</span>
                    <button class="plus-btn"><i class="fas fa-plus"></i></button>
                </div>
            `;
            cartItemRow.querySelector('.plus-btn').addEventListener('click', () => { item.quantity += 1; updateCart(); });
            cartItemRow.querySelector('.minus-btn').addEventListener('click', () => {
                item.quantity -= 1;
                if (item.quantity <= 0) cart = cart.filter(i => i.id !== item.id);
                updateCart();
            });
            cartItemsContainer.appendChild(cartItemRow);
        });
    }
    totalPriceElement.textContent = total.toFixed(2);
    cartCountElement.textContent = count;
}

// 🚀 سحر تأكيد الطلب: الحفظ في السيرفر + الإرسال للواتساب
function sendOrderToWhatsApp() {
    if (cart.length === 0) { alert('سلتك فارغة يا غالي، اختر أكلتك أولاً!'); return; }
    
    const custName = document.getElementById('cust-name').value.trim();
    const custPhone = document.getElementById('cust-phone').value.trim();
    
    if(!custName || !custPhone) {
        alert('من فضلك اكتب اسمك ورقم موبايلك عشان الكابتن يوصلك بسرعة! 🏃‍♂️');
        return;
    }

    checkoutBtn.textContent = "جاري تأكيد وتسجيل طلبك... ⏳";
    checkoutBtn.disabled = true;

    // تجهيز تفاصيل الأكل للسيرفر
    const orderDetails = cart.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
    }));

    const orderData = {
        orderId: Date.now(),
        customerName: custName,
        customerPhone: custPhone,
        items: orderDetails,
        totalPrice: parseFloat(totalPriceElement.textContent),
        date: new Date().toLocaleString('ar-EG')
    };

    // 1. حفظ الطلب في قاعدة البيانات السحابية للأدمن
    fetch(`${BASE_DB_URL}/orders.json`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
    })
    .then(() => {
        // 2. صياغة رسالة الواتساب الاحترافية المنسقة للرد الفوري
        let phoneNumber = "201022441675"; // 👈 حط هنا رقم واتساب المطعم الحقيقي اللي هيستلم الطلبات
        let whatsappMessage = `*🔥 طلب جديد من منيو حمص الإلكتروني 🔥*\n\n`;
        whatsappMessage += `👤 *الاسم:* ${custName}\n`;
        whatsappMessage += `📱 *الموبايل:* ${custPhone}\n`;
        whatsappMessage += `--------------------------------\n`;
        whatsappMessage += `📦 *تفاصيل الأكل المطلوبة:*\n`;
        
        cart.forEach((item, i) => {
            whatsappMessage += `${i + 1}. *${item.name}* (العدد: ${item.quantity}) -> _${(item.price * item.quantity).toFixed(2)} ج.م_\n`;
        });
        
        whatsappMessage += `--------------------------------\n`;
        whatsappMessage += `💰 *الإجمالي الكلي للحساب:* ${totalPriceElement.textContent} ج.م\n\n`;
        whatsappMessage += `⏰ *وقت الطلب:* ${orderData.date}\n`;
        whatsappMessage += `_تم تأكيد الطلب سحابياً بنجاح، مستنيين ردك يا كابتن!_ ✅`;

        // 3. فتح الواتساب فوراً بالرسالة
        window.open(`https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(whatsappMessage)}`, '_blank');
        
        // تفريغ السلة بعد نجاح العملية
        cart = [];
        updateCart();
        document.getElementById('cust-name').value = "";
        document.getElementById('cust-phone').value = "";
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('show');
    })
    .catch(err => {
        console.error(err);
        alert('حدث خطأ أثناء إرسال الطلب، تأكد من الإنترنت.');
    })
    .finally(() => {
        checkoutBtn.textContent = "تأكيد الطلب وإرسال للواتساب";
        checkoutBtn.disabled = false;
    });
}

function setupEventListeners() {
    cartTrigger.addEventListener('click', () => { cartDrawer.classList.add('open'); cartOverlay.classList.add('show'); });
    [closeCart, cartOverlay].forEach(elem => elem.addEventListener('click', () => { cartDrawer.classList.remove('open'); cartOverlay.classList.remove('show'); }));
    checkoutBtn.addEventListener('click', sendOrderToWhatsApp);
}

document.addEventListener('DOMContentLoaded', () => {
    fetchAllDataFromServer();
    setupEventListeners();
});

<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>لوحة التحكم الكاملة - منيو حمص</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap');
        :root { --bg-color: #0f172a; --panel-bg: #1e293b; --accent-color: #ff4757; --text-color: #f8fafc; --text-muted: #94a3b8; --success-color: #2ed573; }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Cairo', sans-serif; }
        body { background-color: var(--bg-color); color: var(--text-color); padding: 20px; min-height: 100vh; }
        .admin-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; padding-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); }
        .back-btn { color: var(--text-muted); text-decoration: none; font-size: 14px; }
        .box-panel { background: var(--panel-bg); padding: 20px; border-radius: 15px; border: 1px solid rgba(255,255,255,0.05); margin-bottom: 20px; }
        .tabs-nav { display: flex; gap: 6px; margin-bottom: 20px; overflow-x: auto; padding-bottom: 5px; }
        .tab-btn { flex: 1; padding: 12px 6px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; color: var(--text-color); cursor: pointer; text-align: center; font-size: 12px; font-weight: bold; white-space: nowrap; }
        .tab-btn.active { background: var(--accent-color); border-color: var(--accent-color); }
        .form-group { margin-bottom: 15px; }
        .form-group label { display: block; margin-bottom: 6px; font-size: 13px; color: #ffa502; }
        .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 11px; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; color: white; font-size: 14px; }
        .file-upload-btn { display: flex; flex-direction: column; align-items: center; justify-content: center; border: 2px dashed rgba(255,255,255,0.2); padding: 20px; border-radius: 10px; cursor: pointer; }
        .preview-img-container { margin-top: 12px; text-align: center; display: none; }
        .preview-img-container img { max-width: 100%; height: 120px; border-radius: 10px; object-fit: cover; }
        .submit-btn { width: 100%; background: var(--success-color); color: white; border: none; padding: 12px; border-radius: 10px; font-weight: 700; cursor: pointer; }
        
        .manage-item-card { display: flex; align-items: center; justify-content: space-between; background: rgba(0,0,0,0.2); padding: 12px; border-radius: 12px; margin-bottom: 10px; }
        .manage-item-card img { width: 50px; height: 50px; border-radius: 8px; object-fit: cover; }
        .manage-details { flex-grow: 1; margin-right: 12px; text-align: right; }
        .manage-details h4 { font-size: 14px; color: white; }
        .manage-details span { color: #ffa502; font-size: 12px; }
        .action-btns { display: flex; gap: 6px; }
        .action-btn { border: none; width: 34px; height: 34px; border-radius: 8px; color: white; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .btn-edit { background: #ffa502; } .btn-delete { background: var(--accent-color); } .btn-toggle { background: #475569; } .btn-toggle.active { background: var(--success-color); }
        .hidden { display: none !important; }
        .panel-title { font-size: 16px; margin-bottom: 15px; border-right: 3px solid var(--accent-color); padding-right: 8px; color: white; }

        .order-card { background: rgba(0,0,0,0.25); border: 1px solid rgba(255,255,255,0.08); padding: 15px; border-radius: 12px; margin-bottom: 15px; border-right: 4px solid #ffa502; }
        .order-header { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 13px; color: var(--text-muted); }
        .order-cust-info h3 { font-size: 15px; color: white; margin-bottom: 4px; }
        .order-cust-info p { font-size: 13px; color: #2ed573; font-weight: bold; }
        .order-items-list { background: rgba(255,255,255,0.03); padding: 10px; border-radius: 8px; margin: 10px 0; font-size: 13px; }
        .order-item-row { display: flex; justify-content: space-between; padding: 4px 0; border-bottom: 1px dashed rgba(255,255,255,0.05); }
        .order-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.05); }
        .order-total { font-weight: bold; color: #ff4757; }
        .btn-clear-orders { background: #ff4757; color: white; border: none; padding: 8px 15px; border-radius: 8px; cursor: pointer; font-size: 12px; margin-bottom: 15px; }
    </style>
</head>
<body>

    <header class="admin-header">
        <h1>Homs <span>Control Pro</span></h1>
        <a href="index.html" class="back-btn"><i class="fas fa-arrow-left"></i> المنيو الرئيسي</a>
    </header>

    <div class="box-panel" id="auth-box">
        <h3 style="margin-bottom: 15px; text-align: center;">دخول المشرف الرئيسي</h3>
        <div class="form-group">
            <input type="password" id="admin-pass" placeholder="••••••" style="text-align: center; letter-spacing: 5px;">
        </div>
        <button class="submit-btn" style="background: var(--accent-color);" id="login-btn">دخول للنظام</button>
    </div>

    <div id="master-panel" class="hidden">
        <div class="tabs-nav">
            <button class="tab-btn active" id="btn-add-tab" onclick="switchTab('add-tab')"><i class="fas fa-hamburger"></i> صنف</button>
            <button class="tab-btn" id="btn-cat-tab" onclick="switchTab('cat-tab')"><i class="fas fa-folder-plus"></i> قسم</button>
            <button class="tab-btn" id="btn-manage-tab" onclick="switchTab('manage-tab')"><i class="fas fa-tasks"></i> تعديل</button>
            <button class="tab-btn" id="btn-orders-tab" onclick="switchTab('orders-tab')"><i class="fas fa-clipboard-list"></i> الطلبات 📋</button>
        </div>

        <div id="add-tab" class="box-panel tab-content">
            <h3 class="panel-title">إضافة وجبة/مشروب جديد</h3>
            <form id="add-item-form">
                <div class="form-group"><label>القسم الموجه له:</label><select id="item-category" required></select></div>
                <div class="form-group"><label>اسم الوجبة:</label><input type="text" id="item-name" required></div>
                <div class="form-group"><label>السعر (ج.م):</label><input type="number" step="0.01" id="item-price" required></div>
                <div class="form-group">
                    <label>الصورة:</label>
                    <label for="item-image-file" class="file-upload-btn"><i class="fas fa-images"></i><span id="upload-text">اختر من المعرض</span><input type="file" id="item-image-file" accept="image/*" style="display: none;"></label>
                    <div class="preview-img-container" id="preview-container"><img id="image-preview" src=""></div>
                </div>
                <div class="form-group"><label>الوصف:</label><textarea id="item-desc" rows="3" required></textarea></div>
                <button type="submit" class="submit-btn" id="add-btn-text">نشر فوري</button>
            </form>
        </div>

        <div id="cat-tab" class="box-panel tab-content hidden">
            <h3 class="panel-title">إنشاء قسم جديد</h3>
            <form id="add-cat-form">
                <div class="form-group"><label>اسم القسم:</label><input type="text" id="cat-name" required></div>
                <div class="form-group"><label>الإيموجي:</label><input type="text" id="cat-icon" required style="text-align:center;"></div>
                <button type="submit" class="submit-btn" style="background:#ffa502;">إنشاء القسم</button>
            </form>
        </div>

        <div id="manage-tab" class="box-panel tab-content hidden">
            <h3 class="panel-title">التحكم بالأصناف الحالية</h3>
            <div id="admin-items-list"></div>
        </div>

        <div id="orders-tab" class="box-panel tab-content hidden">
            <h3 class="panel-title">سجل الطلبات الواردة لايف</h3>
            <button class="btn-clear-orders" onclick="clearAllOrders()"><i class="fas fa-trash-alt"></i> مسح السجل بالكامل</button>
            <div id="admin-orders-list"></div>
        </div>
    </div>

    <script>
        const BASE_DB_URL = "https://homs-project-menu-tagroba-default-rtdb.firebaseio.com/";
        let base64ImageString = "";

        document.getElementById('login-btn').addEventListener('click', () => {
            if (document.getElementById('admin-pass').value === "202010") {
                document.getElementById('auth-box').classList.add('hidden');
                document.getElementById('master-panel').classList.remove('hidden');
                initAdminDashboard();
            } else { alert('الرمز السري خطأ!'); }
        });

        function switchTab(tabId) {
            document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.getElementById(tabId).classList.remove('hidden');
            document.getElementById('btn-' + tabId).classList.add('active');
            if(tabId === 'orders-tab') { loadAllIncomingOrders(); }
        }

        function initAdminDashboard() { loadCategoriesIntoSelect(); loadAllItemsForManagement(); }

        function loadCategoriesIntoSelect() {
            fetch(`${BASE_DB_URL}/categories.json`).then(res => res.json()).then(cats => {
                const select = document.getElementById('item-category'); select.innerHTML = '';
                if(cats) { Object.keys(cats).forEach(id => { select.innerHTML += `<option value="${cats[id].id}">${cats[id].icon} ${cats[id].name}</option>`; }); }
            });
        }

        document.getElementById('item-image-file').addEventListener('change', function(e) {
            const file = e.target.files[0]; if (!file) return;
            document.getElementById('upload-text').textContent = "جاري معالجة وضغط الصورة... ⏳";
            const reader = new FileReader();
            reader.onload = function(event) {
                const img = new Image(); img.src = event.target.result;
                img.onload = function() {
                    const canvas = document.createElement('canvas'); const ctx = canvas.getContext('2d');
                    const MAX_WIDTH = 600; const MAX_HEIGHT = 600; let width = img.width, height = img.height;
                    if (width > height) { if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; } } 
                    else { if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; } }
                    canvas.width = width; canvas.height = height; ctx.drawImage(img, 0, 0, width, height);
                    base64ImageString = canvas.toDataURL('image/jpeg', 0.7);
                    document.getElementById('image-preview').src = base64ImageString;
                    document.getElementById('preview-container').style.display = "block";
                    document.getElementById('upload-text').textContent = "تم تجهيز وضغط الصورة بنجاح ✅";
                };
            };
            reader.readAsDataURL(file);
        });

        document.getElementById('add-item-form').addEventListener('submit', (e) => {
            e.preventDefault(); if(!base64ImageString) { alert("اختر صورة!"); return; }
            const btn = document.getElementById('add-btn-text'); btn.textContent = "جاري النشر... ⏳"; btn.disabled = true;
            const itemData = { id: Date.now(), categoryId: parseInt(document.getElementById('item-category').value), name: document.getElementById('item-name').value, price: parseFloat(document.getElementById('item-price').value), image: base64ImageString, description: document.getElementById('item-desc').value, available: true };
            fetch(`${BASE_DB_URL}/menuItems.json`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(itemData) }).then(() => {
                alert("🚀 تم النشر بنجاح!"); document.getElementById('add-item-form').reset(); document.getElementById('preview-container').style.display = "none"; base64ImageString = ""; loadAllItemsForManagement();
            }).finally(() => { btn.textContent = "نشر فوري"; btn.disabled = false; });
        });

        document.getElementById('add-cat-form').addEventListener('submit', (e) => {
            e.preventDefault(); const newId = Date.now();
            const catData = { id: newId, name: document.getElementById('cat-name').value, icon: document.getElementById('cat-icon').value };
            fetch(`${BASE_DB_URL}/categories/${newId}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(catData) }).then(() => {
                alert("🎉 تم إنشاء القسم!"); document.getElementById('add-cat-form').reset(); loadCategoriesIntoSelect();
            });
        });

        function loadAllItemsForManagement() {
            const container = document.getElementById('admin-items-list'); container.innerHTML = 'جاري التحميل...';
            fetch(`${BASE_DB_URL}/menuItems.json`).then(res => res.json()).then(data => {
                container.innerHTML = ''; if(!data) return;
                Object.keys(data).forEach(key => {
                    const item = data[key]; const activeClass = item.available ? 'active' : ''; const eyeIcon = item.available ? 'fa-eye' : 'fa-eye-slash';
                    const card = document.createElement('div'); card.className = 'manage-item-card';
                    card.innerHTML = `<img src="${item.image}"><div class="manage-details"><h4>${item.name}</h4><span>${item.price.toFixed(2)} ج.م</span></div><div class="action-btns"><button class="action-btn btn-toggle ${activeClass}" onclick="toggleAvailability('${key}', ${item.available})"><i class="fas ${eyeIcon}"></i></button><button class="action-btn btn-edit" onclick="editItemPrice('${key}', ${item.price})"><i class="fas fa-pen"></i></button><button class="action-btn btn-delete" onclick="deleteItem('${key}')"><i class="fas fa-trash"></i></button></div>`;
                    container.appendChild(card);
                });
            });
        }

        function toggleAvailability(key, currentStatus) { fetch(`${BASE_DB_URL}/menuItems/${key}/available.json`, { method: "PUT", body: !currentStatus }).then(() => loadAllItemsForManagement()); }
        function editItemPrice(key, currentPrice) { const newPrice = prompt("السعر الجديد:", currentPrice); if (!newPrice) return; fetch(`${BASE_DB_URL}/menuItems/${key}/price.json`, { method: "PUT", body: parseFloat(newPrice) }).then(() => loadAllItemsForManagement()); }
        function deleteItem(key) { if(confirm("حذف نهائي؟")) { fetch(`${BASE_DB_URL}/menuItems/${key}.json`, { method: "DELETE" }).then(() => loadAllItemsForManagement()); } }

        function loadAllIncomingOrders() {
            const container = document.getElementById('admin-orders-list'); container.innerHTML = 'جاري التحميل...';
            fetch(`${BASE_DB_URL}/orders.json`).then(res => res.json()).then(data => {
                container.innerHTML = ''; if(!data) { container.innerHTML = '<p style="text-align:center;">لا توجد طلبات.</p>'; return; }
                Object.keys(data).reverse().forEach(key => {
                    const order = data[key]; const card = document.createElement('div'); card.className = 'order-card';
                    let itemsHtml = ''; order.items.forEach(item => { itemsHtml += `<div class="order-item-row"><span>* ${item.name} (x${item.quantity})</span><span>${(item.price * item.quantity).toFixed(2)} ج.م</span></div>`; });
                    card.innerHTML = `<div class="order-header"><span>ID: ${order.orderId}</span><span>${order.date}</span></div><div class="order-cust-info"><h3>👤 العميل: ${order.customerName}</h3><p>📱 الموبايل: <a href="tel:${order.customerPhone}" style="color:#2ed573; text-decoration:none;">${order.customerPhone}</a></p></div><div class="order-items-list">${itemsHtml}</div><div class="order-footer"><span>الحساب الإجمالي:</span><span class="order-total">${order.totalPrice.toFixed(2)} ج.م</span></div>`;
                    container.appendChild(card);
                });
            });
        }

        function clearAllOrders() { if(confirm("مسح السجل بالكامل؟")) { fetch(`${BASE_DB_URL}/orders.json`, { method: "DELETE" }).then(() => loadAllIncomingOrders()); } }
    </script>
</body>
</html>

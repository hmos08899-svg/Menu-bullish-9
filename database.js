// 1. الأقسام الرئيسية للمنيو
const categories = [
    { id: 1, name: "وجبات رئيسية", icon: "🍔" },
    { id: 2, name: "مقبلات", icon: "🍟" },
    { id: 3, name: "مشروبات", icon: "🥤" },
    { id: 4, name: "حلويات", icon: "🍰" }
];

// 2. أصناف الطعام (المنيو)
const menuItems = [
    {
        id: 101,
        categoryId: 1,
        name: "برجر حمص المزدوج",
        description: "شريحتين لحم بقري مشوي، جبنة شيدر سايحة، صوص حمص السري، خس وطماطم.",
        price: 120.00,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
        available: true
    },
    {
        id: 102,
        categoryId: 1,
        name: "بيتزا سوبر بريميوم",
        description: "عجينة إيطالية هشة، صلصة غنية، مغطاة بميكس جبن، بيبيروني، وفلفل ألوان.",
        price: 150.00,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80",
        available: true
    },
    {
        id: 201,
        categoryId: 2,
        name: "بطاطس مقرمشة بالجبنة",
        description: "أصابع بطاطس ذهبية مغطاة بصوص الجبنة الشيدر الدافئ ورشة بهارات.",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80",
        available: true
    },
    {
        id: 301,
        categoryId: 3,
        name: "موخيتو ليمون ونعناع",
        description: "مشروب غازي منعش مع الليمون الطازج، أوراق النعناع، والثلج المجروش.",
        price: 35.00,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&q=80",
        available: true
    },
    {
        id: 401,
        categoryId: 4,
        name: "مولتن كيك الشوكولاتة",
        description: "كيكة الشوكولاتة الغنية بقلب ينبض بالشوكولاتة الساخنة السايحة مع آيس كريم.",
        price: 60.00,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80",
        available: true
    }
];

// تصدير البيانات عشان نقدر نستخدمها في ملفات تانية (لو شغالين Modules)
// أو هنسيبها كده وهنربطها في الـ HTML بالترتيب الصحيح لسهولة الشغل في Spck.

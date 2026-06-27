// =========================================
// ZAYED EXPRESS - Data Store (LocalStorage)
// =========================================

const INITIAL_VENDORS = [
  { id: "v1", name: "محلات الهدى للإلكترونيات", contact: "0501234567", active: true },
  { id: "v2", name: "بوتيك الأناقة", contact: "0509876543", active: true }
];

const INITIAL_PRODUCTS = [
  {
    id: "p1",
    name: "سماعات رأس لاسلكية Sony WH-1000XM4",
    description: "سماعات رأس بخاصية إلغاء الضوضاء الرائدة في الصناعة، مع جودة صوت استثنائية وبطارية تدوم طويلاً.",
    price: 1200,
    oldPrice: 1500,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=500&q=80",
    rating: 4.8,
    reviews: 124,
    badge: "خصم 20%"
  },
  {
    id: "p2",
    name: "ساعة ذكية Apple Watch Series 8",
    description: "ساعة أبل الذكية الأحدث مع مستشعر قياس الأكسجين في الدم وتتبع اللياقة البدنية.",
    price: 1800,
    oldPrice: null,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=500&q=80",
    rating: 4.9,
    reviews: 312,
    badge: "جديد"
  },
  {
    id: "p3",
    name: "حقيبة ظهر جلدية فاخرة",
    description: "حقيبة ظهر مصنوعة من الجلد الطبيعي عالية الجودة، مناسبة للعمل والسفر.",
    price: 350,
    oldPrice: 450,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=500&q=80",
    rating: 4.5,
    reviews: 89,
    badge: ""
  },
  {
    id: "p4",
    name: "حذاء رياضي Nike Air Max",
    description: "حذاء رياضي مريح بتصميم عصري وألوان جذابة.",
    price: 550,
    oldPrice: 650,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
    rating: 4.7,
    reviews: 210,
    badge: "الأكثر مبيعاً"
  },
  {
    id: "p5",
    name: "ماكينة قهوة إسبريسو",
    description: "قم بإعداد قهوة الإسبريسو المفضلة لديك في المنزل بسهولة.",
    price: 850,
    oldPrice: 1000,
    category: "home",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=500&q=80",
    rating: 4.6,
    reviews: 156,
    badge: "عرض خاص"
  },
  {
    id: "p6",
    name: "عطر رجالي فاخر Bleu de Chanel",
    description: "عطر رجالي مميز يدوم طويلاً برائحة الأخشاب.",
    price: 650,
    oldPrice: null,
    category: "beauty",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899a37f?auto=format&fit=crop&w=500&q=80",
    rating: 4.9,
    reviews: 420,
    badge: ""
  },
  {
    id: "p7",
    name: "لابتوب MacBook Air M2",
    description: "أحدث إصدار من أجهزة ماك بوك اير بشريحة M2 الجبارة.",
    price: 4500,
    oldPrice: 4800,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=500&q=80",
    rating: 5.0,
    reviews: 890,
    badge: "مميز"
  },
  {
    id: "p8",
    name: "مجموعة العناية بالبشرة النسائية",
    description: "مجموعة متكاملة للعناية بالبشرة لترطيب ونضارة فائقة.",
    price: 250,
    oldPrice: 320,
    category: "beauty",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80",
    rating: 4.4,
    reviews: 67,
    badge: "خصم حصري"
  }
];

class StoreDB {
  constructor() {
    this.initDB();
  }

  initDB() {
    if (!localStorage.getItem('ze_products')) {
      localStorage.setItem('ze_products', JSON.stringify(INITIAL_PRODUCTS));
    }
    if (!localStorage.getItem('ze_cart')) {
      localStorage.setItem('ze_cart', JSON.stringify([]));
    }
    if (!localStorage.getItem('ze_orders')) {
      localStorage.setItem('ze_orders', JSON.stringify([]));
    }
    if (!localStorage.getItem('ze_vendors')) {
      localStorage.setItem('ze_vendors', JSON.stringify(INITIAL_VENDORS));
    }
  }

  // --- Vendors ---
  getVendors() {
    return JSON.parse(localStorage.getItem('ze_vendors')) || [];
  }

  addVendor(vendor) {
    const vendors = this.getVendors();
    vendor.id = 'v' + Date.now();
    vendor.active = true;
    vendors.push(vendor);
    localStorage.setItem('ze_vendors', JSON.stringify(vendors));
    return vendor;
  }

  // --- Products ---
  getProducts() {
    return JSON.parse(localStorage.getItem('ze_products')) || [];
  }

  getProductById(id) {
    const products = this.getProducts();
    return products.find(p => p.id === id);
  }

  addProduct(product) {
    const products = this.getProducts();
    // Generate unique ID
    product.id = 'p' + Date.now();
    products.push(product);
    localStorage.setItem('ze_products', JSON.stringify(products));
    return product;
  }

  updateProduct(id, updatedData) {
    const products = this.getProducts();
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...updatedData };
      localStorage.setItem('ze_products', JSON.stringify(products));
      return true;
    }
    return false;
  }

  deleteProduct(id) {
    let products = this.getProducts();
    products = products.filter(p => p.id !== id);
    localStorage.setItem('ze_products', JSON.stringify(products));
  }

  // --- Cart ---
  getCart() {
    return JSON.parse(localStorage.getItem('ze_cart')) || [];
  }

  addToCart(product, quantity = 1) {
    const cart = this.getCart();
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }
    
    localStorage.setItem('ze_cart', JSON.stringify(cart));
    // Dispatch event to update UI
    window.dispatchEvent(new Event('cartUpdated'));
  }

  removeFromCart(id) {
    let cart = this.getCart();
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('ze_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
  }

  updateCartQuantity(id, quantity) {
    const cart = this.getCart();
    const item = cart.find(item => item.id === id);
    if (item) {
      item.quantity = quantity;
      localStorage.setItem('ze_cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('cartUpdated'));
    }
  }

  clearCart() {
    localStorage.setItem('ze_cart', JSON.stringify([]));
    window.dispatchEvent(new Event('cartUpdated'));
  }

  getCartTotal() {
    const cart = this.getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}

// Global instance
const db = new StoreDB();

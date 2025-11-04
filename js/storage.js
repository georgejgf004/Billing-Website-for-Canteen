// localStorage helpers and data management
const Storage = {
    VERSION: '1.0',
    
    // Helper functions
    getJSON(key, fallback = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : fallback;
        } catch (e) {
            console.error('Error reading from localStorage:', e);
            return fallback;
        }
    },
    
    setJSON(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Error writing to localStorage:', e);
            return false;
        }
    },
    
    // Menu operations
    getMenu() {
        return this.getJSON('canteen.menu', []);
    },
    
    saveMenu(menu) {
        return this.setJSON('canteen.menu', menu);
    },
    
    // Cart operations
    getCart() {
        return this.getJSON('canteen.cart', { items: [], createdAt: null });
    },
    
    saveCart(cart) {
        return this.setJSON('canteen.cart', cart);
    },
    
    // Orders operations
    getOrders() {
        return this.getJSON('canteen.orders', []);
    },
    
    saveOrder(order) {
        const orders = this.getOrders();
        orders.push(order);
        return this.setJSON('canteen.orders', orders);
    },
    
    // Seed default menu items
    seedDefaultMenu() {
        const defaultItems = [
            { id: '1', name: 'Idly', pricePaise: 2000, imageDataUrl: '', isActive: true, createdAt: Date.now() },
            { id: '2', name: 'Vadai', pricePaise: 1500, imageDataUrl: '', isActive: true, createdAt: Date.now() },
            { id: '3', name: 'Dosa', pricePaise: 3000, imageDataUrl: '', isActive: true, createdAt: Date.now() },
            { id: '4', name: 'Tea', pricePaise: 1000, imageDataUrl: '', isActive: true, createdAt: Date.now() },
            { id: '5', name: 'Coffee', pricePaise: 1200, imageDataUrl: '', isActive: true, createdAt: Date.now() },
            { id: '6', name: 'Puttu', pricePaise: 2500, imageDataUrl: '', isActive: true, createdAt: Date.now() },
            { id: '7', name: 'Poori', pricePaise: 2500, imageDataUrl: '', isActive: true, createdAt: Date.now() }
        ];
        
        // Set default placeholder images (using SVG data URIs)
        defaultItems.forEach(item => {
            // Create a simple colored placeholder SVG
            const svg = `<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
                <rect width="200" height="200" fill="#667eea"/>
                <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">${item.name.charAt(0)}</text>
            </svg>`;
            item.imageDataUrl = 'data:image/svg+xml;base64,' + btoa(svg);
        });
        
        this.saveMenu(defaultItems);
        return defaultItems;
    },
    
    // Initialize - seed if needed
    init() {
        const menu = this.getMenu();
        if (menu.length === 0) {
            this.seedDefaultMenu();
        }
    }
};

// Initialize on load
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        Storage.init();
    });
}


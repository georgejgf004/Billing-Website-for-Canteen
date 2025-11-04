// Cart management
const Cart = {
    init() {
        this.loadCart();
        this.setupEventListeners();
    },
    
    setupEventListeners() {
        const clearBtn = document.getElementById('clear-cart-btn');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                this.clear();
            });
        }
    },
    
    getCart() {
        return Storage.getCart();
    },
    
    loadCart() {
        const cart = this.getCart();
        this.renderCart(cart);
    },
    
    addItem(itemId) {
        const menu = Storage.getMenu();
        const item = menu.find(i => i.id === itemId);
        
        if (!item || !item.isActive) {
            alert('Item not available');
            return;
        }
        
        const cart = this.getCart();
        const existingItem = cart.items.find(i => i.itemId === itemId);
        
        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.items.push({
                itemId: item.id,
                name: item.name,
                pricePaise: item.pricePaise,
                qty: 1
            });
        }
        
        if (!cart.createdAt) {
            cart.createdAt = Date.now();
        }
        
        this.saveCart(cart);
        this.renderCart(cart);
    },
    
    updateQty(itemId, delta) {
        const cart = this.getCart();
        const item = cart.items.find(i => i.itemId === itemId);
        
        if (!item) return;
        
        item.qty += delta;
        
        if (item.qty <= 0) {
            cart.items = cart.items.filter(i => i.itemId !== itemId);
        }
        
        this.saveCart(cart);
        this.renderCart(cart);
    },
    
    removeItem(itemId) {
        const cart = this.getCart();
        cart.items = cart.items.filter(i => i.itemId !== itemId);
        this.saveCart(cart);
        this.renderCart(cart);
    },
    
    clear() {
        if (this.getCart().items.length === 0) return;
        
        if (!confirm('Are you sure you want to clear the cart?')) {
            return;
        }
        
        const emptyCart = { items: [], createdAt: null };
        this.saveCart(emptyCart);
        this.renderCart(emptyCart);
    },
    
    saveCart(cart) {
        Storage.saveCart(cart);
    },
    
    getTotals() {
        const cart = this.getCart();
        const subtotalPaise = cart.items.reduce((sum, item) => {
            return sum + (item.pricePaise * item.qty);
        }, 0);
        
        const taxPaise = 0; // Tax removed
        const totalPaise = subtotalPaise;
        
        return {
            subtotalPaise,
            taxPaise,
            totalPaise
        };
    },
    
    renderCart(cart) {
        const cartItemsEl = document.getElementById('cart-items');
        const subtotalEl = document.getElementById('subtotal');
        const taxEl = document.getElementById('tax');
        const totalEl = document.getElementById('total');
        const payBtn = document.getElementById('pay-now-btn');
        const printBtn = document.getElementById('print-bill-btn');
        
        if (!cartItemsEl) return;
        
        if (cart.items.length === 0) {
            cartItemsEl.innerHTML = '<p class="empty-cart">Cart is empty</p>';
            if (subtotalEl) subtotalEl.textContent = '₹0.00';
            if (taxEl) taxEl.textContent = '₹0.00';
            if (totalEl) totalEl.textContent = '₹0.00';
            if (payBtn) payBtn.disabled = true;
            if (printBtn) printBtn.disabled = true;
            return;
        }
        
        cartItemsEl.innerHTML = '';
        
        cart.items.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${(item.pricePaise / 100).toFixed(2)} each</div>
                </div>
                <div class="cart-item-controls">
                    <div class="qty-control">
                        <button onclick="Cart.updateQty('${item.itemId}', -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="Cart.updateQty('${item.itemId}', 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="Cart.removeItem('${item.itemId}')">Remove</button>
                </div>
            `;
            cartItemsEl.appendChild(itemEl);
        });
        
        const totals = this.getTotals();
        if (subtotalEl) subtotalEl.textContent = `₹${(totals.subtotalPaise / 100).toFixed(2)}`;
        if (taxEl) taxEl.textContent = `₹0.00`;
        if (totalEl) totalEl.textContent = `₹${(totals.totalPaise / 100).toFixed(2)}`;
        if (payBtn) payBtn.disabled = false;
        if (printBtn) printBtn.disabled = false;
    }
};


// Billing and order management
const Billing = {
    init() {
        this.setupEventListeners();
    },
    
    setupEventListeners() {
        const payBtn = document.getElementById('pay-now-btn');
        const printBtn = document.getElementById('print-bill-btn');
        
        if (payBtn) {
            payBtn.addEventListener('click', () => {
                if (typeof QR !== 'undefined') {
                    QR.showPaymentModal();
                }
            });
        }
        
        if (printBtn) {
            printBtn.addEventListener('click', () => {
                this.printBill();
            });
        }
    },
    
    createOrder(paidMethod = 'UPI') {
        const cart = Cart.getCart();
        
        if (cart.items.length === 0) {
            alert('Cart is empty');
            return null;
        }
        
        const totals = Cart.getTotals();
        
        const order = {
            id: `ORD-${Date.now()}`,
            items: cart.items.map(item => ({
                itemId: item.itemId,
                name: item.name,
                pricePaise: item.pricePaise,
                qty: item.qty
            })),
            subtotalPaise: totals.subtotalPaise,
            taxPaise: 0,
            totalPaise: totals.totalPaise,
            paidMethod,
            createdAt: Date.now()
        };
        
        Storage.saveOrder(order);
        return order;
    },
    
    printBill() {
        const cart = Cart.getCart();
        
        if (cart.items.length === 0) {
            alert('Cart is empty');
            return;
        }
        
        const totals = Cart.getTotals();
        const orderId = `TEMP-${Date.now()}`;
        const date = new Date().toLocaleString('en-IN');
        
        // Populate receipt
        document.getElementById('receipt-order-id').textContent = orderId;
        document.getElementById('receipt-date').textContent = date;
        
        const receiptItems = document.getElementById('receipt-items');
        receiptItems.innerHTML = '';
        
        cart.items.forEach(item => {
            const row = document.createElement('tr');
            const itemTotal = (item.pricePaise * item.qty) / 100;
            row.innerHTML = `
                <td>${item.name}</td>
                <td>${item.qty}</td>
                <td>₹${(item.pricePaise / 100).toFixed(2)}</td>
                <td>₹${itemTotal.toFixed(2)}</td>
            `;
            receiptItems.appendChild(row);
        });
        
        document.getElementById('receipt-subtotal').textContent = `₹${(totals.subtotalPaise / 100).toFixed(2)}`;
        document.getElementById('receipt-total').textContent = `₹${(totals.totalPaise / 100).toFixed(2)}`;
        
        // Show receipt and print
        const receipt = document.getElementById('receipt');
        receipt.style.display = 'block';
        
        window.print();
        
        // Hide receipt after print
        setTimeout(() => {
            receipt.style.display = 'none';
        }, 100);
    },
    
    completeOrder(paidMethod = 'UPI') {
        const order = this.createOrder(paidMethod);
        
        if (order) {
            Cart.clear();
            alert(`Order ${order.id} completed successfully!`);
            return order;
        }
        
        return null;
    }
};


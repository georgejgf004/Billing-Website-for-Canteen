// QR Code payment modal
const QR = {
    UPI_ID: 'mycanteen@upi', // User can change this
    UPI_NAME: 'My Canteen',
    
    init() {
        this.setupEventListeners();
        this.loadQRLibrary();
    },
    
    loadQRLibrary() {
        // Load QRCode.js from CDN
        if (!window.QRCode) {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
            script.onload = () => {
                console.log('QR Code library loaded');
            };
            script.onerror = () => {
                console.warn('QR Code library failed to load from CDN');
            };
            document.head.appendChild(script);
        }
    },
    
    setupEventListeners() {
        const modal = document.getElementById('qr-modal');
        const markPaidBtn = document.getElementById('mark-paid-btn');
        const cancelBtn = document.getElementById('cancel-payment-btn');
        const closeBtn = modal?.querySelector('.close');
        
        if (markPaidBtn) {
            markPaidBtn.addEventListener('click', () => {
                this.completePayment();
            });
        }
        
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                this.closeModal();
            });
        }
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeModal();
            });
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        }
    },
    
    showPaymentModal() {
        const cart = Cart.getCart();
        
        if (cart.items.length === 0) {
            alert('Cart is empty');
            return;
        }
        
        const totals = Cart.getTotals();
        const amount = totals.totalPaise / 100;
        
        const modal = document.getElementById('qr-modal');
        const amountEl = document.getElementById('payment-amount');
        
        if (!modal) return;
        
        if (amountEl) {
            amountEl.textContent = `₹${amount.toFixed(2)}`;
        }
        
        // Generate UPI payment string
        const upiString = `upi://pay?pa=${this.UPI_ID}&pn=${encodeURIComponent(this.UPI_NAME)}&am=${amount.toFixed(2)}&cu=INR`;
        
        // Generate QR code
        this.generateQRCode(upiString);
        
        modal.classList.add('show');
    },
    
    generateQRCode(text) {
        const qrContainer = document.getElementById('qr-code');
        if (!qrContainer) return;
        
        // Clear existing QR code
        qrContainer.innerHTML = '';
        
        // Wait for library to load
        const checkLibrary = () => {
            if (window.QRCode) {
                new QRCode(qrContainer, {
                    text: text,
                    width: 250,
                    height: 250,
                    colorDark: '#000000',
                    colorLight: '#ffffff',
                    correctLevel: QRCode.CorrectLevel.H
                });
            } else {
                setTimeout(checkLibrary, 100);
            }
        };
        
        checkLibrary();
    },
    
    completePayment() {
        if (typeof Billing !== 'undefined') {
            Billing.completeOrder('UPI');
        }
        this.closeModal();
    },
    
    closeModal() {
        const modal = document.getElementById('qr-modal');
        if (modal) {
            modal.classList.remove('show');
        }
    }
};


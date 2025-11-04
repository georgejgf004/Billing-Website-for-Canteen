# Canteen Billing Website

A simple, offline-capable Point of Sale (POS) system for canteens/restaurants built with pure HTML, CSS, and JavaScript.

## Features

- **Menu Management**: Add, edit, delete menu items with images
- **Quick Billing**: Click items to add to cart, automatic calculations
- **Payment**: UPI QR code generation for payments
- **Bill Printing**: Print receipts directly from browser
- **Sales Reports**: Monthly sales reports with CSV export
- **Offline Support**: Works completely offline using localStorage

## Getting Started

1. **Open the Website**
   - Simply open `index.html` in any modern web browser
   - No server or installation required!

2. **Configure UPI ID** (Optional)
   - Open `js/qr.js`
   - Change the `UPI_ID` and `UPI_NAME` constants:
     ```javascript
     UPI_ID: 'your-upi-id@paytm', // Change this
     UPI_NAME: 'Your Restaurant Name', // Change this
     ```

## Default Menu Items

The system comes pre-loaded with these items:
- Idly (₹20.00)
- Vadai (₹15.00)
- Dosa (₹30.00)
- Tea (₹10.00)
- Coffee (₹12.00)
- Puttu (₹25.00)
- Poori (₹25.00)

You can modify or add more items through the "Manage Menu" page.

## Usage

### Billing (POS)
- **Add Items**: Click on any menu item to add it to the cart
- **Modify Quantity**: Use +/- buttons in cart to adjust quantities
- **Remove Items**: Click "Remove" button next to any item
- **Pay Now**: Click "Pay Now" to see UPI QR code and complete payment
- **Print Bill**: Click "Print Bill" to print a receipt
- **Clear Cart**: Remove all items from cart

### Manage Menu
- **Add Item**: Click "+ Add New Item" button
- **Edit Item**: Click "Edit" button next to any item
- **Delete Item**: Click "Delete" button (with confirmation)
- **Upload Image**: Select an image file when adding/editing items
- **Toggle Active**: Uncheck "Active" to hide items from menu without deleting

### Sales Reports
- **Select Month**: Choose a month from the dropdown
- **View KPIs**: See total orders, gross sales, and average order value
- **Order Details**: View all orders for the selected month
- **Item Breakdown**: See sales breakdown by individual items
- **Export CSV**: Download a CSV file of sales data

## Data Storage

All data is stored in browser's localStorage:
- Menu items: `canteen.menu`
- Cart: `canteen.cart`
- Orders: `canteen.orders`

**Note**: Data is stored locally in your browser. Clearing browser data will delete all information.

## Browser Compatibility

Works best on:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

Requires JavaScript enabled.

## Features Details

### Payment QR Code
- Automatically generates QR code based on cart total
- Uses UPI payment format
- QR code library loaded from CDN (qrcodejs)

### Tax Calculation
- Automatically calculates 5% tax on subtotal
- Can be modified in `js/cart.js` if needed

### Print Receipt
- Browser print dialog
- Optimized print styles
- Includes order ID, date, items, and totals

## Customization

### Change Tax Rate
Edit `js/cart.js`, line with tax calculation:
```javascript
const taxPaise = Math.round(subtotalPaise * 0.05); // Change 0.05 to your rate
```

### Change Colors/Styles
Edit `css/styles.css` to customize the appearance.

### Add More Default Items
Edit `js/storage.js`, `seedDefaultMenu()` function.

## Troubleshooting

**QR Code not showing?**
- Check internet connection (library loads from CDN)
- Ensure UPI ID is correctly formatted

**Print not working?**
- Ensure browser allows pop-ups
- Use browser's print preview to adjust settings

**Data lost?**
- Check if browser cleared localStorage
- Consider exporting reports regularly for backup

## License

Free to use and modify for personal/commercial use.

## Support

For issues or questions, check the code comments in respective JavaScript files.


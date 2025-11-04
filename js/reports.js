// Sales reports
const Reports = {
    init() {
        this.setupEventListeners();
        this.loadCurrentMonth();
    },
    
    setupEventListeners() {
        const monthSelect = document.getElementById('month-select');
        const exportBtn = document.getElementById('export-csv-btn');
        
        if (monthSelect) {
            // Set current month as default
            const now = new Date();
            monthSelect.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
            
            monthSelect.addEventListener('change', () => {
                this.renderReport(monthSelect.value);
            });
        }
        
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                this.exportCSV();
            });
        }
        
        // Initial render
        const currentMonth = monthSelect?.value || `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
        this.renderReport(currentMonth);
    },
    
    loadCurrentMonth() {
        const monthSelect = document.getElementById('month-select');
        if (monthSelect) {
            const now = new Date();
            monthSelect.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
            this.renderReport(monthSelect.value);
        }
    },
    
    renderReport(monthValue) {
        const [year, month] = monthValue.split('-').map(Number);
        
        const orders = Storage.getOrders().filter(order => {
            const orderDate = new Date(order.createdAt);
            return orderDate.getFullYear() === year && orderDate.getMonth() + 1 === month;
        });
        
        this.renderKPIs(orders);
        this.renderOrderTable(orders);
        this.renderItemsTable(orders);
    },
    
    renderKPIs(orders) {
        const totalOrders = orders.length;
        const grossSales = orders.reduce((sum, order) => sum + order.totalPaise, 0);
        const avgOrderValue = totalOrders > 0 ? grossSales / totalOrders : 0;
        
        document.getElementById('kpi-orders').textContent = totalOrders;
        document.getElementById('kpi-sales').textContent = `₹${(grossSales / 100).toFixed(2)}`;
        document.getElementById('kpi-avg').textContent = `₹${(avgOrderValue / 100).toFixed(2)}`;
    },
    
    renderOrderTable(orders) {
        const tbody = document.getElementById('orders-tbody');
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        if (orders.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" class="empty-state">No orders for selected month</td></tr>';
            return;
        }
        
        orders.sort((a, b) => b.createdAt - a.createdAt);
        
        orders.forEach(order => {
            const row = document.createElement('tr');
            const date = new Date(order.createdAt).toLocaleString('en-IN');
            const itemsCount = order.items.reduce((sum, item) => sum + item.qty, 0);
            row.innerHTML = `
                <td>${date}</td>
                <td>${itemsCount} item(s)</td>
                <td>₹${(order.totalPaise / 100).toFixed(2)}</td>
            `;
            tbody.appendChild(row);
        });
    },
    
    renderItemsTable(orders) {
        const tbody = document.getElementById('items-tbody');
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        if (orders.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" class="empty-state">No data available</td></tr>';
            return;
        }
        
        // Aggregate items
        const itemsMap = {};
        
        orders.forEach(order => {
            order.items.forEach(item => {
                if (!itemsMap[item.itemId]) {
                    itemsMap[item.itemId] = {
                        name: item.name,
                        qty: 0,
                        revenuePaise: 0
                    };
                }
                itemsMap[item.itemId].qty += item.qty;
                itemsMap[item.itemId].revenuePaise += item.pricePaise * item.qty;
            });
        });
        
        const itemsArray = Object.values(itemsMap).sort((a, b) => b.revenuePaise - a.revenuePaise);
        
        itemsArray.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.name}</td>
                <td>${item.qty}</td>
                <td>₹${(item.revenuePaise / 100).toFixed(2)}</td>
            `;
            tbody.appendChild(row);
        });
    },
    
    exportCSV() {
        const monthSelect = document.getElementById('month-select');
        const monthValue = monthSelect?.value || `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
        const [year, month] = monthValue.split('-').map(Number);
        
        const orders = Storage.getOrders().filter(order => {
            const orderDate = new Date(order.createdAt);
            return orderDate.getFullYear() === year && orderDate.getMonth() + 1 === month;
        });
        
        if (orders.length === 0) {
            alert('No data to export');
            return;
        }
        
        // Create CSV content
        let csv = 'Order ID,Date,Items,Subtotal,Tax,Total,Payment Method\n';
        
        orders.forEach(order => {
            const date = new Date(order.createdAt).toLocaleString('en-IN');
            const itemsCount = order.items.reduce((sum, item) => sum + item.qty, 0);
            csv += `${order.id},"${date}",${itemsCount},${(order.subtotalPaise / 100).toFixed(2)},${(order.taxPaise / 100).toFixed(2)},${(order.totalPaise / 100).toFixed(2)},${order.paidMethod}\n`;
        });
        
        // Download CSV
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `sales-report-${year}-${String(month).padStart(2, '0')}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }
};


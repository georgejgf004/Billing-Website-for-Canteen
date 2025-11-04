// Menu rendering and management
const Menu = {
    init() {
        this.renderMenu();
    },
    
    initManage() {
        this.renderManageList();
        this.setupManageHandlers();
    },
    
    renderMenu() {
        const menuGrid = document.getElementById('menu-grid');
        if (!menuGrid) return;
        
        const menu = Storage.getMenu().filter(item => item.isActive);
        menuGrid.innerHTML = '';
        
        if (menu.length === 0) {
            menuGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">No menu items available</p>';
            return;
        }
        
        menu.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'menu-item';
            itemElement.innerHTML = `
                <img src="${item.imageDataUrl || ''}" alt="${item.name}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjQwIiBmaWxsPSIjNjY3ZWVhIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm8gSW1hZ2U8L3RleHQ+PC9zdmc+'">
                <h3>${item.name}</h3>
                <div class="price">₹${(item.pricePaise / 100).toFixed(2)}</div>
            `;
            itemElement.addEventListener('click', () => {
                if (typeof Cart !== 'undefined') {
                    Cart.addItem(item.id);
                }
            });
            menuGrid.appendChild(itemElement);
        });
    },
    
    renderManageList() {
        const menuList = document.getElementById('menu-list');
        if (!menuList) return;
        
        const menu = Storage.getMenu();
        menuList.innerHTML = '';
        
        if (menu.length === 0) {
            menuList.innerHTML = '<p class="empty-state">No menu items. Click "Add New Item" to get started.</p>';
            return;
        }
        
        menu.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = `menu-list-item ${!item.isActive ? 'inactive' : ''}`;
            itemElement.innerHTML = `
                <img src="${item.imageDataUrl || ''}" alt="${item.name}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjZjhmOWZhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiM2NjdlZWEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4='">
                <div class="menu-list-item-info">
                    <div class="menu-list-item-name">${item.name}</div>
                    <div class="menu-list-item-price">₹${(item.pricePaise / 100).toFixed(2)}</div>
                    <div class="menu-list-item-status">${item.isActive ? 'Active' : 'Inactive'}</div>
                </div>
                <div class="menu-list-item-actions">
                    <button class="btn btn-primary" onclick="Menu.editItem('${item.id}')">Edit</button>
                    <button class="btn btn-danger" onclick="Menu.deleteItem('${item.id}')">Delete</button>
                </div>
            `;
            menuList.appendChild(itemElement);
        });
    },
    
    setupManageHandlers() {
        const addBtn = document.getElementById('add-item-btn');
        const modal = document.getElementById('item-modal');
        const form = document.getElementById('item-form');
        const cancelBtn = document.getElementById('cancel-form-btn');
        const closeBtn = modal?.querySelector('.close');
        const imageInput = document.getElementById('item-image');
        const imageUrlInput = document.getElementById('item-image-url');
        const imagePreview = document.getElementById('image-preview');
        
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                this.openItemModal();
            });
        }
        
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveItem();
            });
        }
        
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                this.closeItemModal();
            });
        }
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeItemModal();
            });
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeItemModal();
                }
            });
        }
        
        if (imageInput) {
            imageInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        if (imagePreview) {
                            imagePreview.innerHTML = `<img src="${event.target.result}" alt="Preview">`;
                        }
                    };
                    reader.readAsDataURL(file);
                }
            });
        }

        if (imageUrlInput) {
            imageUrlInput.addEventListener('input', (e) => {
                const url = e.target.value.trim();
                if (url) {
                    if (imagePreview) {
                        imagePreview.innerHTML = `<img src="${url}" alt="Preview" onerror="this.style.display='none'">`;
                    }
                }
            });
        }
    },
    
    openItemModal(itemId = null) {
        const modal = document.getElementById('item-modal');
        const form = document.getElementById('item-form');
        const title = document.getElementById('modal-title');
        const imagePreview = document.getElementById('image-preview');
        const imageUrlInput = document.getElementById('item-image-url');
        
        if (!modal || !form) return;
        
        form.reset();
        if (imagePreview) imagePreview.innerHTML = '';
        
        if (itemId) {
            const item = Storage.getMenu().find(i => i.id === itemId);
            if (item) {
                document.getElementById('item-id').value = item.id;
                document.getElementById('item-name').value = item.name;
                document.getElementById('item-price').value = (item.pricePaise / 100).toFixed(2);
                document.getElementById('item-active').checked = item.isActive;
                if (item.imageDataUrl && imagePreview) {
                    imagePreview.innerHTML = `<img src="${item.imageDataUrl}" alt="Preview">`;
                }
                if (imageUrlInput) {
                    const isHttp = /^https?:\/\//i.test(item.imageDataUrl || '');
                    imageUrlInput.value = isHttp ? item.imageDataUrl : '';
                }
                if (title) title.textContent = 'Edit Menu Item';
            }
        } else {
            document.getElementById('item-id').value = '';
            if (title) title.textContent = 'Add Menu Item';
        }
        
        modal.classList.add('show');
    },
    
    closeItemModal() {
        const modal = document.getElementById('item-modal');
        if (modal) {
            modal.classList.remove('show');
        }
    },
    
    saveItem() {
        const itemId = document.getElementById('item-id').value;
        const name = document.getElementById('item-name').value.trim();
        const price = parseFloat(document.getElementById('item-price').value);
        const active = document.getElementById('item-active').checked;
        const imageInput = document.getElementById('item-image');
        const imageUrlInput = document.getElementById('item-image-url');
        const imagePreview = document.getElementById('image-preview');
        
        if (!name || isNaN(price) || price < 0) {
            alert('Please fill in all required fields with valid values.');
            return;
        }
        
        const menu = Storage.getMenu();
        let imageDataUrl = '';
        const imageUrlVal = imageUrlInput ? imageUrlInput.value.trim() : '';
        
        // Priority: URL field, then preview/file, else keep existing
        if (imageUrlVal) {
            imageDataUrl = imageUrlVal;
        } else if (imagePreview && imagePreview.querySelector('img')) {
            imageDataUrl = imagePreview.querySelector('img').src;
        } else if (imageInput && imageInput.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                imageDataUrl = event.target.result;
                this.saveItemWithImage(itemId, name, price, active, imageDataUrl, menu);
            };
            reader.readAsDataURL(imageInput.files[0]);
            return;
        } else if (itemId) {
            // Keep existing image if editing and no new image selected
            const existingItem = menu.find(i => i.id === itemId);
            if (existingItem) {
                imageDataUrl = existingItem.imageDataUrl;
            }
        }
        
        this.saveItemWithImage(itemId, name, price, active, imageDataUrl, menu);
    },
    
    saveItemWithImage(itemId, name, price, active, imageDataUrl, menu) {
        if (itemId) {
            // Edit existing
            const index = menu.findIndex(i => i.id === itemId);
            if (index !== -1) {
                menu[index] = {
                    ...menu[index],
                    name,
                    pricePaise: Math.round(price * 100),
                    isActive: active,
                    imageDataUrl
                };
            }
        } else {
            // Add new
            const newId = Date.now().toString();
            menu.push({
                id: newId,
                name,
                pricePaise: Math.round(price * 100),
                imageDataUrl,
                isActive: active,
                createdAt: Date.now()
            });
        }
        
        Storage.saveMenu(menu);
        this.renderManageList();
        this.closeItemModal();
    },
    
    editItem(itemId) {
        this.openItemModal(itemId);
    },
    
    deleteItem(itemId) {
        if (!confirm('Are you sure you want to delete this item?')) {
            return;
        }
        
        const menu = Storage.getMenu().filter(item => item.id !== itemId);
        Storage.saveMenu(menu);
        this.renderManageList();
    }
};


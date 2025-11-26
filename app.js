// Smart Pantry Buddy - Core Application Logic

class PantryManager {
    constructor() {
        this.items = this.loadItems();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.render();
        this.checkExpiryAlerts();
        this.updateStats();
        this.initHeroSlideshow();
        
        // Set minimum date to today
        document.getElementById('expiryDate').min = new Date().toISOString().split('T')[0];
    }

    initHeroSlideshow() {
        let currentSlide = 0;
        const slides = document.querySelectorAll('.hero-slide');
        const dots = document.querySelectorAll('.dot');
        
        const showSlide = (index) => {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            slides[index].classList.add('active');
            dots[index].classList.add('active');
        };

        // Auto advance slides
        setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }, 5000);

        // Dot navigation
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                currentSlide = parseInt(dot.dataset.slide);
                showSlide(currentSlide);
            });
        });
    }

    updateStats() {
        const total = this.items.length;
        const expiring = this.items.filter(item => {
            const days = this.getDaysUntilExpiry(item.expiryDate);
            return days >= 0 && days <= 5;
        }).length;
        const fresh = this.items.filter(item => {
            const days = this.getDaysUntilExpiry(item.expiryDate);
            return days > 5;
        }).length;

        document.getElementById('totalItems').textContent = total;
        document.getElementById('expiringCount').textContent = expiring;
        document.getElementById('freshCount').textContent = fresh;
    }

    setupEventListeners() {
        document.getElementById('addItemForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addItem();
        });

        document.getElementById('getRecipesBtn').addEventListener('click', () => {
            this.fetchRecipes();
        });

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filterItems(e.target.dataset.filter);
            });
        });
    }

    addItem() {
        const name = document.getElementById('itemName').value.trim();
        const expiryDate = document.getElementById('expiryDate').value;
        const category = document.getElementById('category').value;

        if (!name || !expiryDate) return;

        const item = {
            id: Date.now(),
            name,
            expiryDate,
            category,
            addedDate: new Date().toISOString()
        };

        this.items.push(item);
        this.saveItems();
        this.render();
        this.checkExpiryAlerts();
        this.updateStats();

        // Reset form
        document.getElementById('addItemForm').reset();
        
        // Show success feedback
        this.showNotification(`✓ ${name} added to pantry!`);
    }

    deleteItem(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.saveItems();
        this.render();
        this.checkExpiryAlerts();
        this.updateStats();
    }

    getDaysUntilExpiry(expiryDate) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const expiry = new Date(expiryDate);
        expiry.setHours(0, 0, 0, 0);
        const diffTime = expiry - today;
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }

    getExpiryStatus(days) {
        if (days < 0) return 'expired';
        if (days <= 2) return 'critical';
        if (days <= 5) return 'warning';
        return 'fresh';
    }

    checkExpiryAlerts() {
        const alertsList = document.getElementById('alertsList');
        const expiringItems = this.items.filter(item => {
            const days = this.getDaysUntilExpiry(item.expiryDate);
            return days >= 0 && days <= 5;
        }).sort((a, b) => {
            return this.getDaysUntilExpiry(a.expiryDate) - this.getDaysUntilExpiry(b.expiryDate);
        });

        if (expiringItems.length === 0) {
            alertsList.innerHTML = '<div class="empty-state">No items expiring soon. You\'re all set! 🎉</div>';
            return;
        }

        alertsList.innerHTML = expiringItems.map(item => {
            const days = this.getDaysUntilExpiry(item.expiryDate);
            const status = this.getExpiryStatus(days);
            const alertClass = status === 'critical' ? 'alert-critical' : 'alert-warning';
            const message = days === 0 ? 'Expires today!' : days === 1 ? 'Expires tomorrow!' : `Expires in ${days} days`;

            return `
                <div class="alert-item ${alertClass}">
                    <div>
                        <strong>${item.name}</strong> - ${message}
                    </div>
                    <span>${item.category}</span>
                </div>
            `;
        }).join('');
    }

    filterItems(filter) {
        const items = document.querySelectorAll('.inventory-item');
        items.forEach(item => {
            const status = item.dataset.status;
            if (filter === 'all') {
                item.style.display = 'flex';
            } else if (filter === 'expiring') {
                item.style.display = (status === 'critical' || status === 'warning') ? 'flex' : 'none';
            } else if (filter === 'fresh') {
                item.style.display = status === 'fresh' ? 'flex' : 'none';
            }
        });
    }

    render() {
        const inventoryList = document.getElementById('inventoryList');
        
        if (this.items.length === 0) {
            inventoryList.innerHTML = '<div class="empty-state">Your pantry is empty. Add some items to get started! 🛒</div>';
            return;
        }

        // Sort by expiry date
        const sortedItems = [...this.items].sort((a, b) => {
            return new Date(a.expiryDate) - new Date(b.expiryDate);
        });

        inventoryList.innerHTML = sortedItems.map(item => {
            const days = this.getDaysUntilExpiry(item.expiryDate);
            const status = this.getExpiryStatus(days);
            
            let daysText = '';
            if (days < 0) {
                daysText = `Expired ${Math.abs(days)} days ago`;
            } else if (days === 0) {
                daysText = 'Expires today';
            } else if (days === 1) {
                daysText = 'Expires tomorrow';
            } else {
                daysText = `${days} days left`;
            }

            return `
                <div class="inventory-item" data-status="${status}">
                    <div class="item-info">
                        <div class="item-name">${item.name}</div>
                        <div class="item-details">
                            <span class="item-category">${item.category}</span>
                            <span class="item-expiry">Expires: ${new Date(item.expiryDate).toLocaleDateString()}</span>
                        </div>
                    </div>
                    <div style="display: flex; align-items: center;">
                        <span class="days-left ${status}">${daysText}</span>
                        <button class="btn-delete" onclick="pantryManager.deleteItem(${item.id})">Remove</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    async fetchRecipes() {
        const expiringItems = this.items.filter(item => {
            const days = this.getDaysUntilExpiry(item.expiryDate);
            return days >= 0 && days <= 7;
        });

        if (expiringItems.length === 0) {
            document.getElementById('recipesList').innerHTML = '<div class="empty-state">Add some items to get recipe suggestions!</div>';
            return;
        }

        const ingredients = expiringItems.map(item => item.name).join(',');
        document.getElementById('recipesList').innerHTML = '<div class="empty-state">Loading recipes... 🔍</div>';

        try {
            const recipes = await RecipeAPI.searchByIngredients(ingredients);
            this.displayRecipes(recipes);
        } catch (error) {
            document.getElementById('recipesList').innerHTML = '<div class="empty-state">Could not load recipes. Try again later.</div>';
        }
    }

    displayRecipes(recipes) {
        const recipesList = document.getElementById('recipesList');
        
        if (!recipes || recipes.length === 0) {
            recipesList.innerHTML = '<div class="empty-state">No recipes found. Try adding more items!</div>';
            return;
        }

        recipesList.innerHTML = recipes.slice(0, 6).map(recipe => `
            <div class="recipe-card">
                <div class="recipe-title">${recipe.title}</div>
                <div class="recipe-ingredients">Uses: ${recipe.usedIngredientCount} of your ingredients</div>
                <div style="margin-top: 10px;">
                    <a href="https://spoonacular.com/recipes/${recipe.title.replace(/\s+/g, '-').toLowerCase()}-${recipe.id}" 
                       target="_blank" 
                       style="color: #667eea; text-decoration: none; font-weight: 500;">
                        View Recipe →
                    </a>
                </div>
            </div>
        `).join('');
    }

    showNotification(message) {
        // Simple notification (can be enhanced with toast library)
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #48bb78;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }

    saveItems() {
        localStorage.setItem('pantryItems', JSON.stringify(this.items));
    }

    loadItems() {
        const stored = localStorage.getItem('pantryItems');
        return stored ? JSON.parse(stored) : [];
    }
}

// Initialize app
const pantryManager = new PantryManager();

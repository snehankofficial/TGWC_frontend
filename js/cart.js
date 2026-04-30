// Cart Management Module
const cart = {
  getItems: function() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  },

  getTotal: function() {
    const items = this.getItems();
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  addItem: function(item) {
    let items = this.getItems();
    const existing = items.find(p => p.productId === item.productId);
    
    if (existing) {
      existing.quantity += item.quantity || 1;
    } else {
      items.push(item);
    }
    
    localStorage.setItem("cart", JSON.stringify(items));
  },

  clearCart: function() {
    localStorage.removeItem("cart");
  },

  removeItem: function(productId) {
    let items = this.getItems();
    items = items.filter(p => p.productId !== productId);
    localStorage.setItem("cart", JSON.stringify(items));
  }
};

// Make available globally
window.cart = cart;

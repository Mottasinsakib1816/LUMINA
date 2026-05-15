// ===== LUMINA CART SYSTEM =====
const LuminaCart = {
  items: JSON.parse(localStorage.getItem('lumina-cart') || '[]'),

  save() { localStorage.setItem('lumina-cart', JSON.stringify(this.items)); this.updateUI(); },

  add(product) {
    const existing = this.items.find(i => i.id === product.id);
    if (existing) { existing.qty++; } else { this.items.push({ ...product, qty: 1 }); }
    this.save(); this.showNotification(product.name + ' added to cart');
  },

  remove(id) { this.items = this.items.filter(i => i.id !== id); this.save(); },

  updateQty(id, delta) {
    const item = this.items.find(i => i.id === id);
    if (item) { item.qty = Math.max(1, item.qty + delta); this.save(); }
  },

  getTotal() { return this.items.reduce((sum, i) => sum + i.price * i.qty, 0); },
  getCount() { return this.items.reduce((sum, i) => sum + i.qty, 0); },

  updateUI() {
    // Update cart count badges
    document.querySelectorAll('#cart-count').forEach(el => {
      const count = this.getCount();
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });

    // Update cart drawer
    const cartItems = document.getElementById('cart-items');
    const cartFooter = document.getElementById('cart-footer');
    const cartSubtotal = document.getElementById('cart-subtotal');

    if (!cartItems) return;

    if (this.items.length === 0) {
      cartItems.innerHTML = '<div class="cart-empty"><p class="body-md">Your cart is empty</p><a href="products.html" class="btn btn-ghost">Explore Menu</a></div>';
      if (cartFooter) cartFooter.style.display = 'none';
    } else {
      cartItems.innerHTML = this.items.map(item => `
        <div class="cart-item">
          <div class="cart-item-img"><img src="${item.image}" alt="${item.name}"></div>
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <span class="label-caps">${item.category || ''}</span>
            <p class="price">$${item.price.toFixed(2)}</p>
            <div class="cart-item-actions">
              <button class="qty-btn" onclick="LuminaCart.updateQty('${item.id}',-1)">−</button>
              <span>${item.qty}</span>
              <button class="qty-btn" onclick="LuminaCart.updateQty('${item.id}',1)">+</button>
              <button class="cart-item-remove" onclick="LuminaCart.remove('${item.id}')">REMOVE</button>
            </div>
          </div>
        </div>
      `).join('');
      if (cartFooter) cartFooter.style.display = 'block';
      if (cartSubtotal) cartSubtotal.textContent = '$' + this.getTotal().toFixed(2);
    }
  },

  showNotification(msg) {
    const n = document.createElement('div');
    n.className = 'cart-notification';
    n.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> ${msg}`;
    Object.assign(n.style, {
      position:'fixed', bottom:'24px', right:'24px', background:'#2a2a2a',
      color:'#f2ca50', padding:'14px 24px', borderRadius:'4px',
      border:'1px solid #4d4635', fontFamily:"'Manrope', sans-serif", fontSize:'14px',
      fontWeight:'500', zIndex:'3000', display:'flex', alignItems:'center', gap:'8px',
      transform:'translateY(20px)', opacity:'0', transition:'all 0.3s ease'
    });
    document.body.appendChild(n);
    requestAnimationFrame(() => { n.style.transform = 'translateY(0)'; n.style.opacity = '1'; });
    setTimeout(() => { n.style.transform = 'translateY(20px)'; n.style.opacity = '0'; setTimeout(() => n.remove(), 300); }, 2500);
  },

  toggleDrawer(open) {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer) drawer.classList.toggle('active', open);
    if (overlay) overlay.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  },

  init() {
    this.updateUI();
    const toggle = document.getElementById('cart-toggle');
    const close = document.getElementById('cart-close');
    const overlay = document.getElementById('cart-overlay');
    if (toggle) toggle.addEventListener('click', () => this.toggleDrawer(true));
    if (close) close.addEventListener('click', () => this.toggleDrawer(false));
    if (overlay) overlay.addEventListener('click', () => this.toggleDrawer(false));
  }
};

document.addEventListener('DOMContentLoaded', () => LuminaCart.init());


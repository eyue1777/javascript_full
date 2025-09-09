document.addEventListener('DOMContentLoaded', () => {

  /* ------------------ UTILITY FUNCTIONS ------------------ */
  const openModal = modal => modal && (modal.style.display='block', modal.setAttribute('aria-hidden','false'));
  const closeModal = modal => modal && (modal.style.display='none', modal.setAttribute('aria-hidden','true'));
  const clickOutsideClose = modal => window.addEventListener('click', e => e.target === modal && closeModal(modal));
  const escClose = modal => window.addEventListener('keydown', e => e.key === 'Escape' && closeModal(modal));

  /* ------------------ FORM VALIDATION ------------------ */
  function validateForm(form){
    let valid = true;
    form.querySelectorAll('input').forEach(input => {
      input.style.borderColor = '#ccc';
      if(!input.value.trim()){ 
        valid = false; 
        input.style.borderColor = 'red'; 
      } else if(input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())){ 
        valid = false; 
        input.style.borderColor = 'red'; 
      } else if(input.type === 'password' && input.value.length < 6){ 
        valid = false; 
        input.style.borderColor = 'red'; 
      }
    });
    return valid;
  }

  document.querySelectorAll('#login-form,#register-form,.product-form,#checkout-form').forEach(f => {
    f?.addEventListener('submit', e => {
      e.preventDefault();
      if(!validateForm(f)){
        alert('Please fill all fields correctly.');
        return;
      }

      if(!f.classList.contains('product-form') && f.id !== 'checkout-form'){ 
        alert('Form submitted successfully!'); 
        f.reset(); 
        if(f.id === 'login-form') closeModal(document.getElementById('login-modal'));
        else closeModal(f.closest('.modal'));
      }
    });
  });

  /* ------------------ LOGIN / REGISTER MODALS ------------------ */
  const loginBtn = document.getElementById('login-btn');
  const loginModal = document.getElementById('login-modal');
  const loginClose = loginModal?.querySelector('.close');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const showRegister = document.getElementById('show-register');
  const showLogin = document.getElementById('show-login');

  const showLoginPanel = () => { loginForm && registerForm && (loginForm.style.display='block', registerForm.style.display='none'); };
  const showRegisterPanel = () => { loginForm && registerForm && (loginForm.style.display='none', registerForm.style.display='block'); };

  loginBtn?.addEventListener('click', e => { e.preventDefault(); showLoginPanel(); openModal(loginModal); });
  loginClose?.addEventListener('click', () => closeModal(loginModal));
  showRegister?.addEventListener('click', e => { e.preventDefault(); showRegisterPanel(); });
  showLogin?.addEventListener('click', e => { e.preventDefault(); showLoginPanel(); });

  clickOutsideClose(loginModal);
  escClose(loginModal);
  showLoginPanel();

  /* ------------------ FOOTER MODALS ------------------ */
  const footerSections = Array.from(document.querySelectorAll('footer .footer-section'));
  const helpSection = footerSections.find(s => s.querySelector('h3')?.textContent.trim().toLowerCase() === 'help') || footerSections[1];
  const otherSection = footerSections.find(s => s.querySelector('h3')?.textContent.trim().toLowerCase() === 'other') || footerSections[2];
  const helpModal = document.getElementById('help-modal');
  const otherModal = document.getElementById('other-modal');
  const helpTitle = document.getElementById('help-title');
  const helpBody = document.getElementById('help-body');
  const otherTitle = document.getElementById('other-title');
  const otherBody = document.getElementById('other-body');
  const helpClose = helpModal?.querySelector('.close');
  const otherClose = otherModal?.querySelector('.close');

  helpClose?.addEventListener('click', () => closeModal(helpModal));
  otherClose?.addEventListener('click', () => closeModal(otherModal));
  clickOutsideClose(helpModal); clickOutsideClose(otherModal);
  escClose(helpModal); escClose(otherModal);

  const helpMap = [
    {match:'faq', title:'FAQ', body:'<p>FAQ answers.</p>'},
    {match:'customer', title:'Customer Service', body:'<p>Email support@kurbetleather.com</p>'},
    {match:'guide', title:'How To Guides', body:'<p>Leather care guides.</p>'},
    {match:'contact', title:'Contact Us', body:'<p><a href="Contact.html#contact">Contact page</a></p>'}
  ];
  const otherMap = [
    {match:'privacy', title:'Privacy Policy', body:'<p>Privacy details.</p>'},
    {match:'sitemap', title:'Site Map', body:'<p>Site overview.</p>'},
    {match:'subscription', title:'Subscriptions', body:'<p>Newsletter management.</p>'}
  ];

  const pickContent = (anchor, map) => {
    const t = (anchor.textContent || '').toLowerCase();
    const h = (anchor.getAttribute('href') || '').toLowerCase();
    for(const item of map) if((t+' '+h).includes(item.match)) return item;
    return {title: anchor.textContent || 'Info', body:'<p>Info coming soon.</p>'};
  };

  const attachLinksToModal = (section, modal, titleEl, bodyEl, map) => {
    section?.querySelectorAll('a').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const c = pickContent(a, map);
      titleEl && (titleEl.textContent = c.title);
      bodyEl && (bodyEl.innerHTML = c.body);
      openModal(modal);
    }));
  };

  attachLinksToModal(helpSection, helpModal, helpTitle, helpBody, helpMap);
  attachLinksToModal(otherSection, otherModal, otherTitle, otherBody, otherMap);

  /* ------------------ CART FUNCTION ------------------ */
  const cartContainer = document.querySelector('.cart-items');
  function renderCart(){
    if(!cartContainer) return;
    cartContainer.innerHTML = '';
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let subtotal = 0;

    cart.forEach((item,index) => {
      const itemSubtotal = item.price * item.quantity; 
      subtotal += itemSubtotal;

      const div = document.createElement('div'); 
      div.className = 'cart-item';
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-img">
        <div class="cart-info">
          <h3>${item.name}</h3>
          <p>Price: ${item.price} birr</p>
          <p>Color: ${item.color}</p>
          <p>Quantity: <input type="number" class="qty-input" value="${item.quantity}" min="1" data-index="${index}"></p>
          <p class="item-subtotal">Subtotal: ${itemSubtotal} birr</p>
          <button class="remove-btn" data-index="${index}">Remove</button>
        </div>`;
      cartContainer.appendChild(div);
    });

    const shipping = 200;
    const tax = subtotal * 0.15;
    const total = subtotal + shipping + tax;

    document.getElementById('Subtotal').textContent = `Subtotal: ${subtotal.toFixed(2)} birr`;
    document.getElementById('Shipping').textContent = `Shipping: ${shipping.toFixed(2)} birr`;
    document.getElementById('tax').textContent = `Tax: ${tax.toFixed(2)} birr`;
    document.getElementById('total').textContent = `Total: ${total.toFixed(2)} birr`;

    cartContainer.querySelectorAll('.remove-btn').forEach(btn => btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index);
      cart.splice(idx,1);
      localStorage.setItem('cart', JSON.stringify(cart));
      renderCart();
    }));

    cartContainer.querySelectorAll('.qty-input').forEach(input => input.addEventListener('change', () => {
      const idx = parseInt(input.dataset.index);
      const val = Math.max(1, parseInt(input.value));
      cart[idx].quantity = val;
      localStorage.setItem('cart', JSON.stringify(cart));
      renderCart();
    }));
  }

  renderCart(); // always available

  /* ------------------ PRODUCT LISTING ------------------ */
  const productsContainer = document.querySelector('.products-container');
  if(productsContainer){
    const filters = {
      category: document.getElementById('category'),
      color: document.getElementById('color'),
      material: document.getElementById('material'),
      price: document.getElementById('price')
    };
    const resetBtn = document.getElementById('reset-filters');
    const loadMoreBtn = document.querySelector('.load-more-container .load-more');

    const products = [
      {name:"Leather Bag", category:"bags", color:"black", material:"fullgrain", priceRange:"midrange", img:"images/j2.jpg", price:2120},
      {name:"Leather Belt", category:"belts", color:"black", material:"topgrain", priceRange:"midrange", img:"images/beltprod.jpg", price:2330},
      {name:"Leather Wallet", category:"wallets", color:"brown", material:"topgrain", priceRange:"budget", img:"images/wall1.jpg", price:1120},
      {name:"Leather Bag", category:"bags", color:"tan", material:"topgrain", priceRange:"midrange", img:"images/j6.jpg", price:2920},
      {name:"Leather Wallet", category:"wallets", color:"black", material:"fullgrain", priceRange:"luxury", img:"images/wall2.jpg", price:3120},
      {name:"Leather Jacket", category:"jacket", color:"brown", material:"fullgrain", priceRange:"luxury", img:"images/kutapro.jpg", price:4120}
    ];

    const detailPages = {
      "images/j2.jpg":"product_detail.html",
      "images/beltprod.jpg":"product_detail2.html",
      "images/wall1.jpg":"product_detail3.html",
      "images/j4.jpg":"product_detail4.html",
      "images/kutapro.jpg":"product_detail5.html",
      "images/j6.jpg":"product_detail6.html",
      "images/wall2.jpg":"product_detail7.html",
      "images/newprod1.jpg":"product_detail8.html",
      "images/newprod2.jpg":"product_detail9.html"
    };

    let productsPerPage = 6, currentIndex = 0, currentFiltered = [...products];

    const displayProductsBatch = (reset=false) => {
      if(reset){ productsContainer.innerHTML=''; currentIndex=0; }
      const batch = currentFiltered.slice(currentIndex, currentIndex + productsPerPage);
      batch.forEach(p => {
        const card = document.createElement('div'); card.className='card';
        card.innerHTML = `
          <a href="${detailPages[p.img]||'product_detail.html'}">
            <img src="${p.img}" alt="${p.name}">
          </a>
          <div class="card-content">
            <h3>${p.name}</h3>
            <p>${p.price} birr</p>
            <button class="buynow">Add to Cart</button>
          </div>`;
        productsContainer.appendChild(card);

        card.querySelector('.buynow').addEventListener('click', () => {
          const cart = JSON.parse(localStorage.getItem('cart')) || [];
          cart.push({name: p.name, image: p.img, price: p.price, color:'default', material:'default', quantity:1});
          localStorage.setItem('cart', JSON.stringify(cart));
          renderCart();
          alert(`${p.name} added to cart!`);
        });
      });

      currentIndex += batch.length;
      loadMoreBtn.style.display = (currentIndex < currentFiltered.length) ? 'block' : 'none';
    };

    displayProductsBatch(true);

    Object.values(filters).forEach(f => f?.addEventListener('change', () => {
      currentFiltered = products.filter(p =>
        (!filters.category.value || p.category === filters.category.value) &&
        (!filters.color.value || p.color === filters.color.value) &&
        (!filters.material.value || p.material === filters.material.value) &&
        (!filters.price.value || p.priceRange === filters.price.value)
      );
      displayProductsBatch(true);
    }));

    resetBtn?.addEventListener('click', () => {
      Object.values(filters).forEach(f => f.value=''); 
      currentFiltered = [...products]; 
      displayProductsBatch(true); 
    });

    loadMoreBtn?.addEventListener('click', () => displayProductsBatch());
  }
/* ------------------ PRODUCT DETAIL PAGE ------------------ */
const productForm = document.querySelector('.product-form');
if(productForm){
    const productName = document.querySelector('.product-info h1')?.textContent || 'Product';
    const productImage = document.querySelector('.product-image img')?.src;
    const productPrice = parseInt(document.querySelector('.product-info .price')?.textContent.replace(/[^\d]/g,'')) || 0;
    const quantityInput = document.getElementById('quantity');
    const colorSelect = document.getElementById('color');
    const materialSelect = document.getElementById('material');

    document.getElementById('increment')?.addEventListener('click', () => quantityInput.value = parseInt(quantityInput.value||1)+1);
    document.getElementById('decrement')?.addEventListener('click', () => quantityInput.value = Math.max(1, parseInt(quantityInput.value||1)-1));

    /* --- STAR RATING --- */
    const stars = document.querySelectorAll('.rating .star');
    const ratingDisplay = document.getElementById('rating-value'); 
    let selectedRating = parseInt(localStorage.getItem(`rating_${productName}`)) || 0;
    stars.forEach(star => star.classList.toggle('selected', parseInt(star.dataset.value) <= selectedRating));
    if(ratingDisplay) ratingDisplay.textContent = `Rating: ${selectedRating}`;
    stars.forEach(star => {
        star.addEventListener('click', () => {
            selectedRating = parseInt(star.dataset.value);
            stars.forEach(s => s.classList.toggle('selected', parseInt(s.dataset.value) <= selectedRating));
            if(ratingDisplay) ratingDisplay.textContent = `Rating: ${selectedRating}`;
            localStorage.setItem(`rating_${productName}`, selectedRating);
        });
        star.addEventListener('mouseover', () => stars.forEach(s => s.classList.toggle('hovered', parseInt(s.dataset.value) <= parseInt(star.dataset.value))));
        star.addEventListener('mouseout', () => stars.forEach(s => s.classList.remove('hovered')));
    });

    /* --- ADD TO CART --- */
    const detailAddBtn = productForm.querySelector('button[type="submit"], .add-to-cart');
    detailAddBtn?.addEventListener('click', e => {
        e.preventDefault();
        const quantity = parseInt(quantityInput.value || 1);
        const color = document.getElementById('color')?.value || 'default';
        const material = document.getElementById('material')?.value || 'default';
       
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push({name: productName,
           image: productImage,
           price: productPrice, 
           quantity,
           color,
           material});
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        
         window.location.href = "cart.html";
    });

    /* --- FAVORITE BUTTON --- */
    function initFavorite(productName){
    const favoriteBtn = document.querySelector('.product-info .favorite-btn');
    if(!favoriteBtn) return;

    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    if (favorites.includes(productName)) favoriteBtn.classList.add('favorite');

    favoriteBtn.addEventListener('click', () => {
        favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        if (favorites.includes(productName)) {
            favorites = favorites.filter(f => f !== productName);
            favoriteBtn.classList.remove('favorite');
        } else {
            favorites.push(productName);
            favoriteBtn.classList.add('favorite');
        }
        localStorage.setItem('favorites', JSON.stringify(favorites));
    });
}

// Then call:
initFavorite(productName);


}


  /* ------------------ ORDER SUMMARY PAGE ------------------ */
  const orderContainer = document.querySelector('.order-items-container');
  if(orderContainer){
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let subtotal = 0;
    const shipping = 200;
    orderContainer.innerHTML = '';
    cart.forEach(item => {
      const itemSubtotal = item.price * item.quantity;
      subtotal += itemSubtotal;
      const div = document.createElement('div');
      div.className = 'order-item';
      div.innerHTML = `<p>${item.name} (${item.color}, ${item.material}) x ${item.quantity} - ${itemSubtotal} birr</p>`;
      orderContainer.appendChild(div);
    });
    const tax = subtotal * 0.15;
    const total = subtotal + shipping + tax;
    document.getElementById('Subtotal').textContent = `Subtotal: ${subtotal.toFixed(2)} birr`;
    document.getElementById('Shipping').textContent = `Shipping: ${shipping.toFixed(2)} birr`;
    document.getElementById('tax').textContent = `Tax: ${tax.toFixed(2)} birr`;
    document.getElementById('total').textContent = `Total: ${total.toFixed(2)} birr`;
    localStorage.setItem('cartTotal', total.toFixed(2));
  }
     
const paymentSelect = document.getElementById('payment');
const cardFields = document.querySelector('.card-fields');

if (paymentSelect && cardFields) {
  paymentSelect.addEventListener('change', () => {
    if (paymentSelect.value === 'Card') {
      cardFields.style.display = 'block';
    } else {
      cardFields.style.display = 'none';
    }
  });

  // Run once on page load (in case "Card" is pre-selected)
  if (paymentSelect.value === 'Card') {
    cardFields.style.display = 'block';
  } else {
    cardFields.style.display = 'none';
  }
}

});

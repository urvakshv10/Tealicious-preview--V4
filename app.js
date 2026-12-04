    const CATEGORIES = [
      { id: 'chai', name: 'Chai & Coolers' },
      { id: 'bites', name: 'Bakes & Bites' }
    ];

    let MENU = [
      {
        id: 'c1', cat: 'chai', name: 'Cutting Chai',
        desc: 'Assam CTC brewed with crushed ginger and green cardamom.',
        price: 45, img: './assets/saffron_chai_1789566212835.jpg',
        customizable: true, badge: 'Bestseller',
        prefs: ['Regular Sugar', 'Less Sugar', 'No Sugar'],
        customizationGroups: [
          {
            id: 'sugar_level', name: 'Sugar Level', type: 'single', required: true,
            options: [
              { name: 'Regular Sugar', price: 0, default: true },
              { name: 'Less Sugar', price: 0 },
              { name: 'No Sugar', price: 0 },
              { name: 'Organic Jaggery (Gur)', price: 5 }
            ]
          },
          {
            id: 'serving_cup', name: 'Serving Cup', type: 'single', required: true,
            options: [
              { name: 'Cutting Glass', price: 0, default: true },
              { name: 'Kulhad (Clay Cup)', price: 10 },
              { name: 'Thermal Flask (500ml)', price: 40 }
            ]
          },
          {
            id: 'flavor_infusion', name: 'Flavor Infusion', type: 'single', required: false,
            options: [
              { name: 'Fresh Elaichi (Cardamom)', price: 0, default: true },
              { name: 'Crushed Adrak (Ginger)', price: 0 },
              { name: 'Bombay Masala Kadak', price: 5 },
              { name: 'Plain / No Spice', price: 0 }
            ]
          }
        ]
      },
      {
        id: 'c2', cat: 'chai', name: 'Irani Special Chai',
        desc: 'Slow-simmered milk chai brewed with aromatic spices.',
        price: 40, img: './assets/irani_chai_1789566113162.jpg',
        customizable: true, badge: 'Chefs special',
        prefs: ['Regular Sugar', 'Less Sugar', 'No Sugar', 'Jaggery'],
        customizationGroups: [
          {
            id: 'sugar', name: 'Sugar Level', type: 'single', required: true,
            options: [
              { name: 'Regular Sugar', price: 0, default: true },
              { name: 'Less Sugar', price: 0 },
              { name: 'No Sugar', price: 0 },
              { name: 'Organic Jaggery', price: 5 }
            ]
          },
          {
            id: 'glass', name: 'Serving Cup', type: 'single', required: true,
            options: [
              { name: 'Cutting Glass', price: 0, default: true },
              { name: 'Kulhad (Clay Cup)', price: 10 },
              { name: 'Thermal Flask (500ml)', price: 40 }
            ]
          },
          {
            id: 'spice', name: 'Flavor Infusion', type: 'single', required: false,
            options: [
              { name: 'Irani Saffron Masala', price: 5, default: true },
              { name: 'Cardamom (Elaichi)', price: 0 },
              { name: 'Plain Rich Brew', price: 0 }
            ]
          }
        ]
      },
      {
        id: 'c3', cat: 'chai', name: 'Lemon Iced Tea',
        desc: 'Chilled black tea infused with fresh lemon and mint.',
        price: 60, img: './assets/iced_tea_1789566267001.jpg',
        customizable: true, badge: '',
        prefs: ['Regular Sweet', 'Less Sweet', 'Unsweetened'],
        customizationGroups: [
          {
            id: 'sweetness', name: 'Sweetness Level', type: 'single', required: true,
            options: [
              { name: 'Regular Sweet', price: 0, default: true },
              { name: 'Less Sweet', price: 0 },
              { name: 'Unsweetened', price: 0 }
            ]
          },
          {
            id: 'serving', name: 'Serving Style', type: 'single', required: true,
            options: [
              { name: 'Chilled Tall Glass', price: 0, default: true },
              { name: 'Takeaway Sipper', price: 25 }
            ]
          },
          {
            id: 'addons', name: 'Garnish Add-ons', type: 'multiple', required: false,
            options: [
              { name: 'Extra Fresh Mint', price: 5 },
              { name: 'Extra Lime Wedge', price: 5 }
            ]
          }
        ]
      },
      {
        id: 'b1', cat: 'bites', name: 'Classic Bun Maska',
        desc: 'Salted churned butter melting inside warm Irani pav.',
        price: 60, img: './assets/bun_maska_1789566225841.jpg',
        customizable: true, badge: 'Popular',
        prefs: ['Soft Warm', 'Light Golden Toast', 'Extra Crispy Toast'],
        customizationGroups: [
          {
            id: 'toasting', name: 'Toasting Preference', type: 'single', required: true,
            options: [
              { name: 'Soft Warm Pav', price: 0, default: true },
              { name: 'Light Golden Toast', price: 0 },
              { name: 'Extra Crispy Toast', price: 0 }
            ]
          },
          {
            id: 'addons', name: 'Artisanal Add-ons', type: 'multiple', required: false,
            options: [
              { name: 'Extra Churned Butter', price: 15 },
              { name: 'Amul Cheese Slice', price: 20 }
            ]
          }
        ]
      },
      {
        id: 'b2', cat: 'bites', name: 'Jam & Maska Pav',
        desc: 'Mixed fruit jam and creamy butter on toasted pav.',
        price: 70, img: './assets/rose_cake_1789566250599.jpg',
        customizable: true, badge: '',
        prefs: ['Mixed Fruit Jam', 'Organic Strawberry Jam'],
        customizationGroups: [
          {
            id: 'jam', name: 'Jam Variety', type: 'single', required: true,
            options: [
              { name: 'Mixed Fruit Jam', price: 0, default: true },
              { name: 'Organic Strawberry Jam', price: 10 }
            ]
          },
          {
            id: 'addons', name: 'Artisanal Add-ons', type: 'multiple', required: false,
            options: [
              { name: 'Extra Churned Butter', price: 15 },
              { name: 'Amul Cheese Slice', price: 20 }
            ]
          }
        ]
      },
      {
        id: 'b3', cat: 'bites', name: 'Maska Pao Omelette',
        desc: 'Coriander tomato masala omelette in toasted butter pav.',
        price: 90, img: './assets/keema_samosa_1789566238777.jpg',
        customizable: true, badge: 'New',
        prefs: ['Mild', 'Medium', 'Spicy'],
        customizationGroups: [
          {
            id: 'spice_level', name: 'Spice Level', type: 'single', required: true,
            options: [
              { name: 'Mild (Mellow)', price: 0 },
              { name: 'Medium Masala', price: 0, default: true },
              { name: 'Kolhapuri Spicy', price: 0 }
            ]
          },
          {
            id: 'prep_style', name: 'Preparation Style', type: 'single', required: true,
            options: [
              { name: 'With Onion & Garlic', price: 0, default: true },
              { name: 'No Onion No Garlic (Jain)', price: 0 }
            ]
          },
          {
            id: 'addons', name: 'Chef Add-ons', type: 'multiple', required: false,
            options: [
              { name: 'Extra Churned Butter', price: 15 },
              { name: 'Amul Cheese Slice', price: 20 },
              { name: 'Spicy Thecha Chutney', price: 10 },
              { name: 'Extra Bakery Pav', price: 12 }
            ]
          }
        ]
      },
      {
        id: 'b4', cat: 'bites', name: 'Osmania Biscuit Trio',
        desc: 'Buttery sweet-and-savoury biscuits paired for hot chai.',
        price: 50, img: './assets/osmania_biscuits_1789566164228.jpg',
        customizable: true, badge: '',
        prefs: ['Trio (3 Pcs)', 'Tin of 10'],
        customizationGroups: [
          {
            id: 'pack_size', name: 'Pack Size', type: 'single', required: true,
            options: [
              { name: 'Trio (3 Biscuits)', price: 0, default: true },
              { name: 'Artisanal Tin of 10', price: 90 }
            ]
          },
          {
            id: 'packaging', name: 'Packaging', type: 'single', required: false,
            options: [
              { name: 'Standard Parchment', price: 0, default: true },
              { name: 'Royal Gift Box', price: 25 }
            ]
          }
        ]
      }
    ];

    window.TEALICIOUS_SOCIETIES = [
      { id: 'soc_1', name: 'Beaumonde', fee: 59 },
      { id: 'soc_2', name: 'Rustomjee Seasons', fee: 30 },
      { id: 'soc_3', name: 'Lodha Bellissimo', fee: 80 },
      { id: 'soc_4', name: 'Bandra West (General)', fee: 100 }
    ];

    const state = {
      cart: {},
      customizer: { itemId: null, selected: {}, qty: 1, editingCartKey: null },
      activeTab: '',
      orderFlowLocked: false,
      whatsappSent: false,
      selectedSlot: null,
      orderMethod: 'whatsapp',
      paymentMethod: null,
      paymentStatus: 'unpaid',
      cartSubtotal: 0,
      deliveryFee: 0,
      storeStatus: {
        isOpen: true,
        mode: 'accepting',
        statusText: 'Accepting Orders',
        closedNotice: 'Kitchen paused this weekend. Reopening next week!',
        preppingNotice: 'Kitchen is actively prepping fresh orders for delivery! New orders are paused.'
      },
      deliverySettings: { freeDeliveryThreshold: 0, defaultDeliveryFee: 50 },
      societies: window.TEALICIOUS_SOCIETIES
    };
    window.state = state;

    const HAS_HTTP_API = typeof window !== 'undefined'
      && (window.location.protocol === 'http:' || window.location.protocol === 'https:');

    // Set window.TEALICIOUS_ORDER_API_URL to your Supabase Edge Function URL to route orders there.
    const ORDER_API_URL = (typeof window !== 'undefined' && String(window.TEALICIOUS_ORDER_API_URL || '').trim()) || './api/orders';
    const USING_CUSTOM_ORDER_API = ORDER_API_URL !== './api/orders';

    function escapeHtml(val) {
      return String(val ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function formatBrandHtml(val) {
      return escapeHtml(val).replace(/&amp;/g, '<span class="clean-amp">&amp;</span>');
    }

    function safeImgUrl(url) {
      const clean = String(url ?? '').trim();
      if (/^(\.\/)?assets\/[a-zA-Z0-9_.\-\/]+\.(png|jpe?g|webp)$/i.test(clean)) return clean.startsWith('./') ? clean : './' + clean;
      if (/^(\.\/)?api\/media\/[a-zA-Z0-9_.\-]+\.(png|jpe?g|webp)$/i.test(clean)) return clean.startsWith('./') ? clean : './' + clean;
      if (/^\/assets\/[a-zA-Z0-9_.\-\/]+\.(png|jpe?g|webp)$/i.test(clean)) return clean;
      if (/^https:\/\/[a-zA-Z0-9.-]+\/.*$/i.test(clean) && !/[<>"'`]/.test(clean)) return clean;
      return './assets/logo_v3.png';
    }

    function showToast(msg, duration = 2600) {
      const toast = document.getElementById('tealicious-toast');
      if (!toast) return;
      if (window._toastTimer) clearTimeout(window._toastTimer);
      if (window._cartToastTl) {
        window._cartToastTl.kill();
        window._cartToastTl = null;
      }
      if (typeof gsap !== 'undefined') {
        gsap.killTweensOf(toast);
        gsap.set(toast, { clearProps: 'left,width,height,paddingLeft,paddingRight,x,y,xPercent,scale,overflow,transformOrigin,opacity,filter' });
      }
      toast.style.transition = '';
      toast.classList.remove('is-cart-toast');
      toast.textContent = msg;
      toast.classList.add('show');
      window._toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
    }
    window.showToast = showToast;

    function showAddedCartToast(item, qty = 1, summary = '') {
      const toast = document.getElementById('tealicious-toast');
      if (!toast || !item) return;
      const safeName = escapeHtml(item.name);
      const safeImg = escapeHtml(safeImgUrl(item.img));
      const cleanSummary = summary && summary !== 'Standard' ? escapeHtml(summary) : '';
      toast.classList.add('is-cart-toast');
      toast.innerHTML = `
        <div class="cart-toast-thumb-wrap">
          <img class="cart-toast-thumb" src="${safeImg}" alt="${safeName}" onerror="this.src='./assets/logo_v3.png'">
          <span class="cart-toast-check" aria-hidden="true">&#10003;</span>
        </div>
        <div class="cart-toast-copy">
          <span class="cart-toast-title">Added ${Number(qty) || 1}&times; ${safeName}</span>
          ${cleanSummary ? `<span class="cart-toast-sub">${cleanSummary}</span>` : ''}
        </div>
        <button type="button" class="cart-toast-cta" onclick="hideToastAndGoCart()">View Cart &rarr;</button>
      `;

      if (window._toastTimer) clearTimeout(window._toastTimer);
      if (window._cartToastTl) {
        window._cartToastTl.kill();
        window._cartToastTl = null;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || typeof gsap === 'undefined') {
        toast.classList.add('show');
        window._toastTimer = setTimeout(() => toast.classList.remove('show'), 3400);
        return;
      }

      const clearAllProps = 'left,width,height,paddingLeft,paddingRight,x,y,xPercent,scale,overflow,transformOrigin,opacity,filter';
      toast.style.transition = 'none';
      gsap.killTweensOf(toast);
      gsap.set(toast, { clearProps: clearAllProps });
      toast.classList.add('show');
      toast.offsetHeight;

      const rect = toast.getBoundingClientRect();
      const pillLeft = rect.left;
      const fullW = rect.width;
      const pillH = rect.height;
      const startW = pillH;
      const copyEl = toast.querySelector('.cart-toast-copy');
      const ctaEl = toast.querySelector('.cart-toast-cta');
      toast._cartMorphMetrics = { pillLeft, fullW, pillH, startW };

      if (copyEl) gsap.killTweensOf(copyEl);
      if (ctaEl) gsap.killTweensOf(ctaEl);

      // Beat 1: Start strictly in place as a clean circular badge at pillLeft
      gsap.set(toast, {
        left: pillLeft,
        xPercent: 0,
        x: 0,
        y: 0,
        width: startW,
        height: pillH,
        paddingLeft: 7,
        paddingRight: 7,
        scale: 0.72,
        opacity: 0,
        filter: 'blur(0px)',
        overflow: 'hidden',
        transformOrigin: `${startW / 2}px center`
      });
      if (copyEl) gsap.set(copyEl, { opacity: 0, x: -10, flexShrink: 0 });
      if (ctaEl) gsap.set(ctaEl, { opacity: 0, scale: 0.85, flexShrink: 0 });

      window._cartToastTl = gsap.timeline({
        onComplete: () => {
          window._cartToastTl = null;
          gsap.set(toast, { clearProps: clearAllProps });
          if (copyEl) gsap.set(copyEl, { clearProps: 'transform,opacity,flexShrink' });
          if (ctaEl) gsap.set(ctaEl, { clearProps: 'transform,opacity,flexShrink' });
        }
      })
        // Beat 1: Pop in place at exact left anchor
        .to(toast, { scale: 1, opacity: 1, duration: 0.22, ease: 'back.out(1.7)' }, 0)
        // Beat 2: Elongate smoothly rightward from that left spot
        .to(toast, { width: fullW, duration: 0.42, ease: 'expo.out' }, 0.2)
        .to(copyEl, { opacity: 1, x: 0, duration: 0.26, ease: 'power2.out' }, 0.26)
        .to(ctaEl, { opacity: 1, scale: 1, duration: 0.24, ease: 'back.out(1.5)' }, 0.36);

      window._toastTimer = setTimeout(() => hideCartToastWithReverseMorph(toast), 3400);
    }

    function hideCartToastWithReverseMorph(toast) {
      if (!toast || !toast.classList.contains('show')) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || typeof gsap === 'undefined' || !toast.classList.contains('is-cart-toast')) {
        toast.classList.remove('show');
        return;
      }

      if (window._cartToastTl) {
        window._cartToastTl.kill();
        window._cartToastTl = null;
      }

      const clearAllProps = 'left,width,height,paddingLeft,paddingRight,x,y,xPercent,scale,overflow,transformOrigin,opacity,filter';
      const rect = toast.getBoundingClientRect();
      const pillLeft = rect.left;
      const fullW = rect.width;
      const pillH = rect.height;
      const startW = pillH;
      const copyEl = toast.querySelector('.cart-toast-copy');
      const ctaEl = toast.querySelector('.cart-toast-cta');

      toast.style.transition = 'none';
      gsap.set(toast, {
        left: pillLeft,
        xPercent: 0,
        x: 0,
        y: 0,
        width: fullW,
        height: pillH,
        paddingLeft: 7,
        paddingRight: 7,
        scale: 1,
        opacity: 1,
        filter: 'blur(0px)',
        overflow: 'hidden',
        transformOrigin: `${startW / 2}px center`
      });

      if (copyEl) gsap.set(copyEl, { flexShrink: 0 });
      if (ctaEl) gsap.set(ctaEl, { flexShrink: 0 });

      window._cartToastTl = gsap.timeline({
        onComplete: () => {
          window._cartToastTl = null;
          toast.classList.remove('show');
          toast.style.transition = '';
          gsap.set(toast, { clearProps: clearAllProps });
          if (copyEl) gsap.set(copyEl, { clearProps: 'transform,opacity,flexShrink' });
          if (ctaEl) gsap.set(ctaEl, { clearProps: 'transform,opacity,flexShrink' });
        }
      });

      if (ctaEl) window._cartToastTl.to(ctaEl, { opacity: 0, scale: 0.85, duration: 0.14, ease: 'power2.in' }, 0);
      if (copyEl) window._cartToastTl.to(copyEl, { opacity: 0, x: -10, duration: 0.18, ease: 'power2.in' }, 0.02);

      // Beat 3: Compress back leftward to the exact same left spot, then Beat 4: disappear in place
      window._cartToastTl
        .to(toast, { width: startW, duration: 0.4, ease: 'expo.inOut' }, 0.08)
        .to(toast, { scale: 0.72, opacity: 0, filter: 'blur(8px)', duration: 0.26, ease: 'power2.in' }, 0.5);
    }

    window.hideToastAndGoCart = () => {
      const toast = document.getElementById('tealicious-toast');
      if (window._toastTimer) clearTimeout(window._toastTimer);
      if (window._cartToastTl) {
        window._cartToastTl.kill();
        window._cartToastTl = null;
      }
      if (toast) {
        toast.classList.remove('show');
        toast.style.transition = '';
        if (typeof gsap !== 'undefined') gsap.set(toast, { clearProps: 'left,width,height,paddingLeft,paddingRight,x,y,xPercent,scale,overflow,transformOrigin,opacity,filter' });
      }
      switchTab('cart');
    };

    function getStoreMode() {
      if (state.storeStatus && state.storeStatus.mode) return state.storeStatus.mode;
      if (state.storeStatus && state.storeStatus.isOpen === false) return 'closed';
      return 'accepting';
    }
    window.getStoreMode = getStoreMode;

    function updateStoreStatusBanner() {
      const dot = document.querySelector('.status-dot');
      const text = document.querySelector('.status-text');
      const banner = document.querySelector('.status-banner');
      if (!dot || !text) return;
      const mode = getStoreMode();
      if (mode === 'prepping') {
        dot.style.background = '#0284C7';
        dot.style.boxShadow = '0 0 0 3px rgba(2, 132, 199, 0.20)';
        text.innerText = (state.storeStatus && state.storeStatus.statusText) || 'Prepping Delivery';
        if (banner) banner.style.borderColor = '#0284C7';
      } else if (mode === 'closed') {
        dot.style.background = '#D97706';
        dot.style.boxShadow = '0 0 0 3px rgba(217, 119, 6, 0.22)';
        text.innerText = (state.storeStatus && state.storeStatus.statusText) || 'Closed This Week';
        if (banner) banner.style.borderColor = '#D97706';
      } else {
        dot.style.background = '#16A34A';
        dot.style.boxShadow = '0 0 0 3px rgba(22, 163, 74, 0.20)';
        text.innerText = (state.storeStatus && state.storeStatus.statusText) || 'Accepting Orders';
        if (banner) banner.style.borderColor = 'rgba(26, 62, 18, 0.16)';
      }
    }

    /* Saved Address & Checkboxes (Slot is NEVER stored/cached) */
    function updateSaveAddressBoxUI() {
      const cb = document.getElementById('save-address-checkbox');
      const box = document.getElementById('save-address-custom-box');
      if (cb && box) box.classList.toggle('checked', !!cb.checked);
    }
    window.updateSaveAddressBoxUI = updateSaveAddressBoxUI;

    window.toggleSaveAddressCheck = (e) => {
      if (e) e.preventDefault();
      const cb = document.getElementById('save-address-checkbox');
      if (!cb) return;
      cb.checked = !cb.checked;
      updateSaveAddressBoxUI();
      if (cb.checked) {
        persistCurrentAddress();
        showToast('Address saved for 1-tap checkout');
      } else {
        showToast('Address will not be saved');
      }
    };

    function persistCurrentAddress() {
      if (typeof updateCheckoutCardSummaries === 'function') updateCheckoutCardSummaries();
      const cb = document.getElementById('save-address-checkbox');
      if (!cb || !cb.checked) return;
      const name = (document.getElementById('checkout-name')?.value || '').trim();
      const phone = (document.getElementById('checkout-phone')?.value || '').replace(/\D/g, '').slice(0, 10);
      const society = document.getElementById('checkout-society')?.value || '';
      const address = (document.getElementById('checkout-address')?.value || '').trim();
      const otherArea = (document.getElementById('checkout-other-area')?.value || '').trim();
      const otherLandmark = (document.getElementById('checkout-other-landmark')?.value || '').trim();
      const instructions = (document.getElementById('checkout-instructions')?.value || '').trim();
      if (name || phone || society || address || otherArea || otherLandmark || instructions) {
        try {
          localStorage.setItem('tealicious_saved_address', JSON.stringify({ name, phone, society, address, otherArea, otherLandmark, instructions }));
          const ind = document.getElementById('saved-address-indicator');
          const clr = document.getElementById('btn-clear-saved-address');
          if (ind) ind.style.display = 'inline-block';
          if (clr) clr.style.display = 'inline-block';
        } catch (e) { }
      }
    }
    window.persistCurrentAddress = persistCurrentAddress;

    function loadSavedAddress() {
      updateSaveAddressBoxUI();
      try {
        const raw = localStorage.getItem('tealicious_saved_address');
        if (raw) {
          const data = JSON.parse(raw);
          const nameEl = document.getElementById('checkout-name');
          const phoneEl = document.getElementById('checkout-phone');
          const socEl = document.getElementById('checkout-society');
          const addrEl = document.getElementById('checkout-address');
          const otherAreaEl = document.getElementById('checkout-other-area');
          const otherLandmarkEl = document.getElementById('checkout-other-landmark');
          const instrEl = document.getElementById('checkout-instructions');
          if (data.name && nameEl && !nameEl.value) nameEl.value = data.name;
          if (data.phone && phoneEl && !phoneEl.value) phoneEl.value = String(data.phone).replace(/\D/g, '').slice(-10);
          if (data.society && socEl && !socEl.value) socEl.value = data.society;
          if (data.address && addrEl && !addrEl.value) addrEl.value = data.address;
          if (data.otherArea && otherAreaEl && !otherAreaEl.value) otherAreaEl.value = data.otherArea;
          if (data.otherLandmark && otherLandmarkEl && !otherLandmarkEl.value) otherLandmarkEl.value = data.otherLandmark;
          if (data.instructions && instrEl && !instrEl.value) instrEl.value = data.instructions;
          const ind = document.getElementById('saved-address-indicator');
          const clr = document.getElementById('btn-clear-saved-address');
          if (ind) ind.style.display = 'inline-block';
          if (clr) clr.style.display = 'inline-block';
        }
      } catch (e) { }
      syncInstructionChips();
      syncSocietyDropdownUI();
    }
    window.loadSavedAddress = loadSavedAddress;

    window.clearSavedAddress = (event) => {
      if (event) event.stopPropagation();
      try { localStorage.removeItem('tealicious_saved_address'); } catch (e) { }
      ['checkout-name', 'checkout-phone', 'checkout-society', 'checkout-address', 'checkout-other-area', 'checkout-other-landmark', 'checkout-instructions'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      document.getElementById('checkout-phone')?.classList.remove('is-invalid');
      document.getElementById('checkout-phone-error')?.classList.remove('show');
      const ind = document.getElementById('saved-address-indicator');
      const clr = document.getElementById('btn-clear-saved-address');
      if (ind) ind.style.display = 'none';
      if (clr) clr.style.display = 'none';
      window._checkoutStepAdvanced = { contact: false, dest: false, slot: false };
      syncInstructionChips();
      syncSocietyDropdownUI();
      resetDeliverySlot();
      resetPaymentMethod();
      initCheckoutProgression();
      calculateFinalTotal();
      showToast('Saved delivery address cleared');
    };

    /* Bespoke Society Dropdown */
    function syncSocietyDropdownUI() {
      const select = document.getElementById('checkout-society');
      const valEl = document.getElementById('society-select-value');
      const optsWrap = document.getElementById('society-select-options');
      const otherBox = document.getElementById('other-address-box');
      const addrLabel = document.getElementById('checkout-address-label-text');
      const addrInput = document.getElementById('checkout-address');
      if (!select) return;
      const val = (select.value || '').trim();
      const opt = select.selectedIndex >= 0 ? select.options[select.selectedIndex] : null;
      const isOther = val === '__other__';

      if (valEl) {
        if (val && opt) {
          valEl.textContent = opt.text;
          valEl.classList.remove('is-placeholder');
        } else {
          valEl.textContent = 'Select your society...';
          valEl.classList.add('is-placeholder');
        }
      }
      if (otherBox) otherBox.classList.toggle('show', isOther);
      if (addrLabel) {
        addrLabel.textContent = isOther
          ? 'Building, wing, floor & flat details'
          : 'Flat number and building name';
      }
      if (addrInput) {
        addrInput.placeholder = isOther
          ? 'e.g. 3rd Floor, Palm View Apt, Flat 304'
          : 'e.g. Flat 402, Tower B';
      }
      if (optsWrap) {
        optsWrap.querySelectorAll('.society-option-btn').forEach(btn => {
          const isSel = btn.getAttribute('data-society') === val && val !== '';
          btn.classList.toggle('selected', isSel);
          btn.setAttribute('aria-selected', String(isSel));
        });
      }
    }
    window.syncSocietyDropdownUI = syncSocietyDropdownUI;

    window.toggleSocietyDropdown = (event) => {
      if (event) event.stopPropagation();
      const wrap = document.getElementById('society-select-wrap');
      const trigger = document.getElementById('society-select-trigger');
      const panel = document.getElementById('society-select-panel');
      if (!wrap) return;
      const isOpen = wrap.classList.toggle('open');
      if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));
      if (panel) panel.setAttribute('aria-hidden', String(!isOpen));
    };

    window.closeSocietyDropdown = () => {
      const wrap = document.getElementById('society-select-wrap');
      const trigger = document.getElementById('society-select-trigger');
      const panel = document.getElementById('society-select-panel');
      if (!wrap || !wrap.classList.contains('open')) return;
      wrap.classList.remove('open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (panel) panel.setAttribute('aria-hidden', 'true');
    };

    window.selectSocietyOption = (name, event) => {
      if (event) event.stopPropagation();
      const select = document.getElementById('checkout-society');
      if (!select) return;
      select.value = name;
      syncSocietyDropdownUI();
      closeSocietyDropdown();
      calculateFinalTotal();
      persistCurrentAddress();
      maybeAutoAdvanceDest();
    };

    document.addEventListener('click', (e) => {
      const wrap = document.getElementById('society-select-wrap');
      if (wrap && wrap.classList.contains('open') && !wrap.contains(e.target)) {
        closeSocietyDropdown();
      }
    });

    function populateSocietiesDropdown() {
      const select = document.getElementById('checkout-society');
      const optsWrap = document.getElementById('society-select-options');
      if (!select) return;
      const curVal = select.value;
      const socs = state.societies || window.TEALICIOUS_SOCIETIES || [];
      let html = '<option value="" disabled selected>Select your society...</option>';
      let listHtml = '';
      socs.forEach(s => {
        const safeName = escapeHtml(s.name || '');
        const safeFee = Math.max(0, parseInt(s.fee, 10) || 0);
        html += `<option value="${safeName}" data-fee="${safeFee}">${safeName} (₹${safeFee})</option>`;
        listHtml += `
          <button type="button" class="society-option-btn" role="option" aria-selected="false"
            data-society="${safeName}" onclick="selectSocietyOption(this.getAttribute('data-society'), event)">
            <span class="society-option-left">
              <span class="society-option-dot"></span>
              <span>${safeName}</span>
            </span>
            <span class="society-option-fee">₹${safeFee}</span>
          </button>`;
      });
      html += '<option value="__other__" data-fee="0">Other (Enter full address)</option>';
      listHtml += `
        <button type="button" class="society-option-btn" role="option" aria-selected="false"
          data-society="__other__" onclick="selectSocietyOption('__other__', event)">
          <span class="society-option-left">
            <span class="society-option-dot"></span>
            <span>Other (Enter full address)</span>
          </span>
          <span class="society-option-fee">Custom</span>
        </button>`;
      select.innerHTML = html;
      if (optsWrap) optsWrap.innerHTML = listHtml;
      if (curVal) select.value = curVal;
      syncSocietyDropdownUI();
    }

    /* GooeyNav Controller (High-Spread Liquid Metaball Pill, Spread 88, Gooeyness 1, Wobble 0.75) */
    const GOOEY_NAV_CONFIG = {
      particleCount: 28,
      spread: 88,
      animationTime: 640,
      timeVariance: 280,
      gooeyness: 1,
      wobble: 0.75,
      hoverEffect: true
    };

    function spawnGooeyNavParticles(cx, cy, w, h) {
      const layer = document.getElementById('nav-particles-layer');
      if (!layer || typeof gsap === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      // Cap orphaned particle count under rapid clicks
      while (layer.children.length > 84) layer.firstChild.remove();

      const { particleCount, spread, animationTime, timeVariance, wobble } = GOOEY_NAV_CONFIG;
      const baseAngleStep = (Math.PI * 2) / particleCount;

      for (let i = 0; i < particleCount; i++) {
        const dot = document.createElement('span');
        dot.className = 'gooey-particle';
        const size = 8 + Math.random() * 8;
        const angle = baseAngleStep * i + (Math.random() - 0.5) * 0.45;
        const startRx = (Math.random() - 0.5) * w * 0.62;
        const startRy = (Math.random() - 0.5) * h * 0.45;
        const dist = spread * (0.45 + Math.random() * 0.55);
        const dx = Math.cos(angle) * dist + (Math.random() - 0.5) * 14 * wobble;
        const dy = Math.sin(angle) * dist * 0.72 + (Math.random() - 0.5) * 14 * wobble;
        const durMs = Math.max(240, animationTime + (Math.random() * 2 - 1) * timeVariance);
        const startX = cx + startRx - size / 2;
        const startY = cy + startRy - size / 2;

        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${startX}px`;
        dot.style.top = `${startY}px`;
        layer.appendChild(dot);

        gsap.timeline({ onComplete: () => dot.remove() })
          .fromTo(dot,
            { x: 0, y: 0, scale: 0.45, opacity: 0.95 },
            {
              x: dx,
              y: dy,
              scale: 1.15,
              opacity: 0.9,
              duration: (durMs * 0.45) / 1000,
              ease: 'power2.out'
            }
          )
          .to(dot, {
            x: dx * 1.18,
            y: dy * 1.18,
            scale: 0,
            opacity: 0,
            duration: (durMs * 0.55) / 1000,
            ease: 'power2.in'
          });
      }
    }

    function initGooeyNavHover() {
      const dock = document.getElementById('dynamic-island-dock');
      const hoverBlob = document.getElementById('nav-hover-blob');
      if (!dock || !hoverBlob || dock._gooeyHoverInit || !GOOEY_NAV_CONFIG.hoverEffect) return;
      dock._gooeyHoverInit = true;

      const supportsHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches
        && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      dock.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('pointerenter', () => {
          if (!supportsHover() || btn.classList.contains('active') || typeof gsap === 'undefined') return;
          const x = (btn.offsetLeft || 0) - 5;
          const y = (btn.offsetTop || 0) - 5;
          gsap.to(hoverBlob, {
            x,
            y,
            width: btn.offsetWidth,
            height: btn.offsetHeight,
            opacity: 1,
            duration: 0.24,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        });
      });

      dock.addEventListener('pointerleave', () => {
        if (typeof gsap !== 'undefined') gsap.to(hoverBlob, { opacity: 0, duration: 0.18, overwrite: 'auto' });
        else hoverBlob.style.opacity = '0';
      });
    }

    function updateNavIndicator(tabId, immediate = false) {
      const pill = document.getElementById('nav-slider-pill');
      const hoverBlob = document.getElementById('nav-hover-blob');
      const targetBtn = document.getElementById('nav-' + tabId);
      if (!pill) return;
      if (!targetBtn) {
        if (typeof gsap !== 'undefined') gsap.to(pill, { opacity: 0, duration: 0.2, overwrite: 'auto' });
        else pill.style.opacity = '0';
        return;
      }
      if (targetBtn.offsetWidth === 0) {
        requestAnimationFrame(() => updateNavIndicator(tabId, immediate));
        return;
      }
      const x = (targetBtn.offsetLeft || 0) - 5;
      const y = (targetBtn.offsetTop || 0) - 5;
      const w = targetBtn.offsetWidth;
      const h = targetBtn.offsetHeight;
      if (hoverBlob && typeof gsap !== 'undefined') {
        gsap.to(hoverBlob, { opacity: 0, duration: 0.15, overwrite: 'auto' });
      }
      if (immediate || window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof gsap === 'undefined') {
        pill.style.transform = `translate(${x}px, ${y}px)`;
        pill.style.width = `${w}px`;
        pill.style.height = `${h}px`;
        pill.style.opacity = '1';
      } else {
        const wStretch = 1 + 0.14 * GOOEY_NAV_CONFIG.wobble;
        const hSquash = 1 - 0.10 * GOOEY_NAV_CONFIG.wobble;
        gsap.timeline({ overwrite: 'auto' })
          .to(pill, { x, y, width: w, height: h, scaleX: wStretch, scaleY: hSquash, opacity: 1, duration: 0.24, ease: 'power2.out' })
          .to(pill, { scaleX: 1, scaleY: 1, duration: 0.28, ease: 'back.out(1.8)' });
        spawnGooeyNavParticles(x + 5 + w / 2, y + 5 + h / 2, w, h);
      }
    }
    window.addEventListener('resize', () => {
      if (state.activeTab) updateNavIndicator(state.activeTab, true);
    });

    function setOrderFlowLock(locked) {
      state.orderFlowLocked = Boolean(locked);
      document.body.classList.toggle('order-flow-locked', state.orderFlowLocked);
      const headerBtn = document.querySelector('.header-brand-wrap');
      if (headerBtn) {
        if (state.orderFlowLocked) {
          headerBtn.setAttribute('tabindex', '-1');
          headerBtn.setAttribute('aria-disabled', 'true');
        } else {
          headerBtn.removeAttribute('tabindex');
          headerBtn.removeAttribute('aria-disabled');
        }
      }
    }

    function showOrderPlacingOverlay() {
      const overlay = document.getElementById('order-placing-overlay');
      if (!overlay) return;
      overlay.style.display = 'flex';
      overlay.setAttribute('aria-hidden', 'false');
      if (typeof gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const card = overlay.querySelector('.order-placing-card');
        gsap.killTweensOf([overlay, card]);
        gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power2.out' });
        if (card) gsap.fromTo(card, { scale: 0.94, y: 10 }, { scale: 1, y: 0, duration: 0.26, ease: 'power2.out', clearProps: 'transform' });
      }
    }

    function hideOrderPlacingOverlay() {
      const overlay = document.getElementById('order-placing-overlay');
      if (!overlay) return;
      overlay.style.display = 'none';
      overlay.setAttribute('aria-hidden', 'true');
    }

    window.handleBrandHeaderClick = () => {
      if (state.orderFlowLocked) return;
      if (document.body.classList.contains('app-started')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    function initSplashSyncHover() {
      const splash = document.getElementById('splash-screen');
      const logoHit = document.getElementById('splash-logo-hit');
      const ctaBtn = document.getElementById('splash-enter-btn');
      if (!splash || splash._syncHoverInit) return;
      splash._syncHoverInit = true;

      [logoHit, ctaBtn].filter(Boolean).forEach(el => {
        el.addEventListener('pointerenter', () => {
          if (!splash.classList.contains('is-splitting')) splash.classList.add('is-logo-hovered');
        });
        el.addEventListener('pointerleave', () => {
          splash.classList.remove('is-logo-hovered', 'is-logo-pressed');
        });
        el.addEventListener('pointerdown', () => {
          if (!splash.classList.contains('is-splitting')) splash.classList.add('is-logo-pressed');
        });
        el.addEventListener('pointerup', () => splash.classList.remove('is-logo-pressed'));
        el.addEventListener('pointercancel', () => splash.classList.remove('is-logo-pressed'));
        el.addEventListener('focus', () => {
          if (!splash.classList.contains('is-splitting')) splash.classList.add('is-logo-hovered');
        });
        el.addEventListener('blur', () => splash.classList.remove('is-logo-hovered', 'is-logo-pressed'));
      });
    }

    /* Cascading Golden Speckles for Watercolor Botanical Doors */
    function initSplashGoldenSpeckles() {
      const leftCanvas = document.getElementById('splash-speckles-left');
      const rightCanvas = document.getElementById('splash-speckles-right');
      const splash = document.getElementById('splash-screen');
      if (!leftCanvas || !rightCanvas || !splash) return;

      if (window._splashSpeckleRaf) {
        cancelAnimationFrame(window._splashSpeckleRaf);
        window._splashSpeckleRaf = null;
      }

      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const sides = [
        { canvas: leftCanvas, motes: [] },
        { canvas: rightCanvas, motes: [] }
      ];

      function seedSide(side) {
        const rect = side.canvas.getBoundingClientRect();
        const w = Math.max(120, Math.round(rect.width || window.innerWidth * 0.5));
        const h = Math.max(240, Math.round(rect.height || window.innerHeight));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        side.canvas.width = w * dpr;
        side.canvas.height = h * dpr;
        side.w = w;
        side.h = h;
        side.dpr = dpr;

        const count = w > 420 ? 34 : 24;
        side.motes = Array.from({ length: count }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.9 + Math.random() * 2.3,
          vy: 12 + Math.random() * 20,
          swayAmp: 6 + Math.random() * 14,
          swaySpeed: 0.6 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 1.4 + Math.random() * 2.2,
          warmth: Math.random()
        }));
      }

      function renderSide(side, dt, tSec) {
        const ctx = side.canvas.getContext('2d');
        if (!ctx) return;
        ctx.setTransform(side.dpr, 0, 0, side.dpr, 0, 0);
        ctx.clearRect(0, 0, side.w, side.h);

        for (let i = 0; i < side.motes.length; i++) {
          const m = side.motes[i];
          if (!reduced) {
            m.y += m.vy * dt;
            if (m.y > side.h + 12) {
              m.y = -10;
              m.x = Math.random() * side.w;
            }
          }
          const swayX = m.x + Math.sin(tSec * m.swaySpeed + m.phase) * m.swayAmp;
          const twinkle = 0.28 + 0.68 * (0.5 + 0.5 * Math.sin(tSec * m.twinkleSpeed + m.twinklePhase));
          const rgb = m.warmth > 0.5 ? '255, 232, 128' : '251, 211, 12';

          // Soft ambient bokeh halo for larger flecks
          if (m.r > 2.0) {
            const g = ctx.createRadialGradient(swayX, m.y, 0, swayX, m.y, m.r * 3.4);
            g.addColorStop(0, `rgba(${rgb}, ${(twinkle * 0.42).toFixed(3)})`);
            g.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(swayX, m.y, m.r * 3.4, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = `rgba(${rgb}, ${twinkle.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(swayX, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      sides.forEach(seedSide);
      if (reduced) {
        sides.forEach((s) => renderSide(s, 0, 0.5));
        return;
      }

      if (!window._splashSpeckleResizeBound) {
        window._splashSpeckleResizeBound = true;
        window.addEventListener('resize', () => {
          const s = document.getElementById('splash-screen');
          if (s && s.style.display !== 'none' && !s.classList.contains('is-splitting')) {
            sides.forEach(seedSide);
          }
        });
      }

      let last = performance.now();
      function frame(now) {
        if (!splash || splash.style.display === 'none') {
          window._splashSpeckleRaf = null;
          return;
        }
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const tSec = now / 1000;
        sides.forEach((s) => renderSide(s, dt, tSec));
        window._splashSpeckleRaf = requestAnimationFrame(frame);
      }

      window._splashSpeckleRaf = requestAnimationFrame(frame);
    }

    window._stopSplashSpeckles = () => {
      if (window._splashSpeckleRaf) {
        cancelAnimationFrame(window._splashSpeckleRaf);
        window._splashSpeckleRaf = null;
      }
    };

    /* Opening Splash Sequence: Whole Splash Composition Cleanly Blurs Into Sharp Focus */
    function initSplashEntrance() {
      const splash = document.getElementById('splash-screen');
      if (!splash) return;
      const stage = splash.querySelector('.gate-doors-stage');
      const emblemHit = document.getElementById('splash-logo-hit');
      const ctaWrap = document.getElementById('gate-cta-wrap');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced || typeof gsap === 'undefined' || splash.style.display === 'none' || splash.classList.contains('is-splitting')) {
        splash.classList.remove('splash-intro-pending', 'is-intro-animating', 'is-cta-gated');
        return;
      }

      if (window._splashEntranceTl) {
        window._splashEntranceTl.kill();
        window._splashEntranceTl = null;
      }

      splash.classList.add('is-intro-animating', 'is-cta-gated');
      if (stage) gsap.set(stage, { opacity: 0.08, filter: 'blur(20px)', scale: 1.03, transformOrigin: '50% 50%' });
      if (emblemHit) gsap.set(emblemHit, { opacity: 0, filter: 'blur(18px)', scale: 0.94, transformOrigin: '50% 50%' });
      if (ctaWrap) gsap.set(ctaWrap, { opacity: 0, filter: 'blur(10px)', scale: 0.97, transformOrigin: '50% 50%' });
      splash.classList.remove('splash-intro-pending');

      const tl = gsap.timeline({
        onComplete: () => {
          splash.classList.remove('is-intro-animating', 'is-cta-gated');
          if (stage) gsap.set(stage, { clearProps: 'transform,opacity,filter,transformOrigin' });
          if (emblemHit) gsap.set(emblemHit, { clearProps: 'transform,opacity,filter,transformOrigin' });
          if (ctaWrap) gsap.set(ctaWrap, { clearProps: 'transform,opacity,filter,transformOrigin' });
          window._splashEntranceTl = null;
        }
      });

      if (stage) {
        tl.to(stage, {
          opacity: 1,
          filter: 'blur(0px)',
          scale: 1,
          duration: 0.96,
          ease: 'power2.out'
        }, 0.02);
      }

      if (emblemHit) {
        tl.to(emblemHit, {
          opacity: 1,
          filter: 'blur(0px)',
          scale: 1,
          duration: 0.92,
          ease: 'power2.out'
        }, 0.08);
      }

      if (ctaWrap) {
        tl.to(ctaWrap, {
          opacity: 1,
          filter: 'blur(0px)',
          scale: 1,
          duration: 0.84,
          ease: 'power2.out',
          onStart: () => splash.classList.remove('is-cta-gated')
        }, 0.18);
      }

      window._splashEntranceTl = tl;
    }

    /* Cinematic Outward Double-Door Reveal: Watercolor Doors Swing Outwards While Emblem Zooms In Concurrently */
    window.enterMenuFromSplash = () => {
      if (window._isEnteringMenu) return;
      window._isEnteringMenu = true;
      clearTimeout(window._enteringMenuGuard);
      window._enteringMenuGuard = setTimeout(() => { window._isEnteringMenu = false; }, 1450);

      if (window._splashEntranceTl) {
        window._splashEntranceTl.kill();
        window._splashEntranceTl = null;
      }

      const splash = document.getElementById('splash-screen');
      const gateStage = splash ? splash.querySelector('.gate-doors-stage') : null;
      const leftDoor = document.getElementById('gate-door-left');
      const rightDoor = document.getElementById('gate-door-right');
      const emblemHit = document.getElementById('splash-logo-hit');
      const emblem = document.getElementById('splash-brand-emblem');
      const ctaBtn = document.getElementById('splash-enter-btn');
      const ctaWrap = document.getElementById('gate-cta-wrap');
      const menuPage = document.getElementById('page-menu');
      const header = document.querySelector('.top-fixed-header');
      const headerActions = document.querySelector('.header-right-actions');
      const dock = document.getElementById('dynamic-island-dock');

      if (ctaBtn) {
        ctaBtn.classList.add('is-tapped');
      }
      if (splash) {
        splash.classList.remove('is-logo-hovered', 'is-logo-pressed', 'splash-intro-pending', 'is-intro-animating', 'is-cta-gated');
        splash.classList.add('is-splitting');
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!splash || !emblemHit || !emblem || !leftDoor || !rightDoor || reduced || typeof gsap === 'undefined') {
        window._stopSplashSpeckles?.();
        if (splash) splash.style.display = 'none';
        enterDirectly('menu');
        clearTimeout(window._enteringMenuGuard);
        window._isEnteringMenu = false;
        return;
      }

      if (gateStage) gsap.set(gateStage, { clearProps: 'transform,opacity,filter,transformOrigin' });
      if (ctaWrap) gsap.set(ctaWrap, { clearProps: 'filter', opacity: 1, scale: 1, y: 0 });

      // Stage 1: Mount Menu & show short wireframe behind the outward-opening doors
      enterDirectly('menu', { skipMenuInit: true });
      initMenuGrid();
      mountPageWireframe(menuPage, 'menu');

      splash.style.background = 'transparent';
      gsap.set(emblemHit, { scale: 1, y: 0, opacity: 1, filter: 'blur(0px)', transformOrigin: '50% 50%' });
      if (menuPage) {
        gsap.set(menuPage, { scale: 0.9, opacity: 0.2, transformOrigin: '50% 34%' });
      }
      if (header) {
        gsap.set(header, { opacity: 0, y: -10 });
      }
      if (headerActions) {
        gsap.set(headerActions, { opacity: 0, y: -8 });
      }
      if (dock) {
        gsap.set(dock, { xPercent: -50, x: 0, opacity: 0, y: 26, scale: 0.94, transformOrigin: '50% 100%' });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          window._stopSplashSpeckles?.();
          splash.style.display = 'none';
          splash.style.background = '';
          splash.classList.remove('is-splitting');
          if (ctaBtn) ctaBtn.classList.remove('is-tapped');
          gsap.set([splash, leftDoor, rightDoor, emblemHit, emblem, ctaWrap, menuPage, header, headerActions, dock].filter(Boolean), {
            clearProps: 'transform,opacity,visibility,transformOrigin,transition,boxShadow,clipPath,filter'
          });
          clearTimeout(window._enteringMenuGuard);
          window._isEnteringMenu = false;
          // Stage 2 -> 3: Brief wireframe settle then cascade menu cards cleanly
          revealPageAfterWireframe(menuPage, 'menu', 45);
        }
      });

      if (ctaWrap) {
        tl.to(ctaWrap, {
          opacity: 0,
          duration: 0.16,
          ease: 'power2.in'
        }, 0.18);
      }

      // Emblem zooms forward toward the viewer concurrently as the doors swing open
      tl.to(emblemHit, {
        scale: 1.44,
        duration: 0.62,
        ease: 'power2.out'
      }, 0);

      tl.to(emblemHit, {
        opacity: 0,
        duration: 0.38,
        ease: 'power1.inOut'
      }, 0.22);

      // Outward-opening French double doors: hinges anchored at outer edges, immediate responsive swing
      tl.to(leftDoor, {
        rotateY: -88,
        xPercent: -10,
        boxShadow: '22px 0 54px rgba(10, 24, 7, 0.58)',
        duration: 0.92,
        ease: 'power2.out'
      }, 0);

      tl.to(rightDoor, {
        rotateY: 88,
        xPercent: 10,
        boxShadow: '-22px 0 54px rgba(10, 24, 7, 0.58)',
        duration: 0.92,
        ease: 'power2.out'
      }, 0);

      // Smoothly taper door opacity at the extreme outer swing angle so there is zero snap at 90deg
      tl.to([leftDoor, rightDoor], {
        opacity: 0,
        duration: 0.24,
        ease: 'power1.in'
      }, 0.7);

      // Menu emerges gently through the parted botanical sanctuary doors
      if (menuPage) {
        tl.to(menuPage, {
          scale: 1,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out'
        }, 0.08);
      }

      if (header) {
        tl.to(header, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: 'power3.out'
        }, 0.28);
      }

      if (headerActions) {
        tl.to(headerActions, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: 'power3.out'
        }, 0.32);
      }

      if (dock) {
        tl.to(dock, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.48,
          ease: 'back.out(1.4)'
        }, 0.3);
      }
    };

    window.enterDirectly = (tab = 'menu', options = {}) => {
      if (state.orderFlowLocked && tab !== 'success') return;
      if (!document.getElementById(`page-${tab}`)) tab = 'menu';
      const splash = document.getElementById('splash-screen');
      if (splash && !options.skipMenuInit) {
        window._stopSplashSpeckles?.();
        splash.style.display = 'none';
      }
      document.body.classList.add('app-started');

      document.querySelectorAll('.app-page').forEach(p => p.classList.toggle('active', p.id === `page-${tab}`));
      state.activeTab = tab;
      document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
      const navBtn = document.getElementById(`nav-${tab}`);
      if (navBtn) navBtn.classList.add('active');

      if (tab === 'menu' && !options.skipMenuInit) {
        initMenuGrid();
        animateMenuCardsCascade(true);
      }
      if (tab === 'cart') renderCart();
      if (tab === 'about' && typeof setupAboutMagazineScroll === 'function') {
        setupAboutMagazineScroll(document.getElementById('page-about'));
      }
      if (tab === 'checkout') {
        populateSocietiesDropdown();
        loadSavedAddress();
        resetDeliverySlot();
        resetPaymentMethod();
        calculateFinalTotal();
        initCheckoutProgression();
      }
      updateNavIndicator(tab, true);
    };

    const PAGE_TRANSITION_ORDER = { menu: 0, cart: 1, checkout: 2, about: 3, success: 4 };
    window.switchTab = (tab, pushHistory = true) => {
      if (state.orderFlowLocked && tab !== 'success') return;
      const toastEl = document.getElementById('tealicious-toast');
      if (toastEl) toastEl.classList.remove('show');
      if (!document.getElementById('page-' + tab)) tab = 'menu';
      const prevTab = state.activeTab;
      if (prevTab === tab) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const navDir = (PAGE_TRANSITION_ORDER[tab] ?? 0) >= (PAGE_TRANSITION_ORDER[prevTab] ?? 0) ? 1 : -1;
      state.activeTab = tab;
      if (pushHistory && window.history && window.history.pushState) {
        try { window.history.pushState({ tab }, '', '#' + tab); } catch (e) { }
      }
      document.body.classList.add('app-started');
      document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
      const navBtn = document.getElementById('nav-' + tab);
      if (navBtn) {
        navBtn.classList.add('active');
        const svg = navBtn.querySelector('svg');
        if (svg && typeof gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.fromTo(svg, { scale: 0.88 }, { scale: 1.1, duration: 0.25, ease: 'back.out(2)', yoyo: true, repeat: 1, clearProps: 'transform' });
        }
      }

      if (prevTab === 'about' && tab !== 'about' && typeof window.teardownAboutMagazineScroll === 'function') {
        window.teardownAboutMagazineScroll();
      }

      if (tab === 'menu') {
        const mc = document.getElementById('menu-container');
        if (!mc || mc.children.length === 0 || mc.querySelector('.skeleton-card')) initMenuGrid();
        else MENU.forEach(item => updateCardUI(item.id));
        updateStoreStatusBanner();
      } else if (tab === 'cart') {
        renderCart();
      } else if (tab === 'checkout') {
        populateSocietiesDropdown();
        loadSavedAddress();
        resetDeliverySlot();
        resetPaymentMethod();
        calculateFinalTotal();
        initCheckoutProgression();
      }

      const prevPage = document.getElementById('page-' + prevTab);
      const nextPage = document.getElementById('page-' + tab);
      window.scrollTo({ top: 0, behavior: 'instant' });
      animatePageTransitionGSAP(prevPage, nextPage, tab, navDir);
      updateNavIndicator(tab);
    };

    window.addEventListener('popstate', (event) => {
      if (state.orderFlowLocked) {
        try { window.history.pushState({ tab: 'success', locked: true }, '', '#success'); } catch (e) { }
        return;
      }
      const targetTab = (event.state && event.state.tab) || (window.location.hash ? window.location.hash.replace('#', '') : null);
      if (targetTab && document.getElementById('page-' + targetTab)) switchTab(targetTab, false);
    });

    window.addEventListener('beforeunload', (e) => {
      if (state.orderFlowLocked && !state.whatsappSent) {
        e.preventDefault();
        e.returnValue = '';
      }
    });

    /* Customizer Engine */
    function getProductCustomizationGroups(item) {
      if (!item || item.customizable === false) return [];
      if (Array.isArray(item.customizationGroups) && item.customizationGroups.length > 0) {
        return item.customizationGroups.filter(g => Array.isArray(g.options) && g.options.length > 0);
      }
      if (Array.isArray(item.prefs) && item.prefs.length > 0) {
        return [{
          id: 'pref', name: item.cat === 'chai' ? 'Sugar Preference' : 'Choice of Prep',
          type: 'single', required: true,
          options: item.prefs.map((p, idx) => ({ name: p, price: 0, default: idx === 0 }))
        }];
      }
      return [];
    }
    function hasProductCustomizations(item) {
      return getProductCustomizationGroups(item).length > 0;
    }
    window.getProductCustomizationGroups = getProductCustomizationGroups;
    window.hasProductCustomizations = hasProductCustomizations;

    function presentCustomizeSheetFromOrigin() {
      const sheet = document.getElementById('item-customize-sheet');
      const container = document.querySelector('.customize-sheet-container');
      if (!sheet || !container) return;

      if (!document.body.classList.contains('customizer-active')) {
        window._savedScrollY = window.scrollY || document.documentElement.scrollTop || 0;
        document.documentElement.classList.add('customizer-active');
        document.body.classList.add('customizer-active');
        document.body.style.top = (-window._savedScrollY) + 'px';
      }

      const bodyEl = document.getElementById('custom-sheet-body');
      if (bodyEl) bodyEl.scrollTop = 0;

      sheet.style.display = 'flex';
      sheet.classList.add('active');

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (typeof gsap !== 'undefined' && !reduced) {
        const cascadeEls = document.querySelectorAll('#custom-sheet-body .custom-category-header, #custom-sheet-body .custom-option-row');
        gsap.killTweensOf([sheet, container, ...cascadeEls]);
        gsap.fromTo(sheet, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power2.out' });
        gsap.fromTo(container,
          { yPercent: 100, opacity: 1 },
          { yPercent: 0, opacity: 1, duration: 0.34, ease: 'power4.out', clearProps: 'transform,opacity' }
        );
        if (cascadeEls.length) {
          gsap.fromTo(cascadeEls,
            { opacity: 0, y: 18, scale: 0.975 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.42,
              stagger: 0.06,
              delay: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity'
            }
          );
        }
      }
    }

    window.openCustomizeSheet = (itemId) => {
      const item = MENU.find(m => m.id === itemId);
      if (!item || !hasProductCustomizations(item)) return;
      state.customizer = { itemId, qty: 1, editingCartKey: null, selected: {} };
      const groups = getProductCustomizationGroups(item);
      groups.forEach(g => {
        if (g.type === 'single') {
          const defOpt = (g.options && g.options.find(o => o.default)) || (g.options && g.options[0]);
          if (defOpt) state.customizer.selected[g.id] = { name: defOpt.name, price: defOpt.price || 0 };
        } else if (g.type === 'multiple') {
          state.customizer.selected[g.id] = {};
        }
      });
      document.getElementById('custom-sheet-image').src = safeImgUrl(item.img);
      document.getElementById('custom-sheet-name').innerHTML = formatBrandHtml(item.name);
      document.getElementById('custom-sheet-baseprice').innerText = `₹${item.price}`;
      renderCustomizerSheetBody(item, groups);
      updateCustomizerSheetPrice();
      presentCustomizeSheetFromOrigin(document.getElementById(`card-${itemId}`));
    };

    window.openCustomizeSheetForCartKey = (cartKey) => {
      const entry = state.cart[cartKey];
      if (!entry || !entry.item) return;
      const item = entry.item;
      state.customizer = {
        itemId: item.id, qty: entry.qty || 1, editingCartKey: cartKey,
        selected: entry.opts && entry.opts.groups ? JSON.parse(JSON.stringify(entry.opts.groups)) : {}
      };
      const groups = getProductCustomizationGroups(item);
      document.getElementById('custom-sheet-image').src = safeImgUrl(item.img);
      document.getElementById('custom-sheet-name').innerHTML = formatBrandHtml(item.name);
      document.getElementById('custom-sheet-baseprice').innerText = `₹${item.price}`;
      renderCustomizerSheetBody(item, groups);
      updateCustomizerSheetPrice();
      presentCustomizeSheetFromOrigin(document.getElementById(`cart-card-${item.id}`));
    };

    function renderCustomizerSheetBody(item, groups) {
      const bodyEl = document.getElementById('custom-sheet-body');
      if (!bodyEl) return;
      if (!groups || groups.length === 0) {
        bodyEl.innerHTML = `<div style="text-align:center;color:var(--ink-secondary);padding:20px;">Made fresh to order. No extra options needed.</div>`;
        return;
      }
      bodyEl.innerHTML = groups.map(g => {
        const isSingle = g.type === 'single';
        const safeGid = escapeHtml(g.id);
        const safeType = isSingle ? 'single' : 'multiple';
        return `
          <div class="custom-group-block">
            <div class="custom-category-header">
              <span>${escapeHtml(String(g.name || '').toUpperCase())}</span>
              <span class="custom-category-req-tag">${isSingle ? (g.required ? 'SELECT 1' : 'OPTIONAL') : 'ADD-ONS'}</span>
            </div>
            <div class="custom-options-grid">
              ${(g.options || []).map(opt => {
          const isSel = isSingle
            ? state.customizer.selected[g.id]?.name === opt.name
            : !!(state.customizer.selected[g.id] && state.customizer.selected[g.id][opt.name]);
          const safeOpt = escapeHtml(opt.name);
          const safePrice = Math.max(0, Number(opt.price) || 0);
          return `
                  <button type="button" class="custom-option-row ${isSel ? 'selected' : ''}"
                    data-group-id="${safeGid}" data-opt-name="${safeOpt}" data-opt-price="${safePrice}" data-opt-type="${safeType}"
                    onclick="selectCustomOption(this.dataset.groupId, this.dataset.optName, Number(this.dataset.optPrice), this.dataset.optType)"
                    role="${isSingle ? 'radio' : 'checkbox'}" aria-checked="${isSel}">
                    <span class="custom-option-left">
                      ${isSingle
              ? `<span class="custom-radio-indicator"><span class="custom-radio-dot"></span></span>`
              : `<span class="custom-checkbox-indicator">${isSel ? '✓' : ''}</span>`}
                      <span class="custom-option-name">${safeOpt}</span>
                    </span>
                    ${safePrice > 0 ? `<span class="custom-option-price-tag">+₹${safePrice}</span>` : ''}
                  </button>`;
        }).join('')}
            </div>
          </div>`;
      }).join('');
    }

    window.selectCustomOption = (groupId, optName, price, type) => {
      const item = MENU.find(m => m.id === state.customizer.itemId);
      const groups = getProductCustomizationGroups(item);
      const group = groups.find(g => g.id === groupId);
      if (!state.customizer.selected[groupId]) state.customizer.selected[groupId] = type === 'single' ? null : {};
      if (type === 'single') {
        if (state.customizer.selected[groupId]?.name === optName) {
          if (!group || !group.required) state.customizer.selected[groupId] = null;
        } else {
          state.customizer.selected[groupId] = { name: optName, price: price || 0 };
        }
      } else {
        if (state.customizer.selected[groupId][optName]) delete state.customizer.selected[groupId][optName];
        else state.customizer.selected[groupId][optName] = price || 0;
      }
      renderCustomizerSheetBody(item, groups);
      updateCustomizerSheetPrice();
      const clicked = [...document.querySelectorAll('#custom-sheet-body .custom-option-row.selected')].find(
        el => el.dataset.groupId === groupId && el.dataset.optName === optName
      );
      animatePrefSelectionGSAP(clicked, document.getElementById('custom-sheet-total-btn'));
    };

    function updateCustomizerSheetPrice() {
      const item = MENU.find(m => m.id === state.customizer.itemId);
      if (!item) return;
      let unitPrice = item.price;
      Object.values(state.customizer.selected).forEach(val => {
        if (!val) return;
        if (typeof val.price === 'number') unitPrice += val.price;
        else if (typeof val === 'object') Object.values(val).forEach(p => { if (typeof p === 'number') unitPrice += p; });
      });
      const qty = state.customizer.qty || 1;
      document.getElementById('custom-sheet-qty').innerText = qty;
      document.getElementById('custom-sheet-total-btn').innerText = `₹${unitPrice * qty}`;
    }

    window.adjustCustomQty = (delta) => {
      const next = (state.customizer.qty || 1) + delta;
      if (next < 1) return;
      state.customizer.qty = next;
      updateCustomizerSheetPrice();
    };

    window.closeCustomizeSheet = () => {
      const sheet = document.getElementById('item-customize-sheet');
      const container = document.querySelector('.customize-sheet-container');
      if (!sheet) return;
      const done = () => {
        sheet.classList.remove('active');
        sheet.style.display = 'none';
        sheet.style.opacity = '';
        if (container) { container.style.transform = ''; container.style.opacity = ''; }
        document.documentElement.classList.remove('customizer-active');
        document.body.classList.remove('customizer-active');
        document.body.style.top = '';
        if (typeof window._savedScrollY === 'number') {
          window.scrollTo({ top: window._savedScrollY, behavior: 'instant' });
          window._savedScrollY = null;
        }
      };
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (typeof gsap !== 'undefined' && !reduced && container && sheet.classList.contains('active')) {
        gsap.killTweensOf([sheet, container]);
        gsap.to(container, { yPercent: 100, duration: 0.24, ease: 'power2.in' });
        gsap.to(sheet, { opacity: 0, duration: 0.22, ease: 'power2.in', onComplete: done });
      } else {
        done();
      }
    };

    (function initSheetScrollLockGuard() {
      const sheet = document.getElementById('item-customize-sheet');
      if (!sheet) return;
      sheet.addEventListener('wheel', e => {
        if (!e.target.closest('#custom-sheet-body')) {
          e.preventDefault();
        }
      }, { passive: false });
      sheet.addEventListener('touchmove', e => {
        if (!e.target.closest('#custom-sheet-body') && !e.target.closest('.customizer-header-section')) {
          e.preventDefault();
        }
      }, { passive: false });
    })();

    (function initDrawerSwipeDismiss() {
      let startY = 0, deltaY = 0, dragging = false;
      document.addEventListener('touchstart', e => {
        if (e.touches.length !== 1) return;
        const t = e.target;
        if (!t.closest('.customizer-header-section') || t.closest('.customizer-close-btn')) return;
        startY = e.touches[0].clientY;
        deltaY = 0;
        dragging = true;
      }, { passive: true });
      document.addEventListener('touchmove', e => {
        if (!dragging || e.touches.length !== 1) return;
        deltaY = e.touches[0].clientY - startY;
        const container = document.querySelector('.customize-sheet-container');
        if (deltaY > 0 && container) {
          container.style.transform = `translateY(${deltaY}px)`;
        }
      }, { passive: true });
      document.addEventListener('touchend', () => {
        if (!dragging) return;
        dragging = false;
        const container = document.querySelector('.customize-sheet-container');
        if (deltaY > 65) {
          closeCustomizeSheet();
        } else if (container) {
          if (typeof gsap !== 'undefined') gsap.to(container, { y: 0, duration: 0.2, ease: 'power2.out', clearProps: 'transform' });
          else container.style.transform = '';
        }
      }, { passive: true });
    })();

    window.handleCustomizeBackdropClick = (e) => {
      if (e.target && e.target.id === 'item-customize-sheet') closeCustomizeSheet();
    };

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const sheet = document.getElementById('item-customize-sheet');
        if (sheet && sheet.classList.contains('active')) closeCustomizeSheet();
      }
    });

    function generateCartKey(item, opts) {
      if (!item.customizable || !opts) return item.id;
      if (opts.groups) {
        const parts = [];
        Object.keys(opts.groups).sort().forEach(gId => {
          const v = opts.groups[gId];
          if (v && v.name) parts.push(`${gId}:${v.name}`);
          else if (v && typeof v === 'object') {
            const ks = Object.keys(v).sort();
            if (ks.length) parts.push(`${gId}:${ks.join('+')}`);
          }
        });
        if (parts.length) return `${item.id}_${parts.join('_')}`;
      }
      return `${item.id}_${opts.summary || opts.pref || 'Standard'}`;
    }

    window.addCustomizedItemToCart = () => {
      const item = MENU.find(m => m.id === state.customizer.itemId);
      if (!item) return;
      const groups = getProductCustomizationGroups(item);
      for (const g of groups) {
        if (g.type === 'single' && g.required !== false && (!state.customizer.selected[g.id] || !state.customizer.selected[g.id].name)) {
          showToast(`Please select your ${g.name}`);
          return;
        }
      }
      let unitPrice = item.price;
      const summaryParts = [];
      groups.forEach(g => {
        const sel = state.customizer.selected[g.id];
        if (!sel) return;
        if (g.type === 'single' && sel.name) {
          unitPrice += sel.price || 0;
          summaryParts.push(`${sel.name}${sel.price > 0 ? ` (+₹${sel.price})` : ''}`);
        } else if (g.type === 'multiple') {
          Object.keys(sel).forEach(k => {
            unitPrice += sel[k];
            summaryParts.push(`${k} (+₹${sel[k]})`);
          });
        }
      });
      const opts = { groups: JSON.parse(JSON.stringify(state.customizer.selected)), summary: summaryParts.join(' · ') || 'Standard', pref: summaryParts[0] || 'Standard' };
      const cartKey = generateCartKey(item, opts);
      const qty = state.customizer.qty || 1;
      if (state.customizer.editingCartKey) {
        const oldKey = state.customizer.editingCartKey;
        state.customizer.editingCartKey = null;
        if (oldKey !== cartKey) {
          delete state.cart[oldKey];
          if (state.cart[cartKey]) state.cart[cartKey].qty += qty;
          else state.cart[cartKey] = { item, opts, price: unitPrice, qty };
        } else {
          state.cart[cartKey] = { item, opts, price: unitPrice, qty };
        }
      } else {
        if (!state.cart[cartKey]) state.cart[cartKey] = { item, opts, price: unitPrice, qty };
        else state.cart[cartKey].qty += qty;
      }
      updateGlobalCartState();
      renderCart();
      updateCardUI(item.id);
      const addBtn = document.getElementById('btn-customizer-add');
      if (addBtn && typeof gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo(addBtn, { scale: 0.95 }, { scale: 1, duration: 0.24, ease: 'back.out(2)', clearProps: 'transform' });
      }
      const cardThumb = document.getElementById(`card-${item.id}`)?.querySelector('.swiggy-thumb-box');
      const cardRect = cardThumb ? cardThumb.getBoundingClientRect() : null;
      const isCardVisible = cardRect && cardRect.width > 0 && cardRect.bottom > 64 && cardRect.top < (window.innerHeight - 64);
      const flyOrigin = isCardVisible ? cardThumb : (document.getElementById('custom-sheet-image') || addBtn);
      if (flyOrigin) {
        triggerFlyToCart(flyOrigin, { img: item.img, qty });
      }
      showAddedCartToast(item, qty, opts.summary);
      closeCustomizeSheet();
    };

    function getActivePrefQty(itemId) {
      let sum = 0;
      for (const k in state.cart) if (k === itemId || k.startsWith(itemId + '_')) sum += state.cart[k].qty;
      return sum;
    }
    window.getActivePrefQty = getActivePrefQty;

    window.handleSwiggyStepClick = (itemId, delta, event) => {
      if (event) event.stopPropagation();
      const item = MENU.find(m => m.id === itemId);
      if (!item) return;
      if (delta < 0 && getActivePrefQty(itemId) === 0) return;
      if (event && event.currentTarget) animateStepFeedback(event.currentTarget, delta > 0);
      if (hasProductCustomizations(item)) {
        if (delta > 0) { openCustomizeSheet(itemId); return; }
        const keys = Object.keys(state.cart).filter(k => k === itemId || k.startsWith(itemId + '_'));
        if (!keys.length) return;
        const lastKey = keys[keys.length - 1];
        state.cart[lastKey].qty += delta;
        if (state.cart[lastKey].qty <= 0) delete state.cart[lastKey];
        updateGlobalCartState();
        renderCart();
        updateCardUI(itemId);
      } else {
        if (!state.cart[itemId]) {
          if (delta < 0) return;
          state.cart[itemId] = { item, opts: null, price: item.price, qty: 0 };
        }
        state.cart[itemId].qty += delta;
        if (state.cart[itemId].qty <= 0) delete state.cart[itemId];
        updateGlobalCartState();
        renderCart();
        updateCardUI(itemId);
        if (delta > 0) {
          const cardEl = document.getElementById(`card-${item.id}`);
          const cardThumb = cardEl?.querySelector('.swiggy-thumb-box');
          const flyOrigin = cardThumb || cardEl || event?.currentTarget || event?.target;
          if (flyOrigin) {
            triggerFlyToCart(flyOrigin, { img: item.img, qty: 1 });
          }
          showAddedCartToast(item, 1, 'Standard');
        }
      }
    };

    function updateGlobalCartState() {
      let count = 0, subtotal = 0;
      Object.values(state.cart).forEach(e => { count += e.qty; subtotal += e.qty * e.price; });
      state.cartSubtotal = subtotal;
      const badge = document.getElementById('nav-qty');
      if (badge) {
        badge.innerText = count > 0 ? count : '';
        badge.classList.toggle('has-items', count > 0);
        badge.setAttribute('aria-hidden', count > 0 ? 'false' : 'true');
      }
    }

    function updateCardUI(itemId) {
      const card = document.getElementById(`card-${itemId}`);
      if (!card) return;
      const activeQty = getActivePrefQty(itemId);
      const stepper = card.querySelector(`#stepper-${itemId}`);
      const valEl = card.querySelector(`#val-${itemId}`);
      const minusBtn = stepper ? stepper.querySelector('.minus-btn') : null;
      card.classList.toggle('in-basket', activeQty > 0);
      if (valEl) { valEl.innerText = activeQty; valEl.classList.toggle('has-qty', activeQty > 0); }
      if (stepper) stepper.classList.toggle('active', activeQty > 0);
      if (minusBtn) minusBtn.classList.toggle('disabled', activeQty === 0);
    }

    /* Basket Rendering */
    function groupCartEntriesByProduct(cartMap) {
      const grouped = new Map();
      Object.entries(cartMap || {}).forEach(([cartKey, entry]) => {
        if (!entry || !entry.item) return;
        const id = entry.item.id;
        if (!grouped.has(id)) grouped.set(id, { item: entry.item, variations: [], totalQty: 0, totalPrice: 0 });
        const g = grouped.get(id);
        g.variations.push({ cartKey, entry });
        g.totalQty += entry.qty;
        g.totalPrice += entry.qty * entry.price;
      });
      return Array.from(grouped.values());
    }

    function parseVariationPricing(entry) {
      const { item, opts, qty, price } = entry;
      const basePrice = item.price || 0;
      const optsText = opts ? (opts.summary || opts.pref || '') : '';
      const parts = optsText ? optsText.split(' · ').map(s => s.trim()).filter(Boolean) : [];
      const includedPrefs = [], paidAddons = [];
      let addonSum = 0;
      parts.forEach(p => {
        const m = p.match(/^(.*?)(?:\s*(?:\(\+₹(\d+)\)|\+₹(\d+)))?$/);
        if (m && (m[2] || m[3])) {
          const addPrice = parseInt(m[2] || m[3], 10);
          addonSum += addPrice;
          paidAddons.push({ label: m[1].trim(), price: addPrice });
        } else {
          includedPrefs.push({ label: p, price: 0 });
        }
      });
      return { basePrice, addonsCost: Math.max(addonSum, price - basePrice), unitPrice: price, subtotal: qty * price, optsText, includedPrefs, paidAddons };
    }

    if (!window._openCartDishIds) window._openCartDishIds = new Set();
    window.toggleCartProductCard = (itemId) => {
      const card = document.getElementById(`cart-card-${itemId}`);
      if (!card) return;
      const shouldOpen = !card.classList.contains('open');
      card.classList.toggle('open', shouldOpen);
      card.querySelector('.cart-morph-trigger')?.setAttribute('aria-expanded', String(shouldOpen));
      if (shouldOpen) window._openCartDishIds.add(itemId);
      else window._openCartDishIds.delete(itemId);
      updateCartAccordionState();
    };

    window.toggleAllCartProductCards = () => {
      const cards = [...document.querySelectorAll('#cart-items-render .cart-morph-card')];
      if (!cards.length) return;
      const anyClosed = cards.some(c => !c.classList.contains('open'));
      cards.forEach(c => {
        c.classList.toggle('open', anyClosed);
        c.querySelector('.cart-morph-trigger')?.setAttribute('aria-expanded', String(anyClosed));
        const id = c.getAttribute('data-item-id');
        if (id) anyClosed ? window._openCartDishIds.add(id) : window._openCartDishIds.delete(id);
      });
      updateCartAccordionState();
    };

    function updateCartAccordionState() {
      const cards = [...document.querySelectorAll('#cart-items-render .cart-morph-card')];
      const openCount = cards.filter(c => c.classList.contains('open')).length;
      const counter = document.getElementById('cart-open-counter');
      if (counter) counter.textContent = `${openCount} OF ${cards.length} ITEMS OPEN`;
      const btn = document.getElementById('cart-toggle-all-btn');
      if (btn) {
        const allOpen = cards.length > 0 && openCount === cards.length;
        btn.classList.toggle('all-open', allOpen);
        const span = btn.querySelector('span');
        if (span) span.textContent = allOpen ? 'COLLAPSE ALL' : 'EXPAND ALL';
      }
    }

    function renderCart() {
      const cartEl = document.getElementById('cart-items-render');
      if (!cartEl) return;
      const groups = groupCartEntriesByProduct(state.cart);
      if (groups.length === 0) {
        cartEl.innerHTML = `
          <div class="cart-island-card cart-empty-card" style="text-align:center;padding:38px 20px;">
            <div style="font-family:var(--font-brand);font-size:23px;font-weight:800;color:var(--ink-primary);margin-bottom:6px;">Your basket is empty</div>
            <p style="font-size:14px;font-weight:500;color:var(--ink-secondary);max-width:300px;margin:0 auto 20px;">Pick a chai or warm bun from this week&rsquo;s menu to start your Saturday order.</p>
            <button type="button" class="hero-cta-btn" style="min-height:44px;font-size:14px;padding:0 24px;" onclick="switchTab('menu')">Browse menu</button>
          </div>`;
        return;
      }

      const totalCount = groups.reduce((acc, g) => acc + g.totalQty, 0);
      state.cartSubtotal = groups.reduce((acc, g) => acc + g.totalPrice, 0);
      const openCount = groups.filter(g => window._openCartDishIds.has(g.item.id)).length;
      const allOpen = openCount === groups.length;

      cartEl.innerHTML = `
        <div class="cart-header-section">
          <div style="display:flex;align-items:center;gap:12px;">
            <button type="button" onclick="switchTab('menu')" class="cart-header-back-btn" aria-label="Back to menu">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </button>
            <h2 class="cart-header-title">Your Basket</h2>
          </div>
          <button type="button" class="cart-clear-pill-btn" onclick="clearCart()">Clear (${totalCount})</button>
        </div>
        <div class="checkout-controls-bar">
          <span id="cart-open-counter" class="story-counter">${openCount} OF ${groups.length} ITEMS OPEN</span>
          <button type="button" id="cart-toggle-all-btn" class="story-toggle-all-btn ${allOpen ? 'all-open' : ''}" onclick="toggleAllCartProductCards()">
            <span>${allOpen ? 'COLLAPSE ALL' : 'EXPAND ALL'}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
        </div>
        <div class="cart-morph-stack">
          ${groups.map(group => {
        const { item, variations, totalQty, totalPrice } = group;
        const isOpen = window._openCartDishIds.has(item.id);
        const multi = variations.length > 1;
        const safeItemId = escapeHtml(item.id);
        const safeItemName = escapeHtml(item.name);
        const safeImg = escapeHtml(safeImgUrl(item.img));
        return `
              <div id="cart-card-${safeItemId}" class="cart-morph-card ${isOpen ? 'open' : ''}" data-item-id="${safeItemId}">
                <button type="button" class="cart-morph-trigger" aria-expanded="${isOpen}" data-item-id="${safeItemId}" onclick="toggleCartProductCard(this.dataset.itemId)">
                  <img src="${safeImg}" class="cart-island-thumb" alt="${safeItemName}" onerror="this.src='./assets/logo_v3.png'">
                  <div class="cart-island-meta">
                    <div class="cart-dish-title-row">
                      <span class="cart-island-title">${formatBrandHtml(item.name)}</span>
                      ${multi ? `<span class="cart-dish-style-pill">${totalQty}x · ${variations.length} custom</span>` : ''}
                    </div>
                  </div>
                  <div class="cart-morph-right">
                    <span class="cart-island-subtotal">₹${totalPrice}</span>
                    <svg class="cart-morph-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                </button>
                <div class="cart-morph-panel">
                  <div class="cart-morph-panel-inner">
                    <div class="cart-morph-body">
                      <div class="cart-dish-styles-list">
                        ${variations.map(({ cartKey, entry }) => {
          const { basePrice, addonsCost, includedPrefs, paidAddons } = parseVariationPricing(entry);
          const safeCartKey = escapeHtml(cartKey);
          const cookingNote = String(entry.cookingNote || '');
          const safeCookingNote = escapeHtml(cookingNote);
          const hasNote = cookingNote.trim().length > 0;
          const noteOpen = Boolean(window._openCookingNoteKeys && window._openCookingNoteKeys.has(cartKey)) || hasNote;
          return `
                            <div class="cart-style-entry" data-cart-key="${safeCartKey}">
                              <div class="cart-bifurcated-glass">
                                <div class="cart-bifurcate-group">
                                  <div class="cart-bifurcate-header"><span class="cart-bifurcate-label">Preferences</span></div>
                                  <div class="cart-timeline-row">
                                    <span class="cart-timeline-row-left"><span class="cart-timeline-dot"></span><span>Base price</span></span>
                                    <span class="cart-timeline-price">₹${basePrice}</span>
                                  </div>
                                  ${includedPrefs.map(p => `
                                    <div class="cart-timeline-row">
                                      <span class="cart-timeline-row-left"><span class="cart-timeline-dot"></span><span>${escapeHtml(p.label)}</span></span>
                                      <span class="cart-timeline-price cart-timeline-zero">₹0</span>
                                    </div>`).join('')}
                                </div>
                                ${paidAddons.length ? `
                                  <div class="cart-bifurcate-divider"></div>
                                  <div class="cart-bifurcate-group">
                                    <div class="cart-bifurcate-header">
                                      <span class="cart-bifurcate-label">Add-ons</span>
                                    </div>
                                    ${paidAddons.map(a => `
                                      <div class="cart-timeline-row">
                                        <span class="cart-timeline-row-left"><span class="cart-timeline-dot dot-addon"></span><span>${escapeHtml(a.label)}</span></span>
                                        <span class="cart-timeline-price">+₹${a.price}</span>
                                      </div>`).join('')}
                                  </div>` : ''}
                                <div class="cart-entry-summary-band">
                                  ${addonsCost > 0 ? `
                                    <div class="cart-entry-meta-row">
                                      <span>Base ₹${basePrice} + Add-ons total ₹${addonsCost}</span>
                                      <span class="cart-entry-meta-unit">₹${entry.price} / unit</span>
                                    </div>` : ''}
                                  <div class="cart-entry-subtotal-row">
                                    <span class="cart-entry-subtotal-label">${entry.qty > 1 ? `Item subtotal (₹${entry.price} &times; ${entry.qty})` : 'Item subtotal'}</span>
                                    <span class="cart-entry-subtotal-val">₹${entry.qty * entry.price}</span>
                                  </div>
                                </div>
                              </div>
                              <div class="cart-island-bottom">
                                <div class="cart-bottom-actions">
                                  ${item.customizable ? `
                                    <button type="button" class="cart-island-customise-btn" data-cart-key="${safeCartKey}" onclick="openCustomizeSheetForCartKey(this.dataset.cartKey)">
                                      <span>Change options</span>
                                    </button>` : ''}
                                  <button type="button" class="cart-cook-note-trigger ${hasNote ? 'has-note' : ''}" data-cart-key="${safeCartKey}" aria-expanded="${noteOpen ? 'true' : 'false'}" onclick="toggleCartCookingNote(this.dataset.cartKey, this)">
                                    <span>Cooking instructions</span>
                                  </button>
                                </div>
                                <div class="cart-island-stepper">
                                  <button type="button" class="cart-island-step-btn" data-cart-key="${safeCartKey}" onclick="updateCartItemQty(this.dataset.cartKey, -1)" aria-label="Decrease quantity">&minus;</button>
                                  <span class="cart-island-step-val">${entry.qty}</span>
                                  <button type="button" class="cart-island-step-btn" data-cart-key="${safeCartKey}" onclick="updateCartItemQty(this.dataset.cartKey, 1)" aria-label="Increase quantity">+</button>
                                </div>
                              </div>
                              <div class="cart-cook-note-drawer ${noteOpen ? 'open' : ''}">
                                <div class="cart-cook-note-drawer-inner">
                                  <div class="cart-cook-note-box">
                                    <input type="text" class="cart-cook-note-input" maxlength="120" value="${safeCookingNote}" placeholder="Add cooking note (e.g. less sugar, extra hot)..." data-cart-key="${safeCartKey}" oninput="updateCartCookingNote(this.dataset.cartKey, this.value, this)" aria-label="Cooking instructions for ${safeItemName}">
                                    <button type="button" class="cart-cook-note-clear ${hasNote ? 'visible' : ''}" data-cart-key="${safeCartKey}" onclick="clearCartCookingNote(this.dataset.cartKey, this)" aria-label="Clear cooking instructions">&times;</button>
                                  </div>
                                </div>
                              </div>
                            </div>`;
        }).join('')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>`;
      }).join('')}
        </div>
        <div class="cart-island-dock" style="margin-top:8px;">
          <div class="cart-island-dock-row">
            <span class="cart-island-dock-label">Estimated Total (${totalCount} item${totalCount !== 1 ? 's' : ''})</span>
            <span class="cart-island-dock-total">₹${state.cartSubtotal}</span>
          </div>
          ${getStoreMode() === 'prepping'
          ? `<button type="button" class="cart-island-cta-btn" onclick="showToast('Kitchen is prepping deliveries. New orders paused.')">Prepping deliveries</button>`
          : getStoreMode() === 'closed'
            ? `<button type="button" class="cart-island-cta-btn" onclick="showToast('Orders are closed this week.')">Orders closed this week</button>`
            : `<button type="button" class="cart-island-cta-btn" onclick="goToCheckout()"><span>Continue to checkout</span></button>`}
        </div>`;
    }

    window._openCookingNoteKeys = new Set();

    window.toggleCartCookingNote = (cartKey, btnEl) => {
      if (!cartKey) return;
      const entryEl = btnEl ? btnEl.closest('.cart-style-entry') : null;
      const drawer = entryEl ? entryEl.querySelector('.cart-cook-note-drawer') : null;
      if (!drawer) return;
      const nextOpen = !drawer.classList.contains('open');
      drawer.classList.toggle('open', nextOpen);
      if (btnEl) btnEl.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      if (nextOpen) {
        window._openCookingNoteKeys.add(cartKey);
        const input = drawer.querySelector('.cart-cook-note-input');
        if (input) setTimeout(() => input.focus(), 60);
      } else {
        window._openCookingNoteKeys.delete(cartKey);
      }
    };

    window.updateCartCookingNote = (cartKey, value, inputEl) => {
      if (!cartKey || !state.cart[cartKey]) return;
      const clean = String(value ?? '');
      state.cart[cartKey].cookingNote = clean;
      const hasNote = clean.trim().length > 0;
      const entryEl = inputEl ? inputEl.closest('.cart-style-entry') : null;
      if (entryEl) {
        entryEl.querySelector('.cart-cook-note-trigger')?.classList.toggle('has-note', hasNote);
        entryEl.querySelector('.cart-cook-note-clear')?.classList.toggle('visible', hasNote);
      }
    };

    window.clearCartCookingNote = (cartKey, btnEl) => {
      if (!cartKey || !state.cart[cartKey]) return;
      state.cart[cartKey].cookingNote = '';
      const entryEl = btnEl ? btnEl.closest('.cart-style-entry') : null;
      const input = entryEl ? entryEl.querySelector('.cart-cook-note-input') : null;
      if (input) {
        input.value = '';
        input.focus();
      }
      if (entryEl) {
        entryEl.querySelector('.cart-cook-note-trigger')?.classList.remove('has-note');
        entryEl.querySelector('.cart-cook-note-clear')?.classList.remove('visible');
      }
    };

    window.updateCartItemQty = (cartKey, delta) => {
      if (!state.cart[cartKey]) return;
      const itemId = state.cart[cartKey].item.id;
      state.cart[cartKey].qty += delta;
      if (state.cart[cartKey].qty <= 0) {
        delete state.cart[cartKey];
        window._openCookingNoteKeys.delete(cartKey);
      }
      updateGlobalCartState();
      renderCart();
      updateCardUI(itemId);
    };

    window.clearCart = () => {
      state.cart = {};
      window._openCartDishIds.clear();
      window._openCookingNoteKeys.clear();
      updateGlobalCartState();
      renderCart();
      MENU.forEach(item => updateCardUI(item.id));
      showToast('Basket cleared');
    };

    const ALLOWED_PRODUCT_TAGS = {
      'bestseller': 'Bestseller',
      'chefs special': 'Chefs special',
      "chef's special": 'Chefs special',
      'new': 'New',
      'popular': 'Popular'
    };

    function getProductTagsList(item) {
      if (!item) return [];
      const raw = Array.isArray(item.tags)
        ? item.tags
        : (item.badge ? String(item.badge).split(',') : []);
      const seen = new Set();
      const out = [];
      raw.forEach(t => {
        const clean = String(t || '').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u2605\u2728\uFE0F]/gu, '').trim();
        if (!clean) return;
        const canonical = ALLOWED_PRODUCT_TAGS[clean.toLowerCase()];
        if (!canonical) return;
        const key = canonical.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          out.push(canonical);
        }
      });
      return out;
    }

    function getProductTagClass(tag) {
      const lower = String(tag || '').toLowerCase();
      if (lower.includes('chef') || lower.includes('special')) return 'tag-chefs-special';
      if (lower.includes('new') || lower.includes('fresh')) return 'tag-new';
      if (lower.includes('popular')) return 'tag-popular';
      return '';
    }

    /* Menu Catalogue Render */
    function initMenuGrid() {
      const mode = getStoreMode();
      let html = `
        <div class="menu-header-block">
          <h2 class="boutique-screen-title">This Week&rsquo;s Menu</h2>
        </div>`;

      if (mode === 'prepping') {
        html += `<div class="store-prepping-banner"><strong>Prepping Saturday deliveries</strong><p style="margin:4px 0 0;font-size:13.5px;">${escapeHtml(state.storeStatus.preppingNotice || 'New orders are paused while we pack deliveries.')}</p></div>`;
      } else if (mode === 'closed') {
        html += `<div class="store-closed-banner"><strong>Orders paused this week</strong><p style="margin:4px 0 0;font-size:13.5px;">${escapeHtml(state.storeStatus.closedNotice || 'Browsing mode only.')}</p></div>`;
      }

      CATEGORIES.forEach(cat => {
        const items = MENU.filter(m => m.cat === cat.id && m.inStock !== false);
        if (!items.length) return;
        html += `
          <div class="boutique-cat-wrap">
            <div class="boutique-cat-header">
              <h2 class="category-title">${formatBrandHtml(cat.name)}</h2>
            </div>
          </div>
          <div class="menu-grid">
            ${items.map(item => {
          const activeQty = getActivePrefQty(item.id);
          const tags = getProductTagsList(item);
          const isCustomisable = hasProductCustomizations(item);
          const safeId = escapeHtml(item.id);
          const safeName = escapeHtml(item.name);
          const safeDesc = escapeHtml(item.desc);
          const safeImg = escapeHtml(safeImgUrl(item.img));
          const cardAttrs = isCustomisable
            ? `onclick="openCustomizeSheet(this.dataset.itemId)" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openCustomizeSheet(this.dataset.itemId);}"`
            : '';
          return `
                <article class="prod-card ${isCustomisable ? '' : 'prod-card-plain'}" id="card-${safeId}" data-item-id="${safeId}" ${cardAttrs}>
                  <div class="card-sheen"></div>
                  <div class="swiggy-card-row">
                    <div class="swiggy-info-col">
                      <div class="swiggy-info-top">
                        <div class="swiggy-head-row">
                          <h3 class="swiggy-item-name">${formatBrandHtml(item.name)}</h3>
                          ${tags.length ? `<div class="card-badges-row">${tags.map(t => `<span class="card-badge-pill ${getProductTagClass(t)}">${escapeHtml(String(t))}</span>`).join('')}</div>` : ''}
                        </div>
                        <p class="swiggy-item-desc">${safeDesc}</p>
                      </div>
                      <div class="swiggy-card-footer">
                        <div class="swiggy-footer-meta">
                          <div class="swiggy-item-price">₹${Number(item.price) || 0}</div>
                          ${isCustomisable ? `<span class="footer-meta-sep" aria-hidden="true">&middot;</span><span class="stepper-custom-label">Customisable</span>` : ''}
                        </div>
                        <div class="swiggy-stepper ${activeQty > 0 ? 'active' : ''}" id="stepper-${safeId}" onclick="event.stopPropagation()">
                          <button type="button" class="swiggy-step-btn minus-btn ${activeQty === 0 ? 'disabled' : ''}" data-item-id="${safeId}" onclick="handleSwiggyStepClick(this.dataset.itemId, -1, event)" aria-label="Decrease ${safeName} quantity">&minus;</button>
                          <span class="swiggy-step-val ${activeQty > 0 ? 'has-qty' : ''}" id="val-${safeId}">${activeQty}</span>
                          <button type="button" class="swiggy-step-btn plus-btn" data-item-id="${safeId}" onclick="handleSwiggyStepClick(this.dataset.itemId, 1, event)" aria-label="Increase ${safeName} quantity">+</button>
                        </div>
                      </div>
                    </div>
                    <div class="swiggy-thumb-col">
                      <div class="swiggy-thumb-box">
                        <img src="${safeImg}" loading="eager" decoding="async" class="swiggy-img" alt="${safeName}" onerror="this.src='./assets/logo_v3.png'">
                      </div>
                    </div>
                  </div>
                </article>`;
        }).join('')}
          </div>`;
      });

      const mc = document.getElementById('menu-container');
      if (mc) mc.innerHTML = html;
      MENU.forEach(item => updateCardUI(item.id));
      updateStoreStatusBanner();
      initMagneticCardPhysics();
    }
    window.initMenuGrid = initMenuGrid;

    /* Checkout Navigation & Progressive Stepper */
    window.goToCheckout = () => {
      const mode = getStoreMode();
      if (mode === 'prepping' || mode === 'closed') {
        showToast(mode === 'prepping' ? 'Kitchen is preparing deliveries.' : 'Orders are closed this week.');
        return;
      }
      populateSocietiesDropdown();
      loadSavedAddress();
      resetDeliverySlot();
      resetPaymentMethod();
      calculateFinalTotal();
      initCheckoutProgression();
      switchTab('checkout');
    };

    function calculateFinalTotal() {
      const socSelect = document.getElementById('checkout-society');
      const placeBtn = document.getElementById('btn-place-order');
      const mode = getStoreMode();
      const freeThreshold = (state.deliverySettings && state.deliverySettings.freeDeliveryThreshold) || 0;

      const receiptEl = document.getElementById('checkout-receipt-items');
      if (receiptEl) {
        const groups = groupCartEntriesByProduct(state.cart);
        receiptEl.innerHTML = groups.length === 0
          ? `<div style="font-size:12px;color:var(--ink-muted);text-align:center;padding:8px 0;">No items in basket</div>`
          : groups.flatMap(g => g.variations.map(({ entry }) => {
            const summary = entry.opts ? (entry.opts.summary || entry.opts.pref || '') : '';
            const note = String(entry.cookingNote || '').trim();
            return `
                <div class="receipt-line-item">
                  <div class="receipt-item-col">
                    <span class="receipt-item-qty-name">${entry.qty}&times; ${escapeHtml(entry.item.name)}</span>
                    ${summary ? `<span class="receipt-item-prefs">&bull; ${escapeHtml(summary)}</span>` : ''}
                    ${note ? `<span class="receipt-item-prefs">&bull; Note: ${escapeHtml(note)}</span>` : ''}
                  </div>
                  <span class="receipt-item-price">₹${entry.qty * entry.price}</span>
                </div>`;
          })).join('');
      }

      const nameVal = (document.getElementById('checkout-name')?.value || '').trim();
      const phoneDigits = (document.getElementById('checkout-phone')?.value || '').replace(/\D/g, '');
      const hasValidContact = nameVal.length >= 2 && phoneDigits.length === 10;
      const addrVal = (document.getElementById('checkout-address')?.value || '').trim();
      const otherAreaVal = (document.getElementById('checkout-other-area')?.value || '').trim();
      const isOtherArea = Boolean(socSelect && socSelect.value === '__other__');
      const hasValidAddress = isOtherArea ? (otherAreaVal.length >= 3 && addrVal.length >= 3) : (addrVal.length >= 2);
      const hasValidSlot = state.selectedSlot === 'morning' || state.selectedSlot === 'afternoon';
      const hasValidPayment = state.paymentMethod === 'upi' || state.paymentMethod === 'cod';
      const slotInd = document.getElementById('receipt-slot-indicator');
      if (slotInd) {
        slotInd.innerText = state.selectedSlot === 'afternoon' ? 'SATURDAY TEATIME (3-5 PM)'
          : state.selectedSlot === 'morning' ? 'SATURDAY MORNING (8-11 AM)' : 'SELECT DELIVERY SLOT';
      }

      document.getElementById('checkout-subtotal').innerText = `₹${state.cartSubtotal}`;

      if (socSelect && socSelect.value) {
        const opt = socSelect.options[socSelect.selectedIndex];
        const baseFee = parseInt(opt.getAttribute('data-fee'), 10) || 0;
        const socName = isOtherArea ? 'Custom Area' : opt.text.split('(')[0].trim();
        document.getElementById('checkout-dispatch-label').innerText = `${socName} Dispatch`;

        if (isOtherArea) {
          state.deliveryFee = 0;
          document.getElementById('checkout-delivery-fee').innerHTML = `<span style="font-size:11.5px;color:var(--brand-amber-ink);font-weight:700;">Confirmed on WhatsApp</span>`;
        } else if (freeThreshold > 0 && state.cartSubtotal >= freeThreshold) {
          state.deliveryFee = 0;
          document.getElementById('checkout-delivery-fee').innerHTML = `<span style="text-decoration:line-through;opacity:0.6;margin-right:6px;">₹${baseFee}</span><strong style="color:#16A34A;">FREE</strong>`;
        } else {
          state.deliveryFee = baseFee;
          document.getElementById('checkout-delivery-fee').innerText = `₹${baseFee}`;
        }

        const total = state.cartSubtotal + state.deliveryFee;
        document.getElementById('checkout-final-total').innerText = `₹${total}`;

        if (placeBtn) {
          cancelPlaceOrderHold();
          if (mode === 'prepping' || mode === 'closed') {
            placeBtn.disabled = true;
            placeBtn.classList.remove('is-armed', 'is-holding');
            placeBtn.classList.add('opacity-50', 'pointer-events-none');
            placeBtn.style.setProperty('--hold-p', '0');
            placeBtn.innerHTML = `<span class="hold-btn-layer">${mode === 'prepping' ? 'Prepping deliveries' : 'Orders closed'}</span>`;
          } else if (!hasValidContact) {
            placeBtn.disabled = true;
            placeBtn.classList.remove('is-armed', 'is-holding');
            placeBtn.classList.add('opacity-50', 'pointer-events-none');
            placeBtn.style.setProperty('--hold-p', '0');
            placeBtn.innerHTML = `<span class="hold-btn-layer">Enter name &amp; 10-digit mobile</span>`;
          } else if (!hasValidAddress) {
            placeBtn.disabled = true;
            placeBtn.classList.remove('is-armed', 'is-holding');
            placeBtn.classList.add('opacity-50', 'pointer-events-none');
            placeBtn.style.setProperty('--hold-p', '0');
            placeBtn.innerHTML = `<span class="hold-btn-layer">${isOtherArea ? 'Enter full address details' : 'Enter flat and building name'}</span>`;
          } else if (!hasValidSlot) {
            placeBtn.disabled = true;
            placeBtn.classList.remove('is-armed', 'is-holding');
            placeBtn.classList.add('opacity-50', 'pointer-events-none');
            placeBtn.style.setProperty('--hold-p', '0');
            placeBtn.innerHTML = `<span class="hold-btn-layer">Pick a delivery slot to continue</span>`;
          } else if (!hasValidPayment) {
            placeBtn.disabled = true;
            placeBtn.classList.remove('is-armed', 'is-holding');
            placeBtn.classList.add('opacity-50', 'pointer-events-none');
            placeBtn.style.setProperty('--hold-p', '0');
            placeBtn.innerHTML = `<span class="hold-btn-layer">Choose a payment method to continue</span>`;
          } else {
            placeBtn.disabled = false;
            placeBtn.classList.remove('opacity-50', 'pointer-events-none', 'is-holding');
            placeBtn.classList.add('is-armed');
            placeBtn.style.setProperty('--hold-p', '0');
            placeBtn.setAttribute('aria-label', `Hold to place the order for ₹${total}`);
            placeBtn.innerHTML = `
              <span class="hold-btn-layer">Hold to place the order &bull; ₹${total}</span>
              <span class="hold-btn-fill" aria-hidden="true">Hold to place the order &bull; ₹${total}</span>`;
          }
        }
      } else {
        state.deliveryFee = 0;
        document.getElementById('checkout-delivery-fee').innerText = '₹0';
        document.getElementById('checkout-final-total').innerText = `₹${state.cartSubtotal}`;
        document.getElementById('checkout-dispatch-label').innerText = 'Saturday society delivery';
        if (placeBtn) {
          cancelPlaceOrderHold();
          placeBtn.disabled = true;
          placeBtn.classList.remove('is-armed', 'is-holding');
          placeBtn.classList.add('opacity-50', 'pointer-events-none');
          placeBtn.style.setProperty('--hold-p', '0');
          placeBtn.innerHTML = '<span class="hold-btn-layer">Select your society to continue</span>';
        }
      }
      updateCheckoutCardSummaries();
    }
    window.calculateFinalTotal = calculateFinalTotal;

    function resetPaymentMethod() {
      state.paymentMethod = null;
      state.paymentStatus = 'unpaid';
      document.getElementById('pay-opt-upi')?.classList.remove('selected');
      document.getElementById('pay-opt-cod')?.classList.remove('selected');
      updateCheckoutCardSummaries();
    }
    window.resetPaymentMethod = resetPaymentMethod;

    window.selectPaymentMethod = (pm, fromClick = false) => {
      if (pm !== 'upi' && pm !== 'cod') {
        resetPaymentMethod();
        calculateFinalTotal();
        return;
      }
      state.paymentMethod = pm;
      state.paymentStatus = state.paymentMethod === 'upi' ? 'paid_upi' : 'unpaid';
      document.getElementById('pay-opt-upi')?.classList.toggle('selected', state.paymentMethod === 'upi');
      document.getElementById('pay-opt-cod')?.classList.toggle('selected', state.paymentMethod === 'cod');
      calculateFinalTotal();
      if (fromClick) setTimeout(() => advanceCheckoutStep('payment', true), 240);
    };

    function resetDeliverySlot() {
      state.selectedSlot = null;
      document.getElementById('slot-morning')?.classList.remove('selected');
      document.getElementById('slot-afternoon')?.classList.remove('selected');
      if (!window._checkoutStepAdvanced) window._checkoutStepAdvanced = { contact: false, dest: false, slot: false };
      window._checkoutStepAdvanced.slot = false;
      updateCheckoutCardSummaries();
    }
    window.resetDeliverySlot = resetDeliverySlot;

    window.selectSlot = (slot, fromClick = false) => {
      if (slot !== 'morning' && slot !== 'afternoon') {
        resetDeliverySlot();
        calculateFinalTotal();
        return;
      }
      state.selectedSlot = slot;
      document.getElementById('slot-morning')?.classList.toggle('selected', slot === 'morning');
      document.getElementById('slot-afternoon')?.classList.toggle('selected', slot === 'afternoon');
      calculateFinalTotal();
      if (fromClick) setTimeout(() => advanceCheckoutStep('slot', true), 240);
    };

    const HOLD_TO_ORDER_MS = 1150;
    const _HOLD_COMPLETE_TOKEN = Symbol('holdComplete');
    let _holdRaf = null;
    let _holdDrainRaf = null;
    let _holdProgress = 0;
    let _holdStartTs = 0;
    let _holdTriggered = false;
    let _holdPointerId = null;
    let _lastHoldHintTs = 0;

    function notifyHoldRequired() {
      const now = performance.now();
      if (now - _lastHoldHintTs < 650) return;
      _lastHoldHintTs = now;
      showToast('Hold until the bar fills to place order');
    }

    function cancelPlaceOrderHold(drainSmooth = false) {
      if (_holdRaf) {
        cancelAnimationFrame(_holdRaf);
        _holdRaf = null;
      }
      _holdPointerId = null;
      const btn = document.getElementById('btn-place-order');
      if (btn) btn.classList.remove('is-holding');

      if (!drainSmooth || _holdProgress <= 0.01) {
        if (_holdDrainRaf) {
          cancelAnimationFrame(_holdDrainRaf);
          _holdDrainRaf = null;
        }
        _holdProgress = 0;
        if (btn) btn.style.setProperty('--hold-p', '0');
        return;
      }

      const startP = _holdProgress;
      const drainStart = performance.now();
      const drainMs = 200;
      const stepDrain = (now) => {
        const t = Math.min(1, (now - drainStart) / drainMs);
        const eased = startP * (1 - t);
        _holdProgress = eased;
        if (btn) btn.style.setProperty('--hold-p', eased.toFixed(4));
        if (t < 1) {
          _holdDrainRaf = requestAnimationFrame(stepDrain);
        } else {
          _holdProgress = 0;
          if (btn) btn.style.setProperty('--hold-p', '0');
          _holdDrainRaf = null;
        }
      };
      if (_holdDrainRaf) cancelAnimationFrame(_holdDrainRaf);
      _holdDrainRaf = requestAnimationFrame(stepDrain);
    }

    function initHoldPlaceOrder() {
      const btn = document.getElementById('btn-place-order');
      if (!btn || btn._holdInit) return;
      btn._holdInit = true;

      const startHold = () => {
        if (btn.disabled || btn.classList.contains('pointer-events-none') || !btn.classList.contains('is-armed')) return;
        if (_holdRaf) return;
        if (_holdDrainRaf) {
          cancelAnimationFrame(_holdDrainRaf);
          _holdDrainRaf = null;
        }
        _holdTriggered = false;
        _holdProgress = 0;
        _holdStartTs = performance.now();
        btn.classList.add('is-holding');

        const tick = (now) => {
          if (btn.disabled || !btn.classList.contains('is-armed')) {
            cancelPlaceOrderHold(false);
            return;
          }
          const elapsed = now - _holdStartTs;
          const p = Math.min(1, elapsed / HOLD_TO_ORDER_MS);
          _holdProgress = p;
          btn.style.setProperty('--hold-p', p.toFixed(4));

          if (p >= 1 && elapsed >= HOLD_TO_ORDER_MS - 30) {
            _holdRaf = null;
            _holdTriggered = true;
            _holdPointerId = null;
            btn.classList.remove('is-holding');
            if (navigator.vibrate) {
              try { navigator.vibrate(18); } catch (e) { }
            }
            window.placeOrder(_HOLD_COMPLETE_TOKEN);
            return;
          }
          _holdRaf = requestAnimationFrame(tick);
        };
        _holdRaf = requestAnimationFrame(tick);
      };

      const stopHold = (showHintIfTapped = true) => {
        if (_holdTriggered) {
          _holdTriggered = false;
          return;
        }
        const wasHolding = Boolean(_holdRaf);
        const elapsed = wasHolding ? (performance.now() - _holdStartTs) : 0;
        cancelPlaceOrderHold(true);
        if (wasHolding && showHintIfTapped && elapsed < HOLD_TO_ORDER_MS) {
          notifyHoldRequired();
        }
      };

      // Never allow plain clicks (mouse, touch click synthesis, or btn.click()) to place an order
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (!btn.disabled && btn.classList.contains('is-armed') && !_holdTriggered) {
          notifyHoldRequired();
        }
      });

      btn.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (btn.disabled || !btn.classList.contains('is-armed')) return;
        _holdPointerId = e.pointerId;
        startHold();
      });

      btn.addEventListener('pointermove', (e) => {
        if (!_holdRaf || (_holdPointerId !== null && e.pointerId !== _holdPointerId)) return;
        const r = btn.getBoundingClientRect();
        if (e.clientX < r.left - 4 || e.clientX > r.right + 4 || e.clientY < r.top - 4 || e.clientY > r.bottom + 4) {
          stopHold(false);
        }
      });

      btn.addEventListener('pointerup', (e) => {
        if (_holdPointerId !== null && e.pointerId !== _holdPointerId) return;
        stopHold(true);
      });

      btn.addEventListener('pointerleave', () => stopHold(false));
      btn.addEventListener('pointercancel', () => stopHold(false));

      btn.addEventListener('keydown', (e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      });

      btn.addEventListener('keyup', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          stopHold(true);
        }
      });

      btn.addEventListener('blur', () => stopHold(false));
    }

    window.placeOrder = async (holdToken) => {
      if (holdToken !== _HOLD_COMPLETE_TOKEN || _holdProgress < 1) {
        const btn = document.getElementById('btn-place-order');
        if (btn && !btn.disabled && btn.classList.contains('is-armed')) notifyHoldRequired();
        return;
      }
      const mode = getStoreMode();
      if (mode === 'prepping' || mode === 'closed') return;
      if (state.selectedSlot !== 'morning' && state.selectedSlot !== 'afternoon') {
        showToast('Please select a Saturday Delivery Slot');
        setActiveCheckoutCard('checkout-card-slot');
        return;
      }
      if (state.paymentMethod !== 'upi' && state.paymentMethod !== 'cod') {
        showToast('Please select a Payment Method');
        setActiveCheckoutCard('checkout-card-payment');
        return;
      }
      const fullName = (document.getElementById('checkout-name')?.value || '').trim();
      const phoneDigits = (document.getElementById('checkout-phone')?.value || '').replace(/\D/g, '');
      const rawSoc = document.getElementById('checkout-society')?.value || '';
      const rawAddr = (document.getElementById('checkout-address')?.value || '').trim();
      const otherArea = (document.getElementById('checkout-other-area')?.value || '').trim();
      const otherLandmark = (document.getElementById('checkout-other-landmark')?.value || '').trim();
      const isOtherSoc = rawSoc === '__other__';

      if (fullName.length < 2 || phoneDigits.length !== 10) {
        onCheckoutPhoneBlur();
        showToast('Please enter your name and 10-digit WhatsApp number');
        setActiveCheckoutCard('checkout-card-contact');
        return;
      }
      if (!rawSoc || (isOtherSoc ? (otherArea.length < 3 || rawAddr.length < 3) : rawAddr.length < 2)) {
        showToast(isOtherSoc ? 'Please enter your complete street and building details' : 'Please select society and flat details');
        setActiveCheckoutCard('checkout-card-dest');
        return;
      }
      const phone = phoneDigits;
      const society = isOtherSoc ? `Other (${otherArea})` : rawSoc;
      const address = isOtherSoc
        ? `${rawAddr}, ${otherArea}${otherLandmark ? ' (Near ' + otherLandmark + ')' : ''}`
        : rawAddr;
      const instructions = (document.getElementById('checkout-instructions')?.value || '').trim() || '';
      const slotText = state.selectedSlot === 'morning' ? '8:00 AM - 11:00 AM' : '3:00 PM - 5:00 PM';
      const finalTotal = state.cartSubtotal + state.deliveryFee;

      const randHex = typeof crypto !== 'undefined' && crypto.getRandomValues
        ? Array.from(crypto.getRandomValues(new Uint8Array(3)), b => b.toString(16).padStart(2, '0')).join('').toUpperCase()
        : Date.now().toString(16).slice(-6).toUpperCase();
      let orderId = 'ORD-' + randHex;

      const buildMessages = (ordId, ordItems, ordSub, ordFee, ordTotal) => {
        const formatItemVariant = (it) => {
          const qty = Math.max(1, Number(it.qty) || 1);
          const unitPrice = Number(it.price) || 0;
          const menuItem = MENU.find(m => m.id === it.id);
          const basePrice = Number(it.basePrice ?? menuItem?.price ?? unitPrice);
          const addonPerUnit = Math.max(0, unitPrice - basePrice);
          const lineTotal = qty * unitPrice;

          // Split flat summary string into Prefs (₹0) vs Add-ons (+₹)
          const rawTokens = it.pref
            ? String(it.pref).split(' · ').map(s => s.trim()).filter(Boolean)
            : [];
          const prefsList = [];
          const addonsList = [];
          rawTokens.forEach(tok => {
            if (/\(\+₹\d+\)$/.test(tok)) addonsList.push(tok);
            else prefsList.push(tok);
          });

          const priceBreakdown = addonPerUnit > 0
            ? `₹${basePrice} base + ₹${addonPerUnit} add-ons = ₹${unitPrice}/unit`
            : `₹${basePrice} base`;
          const qtyMultiplier = qty > 1 ? ` × ${qty}` : '';

          return {
            qty,
            lineTotal,
            priceFormula: `${priceBreakdown}${qtyMultiplier}`,
            prefsText: prefsList.join(' · '),
            addonsText: addonsList.join(', '),
            cookingNote: String(it.cookingNote || '').trim()
          };
        };

        // Group variants of the same product together in order of appearance
        const groupedMap = new Map();
        ordItems.forEach(it => {
          const key = it.id || it.name;
          if (!groupedMap.has(key)) {
            groupedMap.set(key, { name: it.name, variants: [] });
          }
          groupedMap.get(key).variants.push(formatItemVariant(it));
        });

        const plainItemBlocks = [];
        const waItemBlocks = [];
        let itemIdx = 1;

        groupedMap.forEach((grp) => {
          if (grp.variants.length === 1) {
            const v = grp.variants[0];
            let pBlock = `${itemIdx}. ${v.qty}x ${grp.name} — ₹${v.lineTotal}\n   Price: ${v.priceFormula}`;
            let wBlock = `${itemIdx}. *${v.qty}x ${grp.name}* — *₹${v.lineTotal}*\n   _Price:_ ${v.priceFormula}`;
            if (v.prefsText) {
              pBlock += `\n   Prefs: ${v.prefsText}`;
              wBlock += `\n   _Prefs:_ ${v.prefsText}`;
            }
            if (v.addonsText) {
              pBlock += `\n   Add-ons: ${v.addonsText}`;
              wBlock += `\n   _Add-ons:_ ${v.addonsText}`;
            }
            if (v.cookingNote) {
              pBlock += `\n   Cooking Instructions: ${v.cookingNote}`;
              wBlock += `\n   _Cooking Instructions:_ ${v.cookingNote}`;
            }
            plainItemBlocks.push(pBlock);
            waItemBlocks.push(wBlock);
          } else {
            const groupTotalQty = grp.variants.reduce((acc, v) => acc + v.qty, 0);
            const groupTotalAmt = grp.variants.reduce((acc, v) => acc + v.lineTotal, 0);
            let pBlock = `${itemIdx}. ${groupTotalQty}x ${grp.name} (${grp.variants.length} variants) — ₹${groupTotalAmt}`;
            let wBlock = `${itemIdx}. *${groupTotalQty}x ${grp.name}* (${grp.variants.length} variants) — *₹${groupTotalAmt}*`;
            grp.variants.forEach((v, vIdx) => {
              const letter = String.fromCharCode(97 + vIdx);
              pBlock += `\n   ${letter}) ${v.qty}x — ₹${v.lineTotal} (${v.priceFormula})`;
              wBlock += `\n   ${letter}) *${v.qty}x* — ₹${v.lineTotal} (${v.priceFormula})`;
              if (v.prefsText) {
                pBlock += `\n      Prefs: ${v.prefsText}`;
                wBlock += `\n      _Prefs:_ ${v.prefsText}`;
              }
              if (v.addonsText) {
                pBlock += `\n      Add-ons: ${v.addonsText}`;
                wBlock += `\n      _Add-ons:_ ${v.addonsText}`;
              }
              if (v.cookingNote) {
                pBlock += `\n      Cooking Instructions: ${v.cookingNote}`;
                wBlock += `\n      _Cooking Instructions:_ ${v.cookingNote}`;
              }
            });
            plainItemBlocks.push(pBlock);
            waItemBlocks.push(wBlock);
          }
          itemIdx++;
        });

        const totalUnits = ordItems.reduce((acc, it) => acc + (Math.max(1, Number(it.qty) || 1)), 0);
        const feeText = isOtherSoc
          ? 'Confirmed on WhatsApp'
          : (Number(ordFee) === 0 ? '₹0 (Free Delivery)' : `₹${ordFee}`);
        const cleanInstructions = instructions ? instructions.replace(/\s+/g, ' ').trim() : '';

        const plain =
          `NEW TEALICIOUS ORDER (${ordId})\n` +
          `Customer: ${fullName} · ${phone}\n` +
          `Society: ${society}\n` +
          `Address: ${address}\n` +
          `Slot: Saturday (${slotText})\n` +
          `Payment: ${paymentLabel}\n` +
          (cleanInstructions ? `Delivery Instructions: ${cleanInstructions}\n` : '') +
          `\nItems (${totalUnits} ${totalUnits === 1 ? 'unit' : 'units'}):\n` +
          `${plainItemBlocks.join('\n\n')}\n\n` +
          `Items Subtotal: ₹${ordSub}\n` +
          `Society Delivery Charge (${society}): ${feeText}\n` +
          `Total Payable: ₹${ordTotal}\n\n` +
          `Please confirm my Saturday Tealicious order.`;

        const wa = encodeURIComponent(
          `*NEW TEALICIOUS ORDER (${ordId})*\n` +
          `--------------------------\n` +
          `*Customer:* ${fullName} · ${phone}\n` +
          `*Society:* ${society}\n` +
          `*Address:* ${address}\n` +
          `*Slot:* Saturday (${slotText})\n` +
          `*Payment:* ${paymentLabel}\n` +
          (cleanInstructions ? `*Delivery Instructions:* ${cleanInstructions}\n` : '') +
          `\n*Items (${totalUnits} ${totalUnits === 1 ? 'unit' : 'units'}):*\n` +
          `${waItemBlocks.join('\n\n')}\n\n` +
          `*Items Subtotal:* ₹${ordSub}\n` +
          `*Society Delivery Charge (${society}):* ${feeText}\n` +
          `*Total Payable:* ₹${ordTotal}\n` +
          `--------------------------\n` +
          `Please confirm my Saturday Tealicious order!`
        );
        return { plain, waUrl: `https://wa.me/917738815546?text=${wa}` };
      };

      const paymentLabel = state.paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI';
      const initialItems = Object.values(state.cart).map(e => ({
        id: e.item.id, name: e.item.name, price: e.price, qty: e.qty,
        pref: e.opts?.summary || '', selectedGroups: e.opts?.groups || null,
        cookingNote: String(e.cookingNote || '').trim()
      }));

      const placeBtn = document.getElementById('btn-place-order');
      if (placeBtn) {
        placeBtn.disabled = true;
        placeBtn.style.pointerEvents = 'none';
        placeBtn.innerHTML = `<span class="btn-spinner"></span><span>Placing Your Order...</span>`;
      }

      if (document.getElementById('save-address-checkbox')?.checked) {
        try {
          localStorage.setItem('tealicious_saved_address', JSON.stringify({ name: fullName, phone, society: rawSoc, address: rawAddr, otherArea, otherLandmark, instructions }));
        } catch (e) { }
      }

      const orderRecord = {
        orderId,
        customerName: fullName, customerPhone: phone, deliverySociety: society, deliveryAddress: address,
        deliveryInstructions: instructions, deliverySlot: state.selectedSlot, slotText,
        orderMethod: state.orderMethod, paymentMethod: state.paymentMethod, paymentStatus: 'unpaid',
        status: 'incoming', kitchenAccepted: false, packed: false, delivered: false,
        items: initialItems,
        subtotal: state.cartSubtotal, deliveryFee: state.deliveryFee, finalTotal, createdAt: new Date().toISOString()
      };

      setOrderFlowLock(true);
      showOrderPlacingOverlay();

      let confirmedRecord = null;
      let previewOrder = false;
      const apiLive = USING_CUSTOM_ORDER_API ? true : window.TEALICIOUS_API_LIVE;
      if (HAS_HTTP_API && apiLive !== false) {
        try {
          const res = await fetch(ORDER_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderRecord)
          });
          if (res.ok) {
            const srv = await res.json().catch(() => null);
            if (srv && srv.order && srv.order.orderId) {
              confirmedRecord = srv.order;
            } else if (srv && srv.orderId) {
              confirmedRecord = { ...orderRecord, orderId: srv.orderId };
            } else {
              throw new Error('Missing server order ID');
            }
          } else if (apiLive === undefined && (res.status === 404 || res.status === 405 || res.status === 501)) {
            window.TEALICIOUS_API_LIVE = false;
            previewOrder = true;
            confirmedRecord = orderRecord;
          } else {
            const errData = await res.json().catch(() => null);
            hideOrderPlacingOverlay();
            setOrderFlowLock(false);
            showToast((errData && errData.error) || 'Could not confirm order with server — please try again.');
            if (placeBtn) { placeBtn.disabled = false; placeBtn.style.pointerEvents = ''; calculateFinalTotal(); }
            return;
          }
        } catch (err) {
          if (apiLive === undefined) {
            window.TEALICIOUS_API_LIVE = false;
            previewOrder = true;
            confirmedRecord = orderRecord;
          } else {
            hideOrderPlacingOverlay();
            setOrderFlowLock(false);
            showToast('Connection interrupted while creating order — please try again.');
            if (placeBtn) { placeBtn.disabled = false; placeBtn.style.pointerEvents = ''; calculateFinalTotal(); }
            return;
          }
        }
      } else {
        if (HAS_HTTP_API) previewOrder = true;
        confirmedRecord = orderRecord;
      }

      const srvItems = Array.isArray(confirmedRecord.items) ? confirmedRecord.items : initialItems;
      const mergedItems = srvItems.map((it, idx) => {
        if (it && it.cookingNote) return it;
        const matchInit = initialItems[idx] && initialItems[idx].id === it.id
          ? initialItems[idx]
          : initialItems.find(x => x.id === it.id && (x.pref || '') === (it.pref || ''));
        return matchInit && matchInit.cookingNote
          ? { ...it, cookingNote: matchInit.cookingNote }
          : it;
      });
      confirmedRecord = { ...confirmedRecord, items: mergedItems };

      const rendered = buildMessages(
        confirmedRecord.orderId,
        mergedItems,
        confirmedRecord.subtotal ?? state.cartSubtotal,
        confirmedRecord.deliveryFee ?? state.deliveryFee,
        confirmedRecord.finalTotal ?? finalTotal
      );

      state.whatsappSent = false;
      const waBtn = document.getElementById('btn-success-whatsapp');
      const retryBtn = document.getElementById('btn-success-whatsapp-retry');
      const doneBtn = document.getElementById('btn-success-done');
      const noteEl = document.getElementById('success-whatsapp-note');
      if (waBtn) { waBtn.href = rendered.waUrl; waBtn.style.display = 'inline-flex'; }
      if (retryBtn) { retryBtn.href = rendered.waUrl; retryBtn.style.display = 'none'; }
      if (doneBtn) { doneBtn.style.display = 'none'; }
      if (noteEl) {
        noteEl.textContent = 'One last step \u2014 send this message on WhatsApp so we can confirm your order from Tealicious.';
      }

      try { const bc = new BroadcastChannel('tealicious_orders'); bc.postMessage({ type: 'NEW_ORDER', order: confirmedRecord }); bc.close(); } catch (e) { }

      document.getElementById('success-message-text').textContent = rendered.plain;

      // Clear basket immediately after order saves so bottom nav Cart badge resets cleanly
      state.cart = {};
      if (window._openCookingNoteKeys) window._openCookingNoteKeys.clear();
      updateGlobalCartState();
      MENU.forEach(m => updateCardUI(m.id));
      resetDeliverySlot();
      resetPaymentMethod();

      if (placeBtn) { placeBtn.disabled = false; placeBtn.style.pointerEvents = ''; calculateFinalTotal(); }
      hideOrderPlacingOverlay();
      setOrderFlowLock(true);
      try { window.history.pushState({ tab: 'success', locked: true }, '', '#success'); } catch (e) { }
      switchTab('success', false);
    };

    window.handleWhatsAppConfirmSent = () => {
      state.whatsappSent = true;
      const revealDoneState = () => {
        const waBtn = document.getElementById('btn-success-whatsapp');
        const retryBtn = document.getElementById('btn-success-whatsapp-retry');
        const doneBtn = document.getElementById('btn-success-done');
        const noteEl = document.getElementById('success-whatsapp-note');
        if (waBtn) waBtn.style.display = 'none';
        if (doneBtn) doneBtn.style.display = 'inline-flex';
        if (retryBtn) retryBtn.style.display = 'inline-block';
        if (noteEl) {
          noteEl.textContent = "All set! Once you've sent the WhatsApp message, tap Done below.";
        }
      };
      // Reveal Done smoothly after user returns from WhatsApp (or after brief delay)
      const onReturn = () => {
        if (document.visibilityState === 'visible') {
          document.removeEventListener('visibilitychange', onReturn);
          revealDoneState();
        }
      };
      document.addEventListener('visibilitychange', onReturn);
      setTimeout(revealDoneState, 450);
    };

    window.resetToMenu = () => {
      state.whatsappSent = false;
      setOrderFlowLock(false);
      state.cart = {};
      resetPaymentMethod();
      resetDeliverySlot();
      updateGlobalCartState();
      MENU.forEach(m => updateCardUI(m.id));
      switchTab('menu');
    };

    /* About Us Editorial Chapters (01 always open, 02-06 collapsible) */
    window.toggleMagChapter = (btn) => {
      const card = btn?.closest('.mag-card');
      if (!card) return;
      if (card.dataset.alwaysOpen === 'true') {
        card.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        return;
      }
      const isOpen = card.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      if (_aboutMagScrollHandler) requestAnimationFrame(_aboutMagScrollHandler);
    };

    function resetAboutChaptersDefault() {
      const allCards = [...document.querySelectorAll('#page-about .mag-card')];
      allCards.forEach(c => {
        const pinned = c.dataset.alwaysOpen === 'true';
        c.classList.toggle('open', pinned);
        c.querySelector('.mag-chapter-trigger')?.setAttribute('aria-expanded', String(pinned));
      });
    }

    /* Checkout Accordions */
    window.toggleCheckoutModule = (btn) => {
      const card = btn?.closest('.checkout-morph-card');
      if (!card) return;
      const isOpen = card.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      updateCheckoutAccordionState();
    };

    window.toggleAllCheckoutModules = () => {
      const cards = [...document.querySelectorAll('#page-checkout .checkout-morph-card')];
      const anyClosed = cards.some(c => !c.classList.contains('open'));
      cards.forEach(c => {
        c.classList.toggle('open', anyClosed);
        c.querySelector('.checkout-morph-trigger')?.setAttribute('aria-expanded', String(anyClosed));
      });
      updateCheckoutAccordionState();
    };

    function updateCheckoutAccordionState() {
      const cards = [...document.querySelectorAll('#page-checkout .checkout-morph-card')];
      const open = cards.filter(c => c.classList.contains('open')).length;
      const cnt = document.getElementById('checkout-open-counter');
      if (cnt) cnt.textContent = `${open} of ${cards.length} open`;
      const btn = document.getElementById('checkout-toggle-all-btn');
      if (btn) {
        const allOpen = cards.length > 0 && open === cards.length;
        btn.classList.toggle('all-open', allOpen);
        btn.querySelector('span').textContent = allOpen ? 'Collapse all' : 'Expand all';
      }
    }

    window.onCheckoutContactInput = () => {
      persistCurrentAddress();
      calculateFinalTotal();
    };

    window.onCheckoutPhoneInput = (el) => {
      if (!el) return;
      const clean = el.value.replace(/\D/g, '').slice(0, 10);
      if (el.value !== clean) el.value = clean;
      if (clean.length === 10 || clean.length === 0) {
        el.classList.remove('is-invalid');
        document.getElementById('checkout-phone-error')?.classList.remove('show');
      }
      persistCurrentAddress();
      calculateFinalTotal();
    };

    window.onCheckoutPhoneBlur = () => {
      const el = document.getElementById('checkout-phone');
      const err = document.getElementById('checkout-phone-error');
      if (!el) return;
      const digits = el.value.replace(/\D/g, '');
      const bad = digits.length > 0 && digits.length !== 10;
      el.classList.toggle('is-invalid', bad);
      if (err) err.classList.toggle('show', bad);
      onCheckoutFieldAdvance('contact');
    };

    function updateCheckoutCardSummaries() {
      const name = (document.getElementById('checkout-name')?.value || '').trim();
      const phoneDigits = (document.getElementById('checkout-phone')?.value || '').replace(/\D/g, '');
      const validPhone = phoneDigits.length === 10;
      const bContact = document.getElementById('badge-checkout-contact');
      if (bContact) {
        const first = name ? name.split(/\s+/)[0] : '';
        bContact.textContent = (first && validPhone) ? `✓ ${first}` : (first ? `${first} · 10-digit mobile?` : 'Required');
        bContact.classList.toggle('is-ready', Boolean(first && validPhone));
      }
      const soc = document.getElementById('checkout-society');
      const socVal = soc ? (soc.value || '').trim() : '';
      const addr = (document.getElementById('checkout-address')?.value || '').trim();
      const otherArea = (document.getElementById('checkout-other-area')?.value || '').trim();
      const isOther = socVal === '__other__';
      const hasValidDest = isOther ? (otherArea.length >= 3 && addr.length >= 3) : (Boolean(socVal) && addr.length >= 2);
      const bDest = document.getElementById('badge-checkout-dest');
      if (bDest) {
        const socText = isOther ? 'Other Area' : (socVal && soc.selectedIndex >= 0) ? soc.options[soc.selectedIndex].text.split('(')[0].trim() : '';
        bDest.textContent = (socText && hasValidDest) ? `✓ ${socText}` : (socText ? `${socText} · ${isOther ? 'Full address?' : 'Flat?'}` : 'Select Area');
        bDest.classList.toggle('is-ready', Boolean(socText && hasValidDest));
      }
      const bSlot = document.getElementById('badge-checkout-slot');
      if (bSlot) {
        bSlot.textContent = state.selectedSlot === 'afternoon' ? '3-5 PM Teatime' : state.selectedSlot === 'morning' ? '8-11 AM Morning' : 'Select 1';
        bSlot.classList.toggle('is-ready', state.selectedSlot === 'morning' || state.selectedSlot === 'afternoon');
      }
      const bPay = document.getElementById('badge-checkout-payment');
      const hasPayment = state.paymentMethod === 'upi' || state.paymentMethod === 'cod';
      if (bPay) {
        bPay.textContent = state.paymentMethod === 'cod' ? 'Cash on Delivery' : state.paymentMethod === 'upi' ? 'Instant UPI' : 'Select 1';
        bPay.classList.toggle('is-ready', hasPayment);
      }
      const instr = (document.getElementById('checkout-instructions')?.value || '').trim();
      const bInstr = document.getElementById('badge-checkout-instructions');
      if (bInstr) {
        bInstr.textContent = instr ? '✓ Note added' : 'Optional';
        bInstr.classList.toggle('is-ready', Boolean(instr));
      }
      document.getElementById('btn-next-contact')?.classList.toggle('is-ready', name.length >= 2 && validPhone);
      document.getElementById('btn-next-dest')?.classList.toggle('is-ready', hasValidDest);
      document.getElementById('btn-continue-checkout')?.classList.toggle('is-ready', !checkoutStepOneBlocker());
    }
    window.updateCheckoutCardSummaries = updateCheckoutCardSummaries;

    window._checkoutStepAdvanced = { contact: false, dest: false, slot: false };
    function setActiveCheckoutCard(targetId) {
      document.querySelectorAll('#page-checkout .checkout-morph-card').forEach(card => {
        const shouldOpen = card.id === targetId;
        card.classList.toggle('open', shouldOpen);
        card.querySelector('.checkout-morph-trigger')?.setAttribute('aria-expanded', String(shouldOpen));
      });
      updateCheckoutAccordionState();
    }

    function initCheckoutProgression() {
      const name = (document.getElementById('checkout-name')?.value || '').trim();
      const phoneDigits = (document.getElementById('checkout-phone')?.value || '').replace(/\D/g, '');
      const soc = (document.getElementById('checkout-society')?.value || '').trim();
      const addr = (document.getElementById('checkout-address')?.value || '').trim();
      const otherArea = (document.getElementById('checkout-other-area')?.value || '').trim();
      const isOther = soc === '__other__';
      const instr = (document.getElementById('checkout-instructions')?.value || '').trim();
      const hasContact = name.length >= 2 && phoneDigits.length === 10;
      const hasDest = isOther ? (otherArea.length >= 3 && addr.length >= 3) : (Boolean(soc) && addr.length >= 2);
      const hasInstructions = instr.length > 0;
      const hasSlot = state.selectedSlot === 'morning' || state.selectedSlot === 'afternoon';
      const hasPayment = state.paymentMethod === 'upi' || state.paymentMethod === 'cod';

      const openIds = new Set();
      // Keep any cached/prefilled customer details open so they are shown clearly for checking
      if (hasContact || name || phoneDigits) openIds.add('checkout-card-contact');
      if (hasDest || soc || addr || otherArea) openIds.add('checkout-card-dest');
      if (hasInstructions) openIds.add('checkout-card-instructions');

      if (!hasContact) openIds.add('checkout-card-contact');
      else if (!hasDest) openIds.add('checkout-card-dest');

      // Never cache or pre-select delivery slot or payment: always open and ask customer to select
      if (!hasSlot) openIds.add('checkout-card-slot');
      if (!hasPayment) openIds.add('checkout-card-payment');

      document.querySelectorAll('#page-checkout .checkout-morph-card').forEach(card => {
        const shouldOpen = openIds.has(card.id);
        card.classList.toggle('open', shouldOpen);
        card.querySelector('.checkout-morph-trigger')?.setAttribute('aria-expanded', String(shouldOpen));
      });
      updateCheckoutAccordionState();
      updateCheckoutCardSummaries();
      checkoutGoToStep(1, true);
    }
    window.initCheckoutProgression = initCheckoutProgression;

    /* Two-Page Checkout Flow */
    function checkoutStepOneBlocker() {
      const name = (document.getElementById('checkout-name')?.value || '').trim();
      const phoneDigits = (document.getElementById('checkout-phone')?.value || '').replace(/\D/g, '');
      const soc = document.getElementById('checkout-society');
      const socVal = soc ? (soc.value || '').trim() : '';
      const addr = (document.getElementById('checkout-address')?.value || '').trim();
      const otherArea = (document.getElementById('checkout-other-area')?.value || '').trim();
      if (name.length < 2) return 'Add your name to continue';
      if (phoneDigits.length !== 10) return 'Add a 10-digit WhatsApp number to continue';
      if (!socVal) return 'Select your delivery society to continue';
      if (socVal === '__other__') {
        if (otherArea.length < 3 || addr.length < 3) return 'Add street and flat details to continue';
      } else if (addr.length < 2) {
        return 'Add your flat and building name to continue';
      }
      return null;
    }

    window.checkoutGoToStep = (step, skipScroll = false) => {
      const s1 = document.getElementById('checkout-step-1');
      const s2 = document.getElementById('checkout-step-2');
      if (!s1 || !s2) return false;
      if (step === 2) {
        const blocker = checkoutStepOneBlocker();
        if (blocker) {
          showToast(blocker);
          return false;
        }
      }
      s1.classList.toggle('active', step === 1);
      s2.classList.toggle('active', step === 2);
      document.body.classList.toggle('co-step-2', step === 2);
      document.getElementById('co-progress-1')?.classList.toggle('active', step === 1);
      document.getElementById('co-progress-2')?.classList.toggle('active', step === 2);
      if (step === 2) calculateFinalTotal();
      updateCheckoutCardSummaries();
      if (!skipScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
      return true;
    };

    window.handleCheckoutBack = () => {
      const s2 = document.getElementById('checkout-step-2');
      if (s2 && s2.classList.contains('active')) {
        checkoutGoToStep(1);
        return;
      }
      switchTab('cart');
    };

    window.advanceCheckoutStep = (step, isAuto = false) => {
      if (step === 'contact') {
        const name = (document.getElementById('checkout-name')?.value || '').trim();
        const phoneDigits = (document.getElementById('checkout-phone')?.value || '').replace(/\D/g, '');
        if (!isAuto && (name.length < 2 || phoneDigits.length !== 10)) {
          const el = document.getElementById('checkout-phone');
          const err = document.getElementById('checkout-phone-error');
          if (phoneDigits.length !== 10) {
            el?.classList.add('is-invalid');
            err?.classList.add('show');
          }
          showToast('Please enter your name & 10-digit WhatsApp number');
          return;
        }
        window._checkoutStepAdvanced.contact = true;
        setActiveCheckoutCard('checkout-card-dest');
      } else if (step === 'dest') {
        const soc = (document.getElementById('checkout-society')?.value || '').trim();
        const addr = (document.getElementById('checkout-address')?.value || '').trim();
        const otherArea = (document.getElementById('checkout-other-area')?.value || '').trim();
        const isOther = soc === '__other__';
        const validDest = isOther ? (otherArea.length >= 3 && addr.length >= 3) : (Boolean(soc) && addr.length >= 2);
        if (!isAuto && !validDest) {
          showToast(isOther ? 'Please enter full street, building, and flat details' : 'Please select society and flat/building name');
          return;
        }
        window._checkoutStepAdvanced.dest = true;
        setActiveCheckoutCard('checkout-card-slot');
      } else if (step === 'slot') {
        window._checkoutStepAdvanced.slot = true;
        setActiveCheckoutCard('checkout-card-payment');
      } else if (step === 'payment') {
        setActiveCheckoutCard('checkout-card-instructions');
      }
      updateCheckoutCardSummaries();
    };

    window.onCheckoutFieldAdvance = (step) => {
      if (step === 'contact' && !window._checkoutStepAdvanced.contact) {
        const n = (document.getElementById('checkout-name')?.value || '').trim();
        const pDigits = (document.getElementById('checkout-phone')?.value || '').replace(/\D/g, '');
        if (n.length >= 2 && pDigits.length === 10) advanceCheckoutStep('contact', true);
      } else if (step === 'dest' && !window._checkoutStepAdvanced.dest) {
        const s = (document.getElementById('checkout-society')?.value || '').trim();
        const a = (document.getElementById('checkout-address')?.value || '').trim();
        const oa = (document.getElementById('checkout-other-area')?.value || '').trim();
        const valid = s === '__other__' ? (oa.length >= 3 && a.length >= 3) : (Boolean(s) && a.length >= 2);
        if (valid) advanceCheckoutStep('dest', true);
      }
    };
    window.maybeAutoAdvanceDest = () => onCheckoutFieldAdvance('dest');

    window.toggleInstructionPreset = (btnEl, text) => {
      const ta = document.getElementById('checkout-instructions');
      if (!ta) return;
      const parts = ta.value.split(',').map(s => s.trim()).filter(Boolean);
      const idx = parts.findIndex(p => p.toLowerCase() === text.toLowerCase());
      if (idx >= 0) parts.splice(idx, 1);
      else parts.push(text);
      ta.value = parts.join(', ');
      syncInstructionChips();
      persistCurrentAddress();
    };

    function syncInstructionChips() {
      const val = (document.getElementById('checkout-instructions')?.value || '').toLowerCase();
      document.querySelectorAll('.checkout-note-chip').forEach(c => {
        c.classList.toggle('selected', Boolean(val.includes(c.textContent.trim().toLowerCase())));
      });
    }
    window.syncInstructionChips = syncInstructionChips;

    /* Live Backend State Sync */
    let _lastHash = '';
    let _wireframeRevealTimer = null;

    function applyDynamicState(data) {
      if (!data) return;
      const h = JSON.stringify({ p: data.products, s: data.societies, st: data.storeStatus, d: data.deliverySettings });
      if (h === _lastHash) return;
      _lastHash = h;
      if (Array.isArray(data.products) && data.products.length) MENU = data.products;
      if (Array.isArray(data.societies)) { state.societies = data.societies; populateSocietiesDropdown(); }
      if (data.storeStatus) { state.storeStatus = data.storeStatus; updateStoreStatusBanner(); }
      if (data.deliverySettings) state.deliverySettings = data.deliverySettings;
      if (state.activeTab === 'menu' && !_wireframeRevealTimer && !window._isEnteringMenu) initMenuGrid();
      else if (state.activeTab === 'cart') renderCart();
      else if (state.activeTab === 'checkout') calculateFinalTotal();
    }

    async function loadDynamicStoreState() {
      if (HAS_HTTP_API) {
        try {
          const res = await fetch('./api/state');
          if (res.ok) { window.TEALICIOUS_API_LIVE = true; applyDynamicState(await res.json()); return; }
          if (res.status === 404 || res.status === 405 || res.status === 501) window.TEALICIOUS_API_LIVE = false;
        } catch (e) { window.TEALICIOUS_API_LIVE = false; }
      }
      try {
        const cached = localStorage.getItem('tealicious_app_state');
        if (cached) applyDynamicState(JSON.parse(cached));
      } catch (e) { }
    }

    /* GSAP Choreography Suite */
    if (typeof gsap !== 'undefined') {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.globalTimeline.timeScale(100);
    }

    window.triggerFlyToCart = function (sourceEl, meta = {}) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof gsap === 'undefined') return;
      const target = document.getElementById('nav-cart');
      if (!target || !sourceEl) return;

      const sr = sourceEl.getBoundingClientRect();
      const dr = target.getBoundingClientRect();
      const sx = sr.left + sr.width / 2;
      const sy = sr.top + sr.height / 2;
      const tx = dr.left + dr.width / 2;
      const ty = dr.top + dr.height / 2;
      const dx = tx - sx;
      const dy = ty - sy;

      const orb = document.createElement('div');
      orb.className = 'fly-dish-orb';
      orb.style.left = sx + 'px';
      orb.style.top = sy + 'px';

      const img = document.createElement('img');
      img.src = safeImgUrl(meta.img || './assets/logo_v3.png');
      img.alt = '';
      orb.appendChild(img);

      const qtyBadge = document.createElement('span');
      qtyBadge.className = 'fly-dish-orb-qty';
      qtyBadge.textContent = `+${Math.max(1, Number(meta.qty) || 1)}`;
      orb.appendChild(qtyBadge);

      document.body.appendChild(orb);

      const peakY = Math.min(-54, dy * 0.22 - 44);

      gsap.timeline({
        onComplete: () => {
          orb.remove();
          const ripple = document.createElement('span');
          ripple.className = 'fly-cart-ripple';
          ripple.style.left = tx + 'px';
          ripple.style.top = ty + 'px';
          document.body.appendChild(ripple);
          gsap.fromTo(ripple,
            { scale: 0.45, opacity: 0.9 },
            { scale: 1.55, opacity: 0, duration: 0.48, ease: 'power2.out', onComplete: () => ripple.remove() }
          );

          gsap.fromTo(target,
            { scale: 1.18 },
            { scale: 1, duration: 0.36, ease: 'back.out(2.2)', clearProps: 'transform' }
          );
          const badge = document.getElementById('nav-qty');
          if (badge && badge.classList.contains('has-items')) {
            gsap.fromTo(badge, { scale: 1.48 }, { scale: 1, duration: 0.36, ease: 'back.out(2.2)', clearProps: 'transform' });
          }
        }
      })
        .fromTo(orb, { scale: 0.76, opacity: 0.96 }, { scale: 1.08, opacity: 1, duration: 0.2, ease: 'back.out(1.6)' }, 0)
        .to(orb, { x: dx, rotation: dx >= 0 ? 10 : -10, duration: 0.68, ease: 'power1.inOut' }, 0)
        .to(orb, { y: peakY, duration: 0.25, ease: 'sine.out' }, 0)
        .to(orb, { y: dy, duration: 0.43, ease: 'power2.in' }, 0.25)
        .to(orb, { scale: 0.36, opacity: 0.22, duration: 0.2, ease: 'power2.in' }, 0.48);
    };

    window.initMagneticCardPhysics = function () {
      if (window.matchMedia('(pointer: coarse)').matches) return;
      document.querySelectorAll('.prod-card').forEach(card => {
        if (card._sheenInit) return;
        card._sheenInit = true;
        card.addEventListener('mousemove', e => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mouse-x', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
          card.style.setProperty('--mouse-y', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
        });
      });
    };

    function clearAllPageWireframes() {
      if (_wireframeRevealTimer) {
        clearTimeout(_wireframeRevealTimer);
        _wireframeRevealTimer = null;
      }
      document.querySelectorAll('.app-page.is-wireframe-loading').forEach(p => p.classList.remove('is-wireframe-loading'));
      document.querySelectorAll('.page-wireframe-stage').forEach(el => {
        if (typeof gsap !== 'undefined') gsap.killTweensOf(el);
        el.remove();
      });
    }

    function buildPageWireframeHTML(tab) {
      if (tab === 'menu') {
        return `<div class="page-wireframe-stage" id="menu-wireframe-stage">
          <div class="skeleton-heading"></div><div class="skeleton-cat-bar"></div>
          ${Array.from({ length: 4 }, () => `<div class="skeleton-card"><div class="skeleton-content"><div class="skeleton-line title"></div><div class="skeleton-line price"></div><div class="skeleton-line desc"></div></div><div class="skeleton-thumb-col"><div class="skeleton-thumb"></div><div class="skeleton-stepper"></div></div></div>`).join('')}
        </div>`;
      }
      if (tab === 'checkout') {
        return `<div class="page-wireframe-stage">
          <div class="skeleton-card" style="padding:14px 16px;"><div class="skeleton-line title" style="width:55%;height:20px;"></div></div>
          ${Array.from({ length: 4 }, () => `<div class="skeleton-card" style="padding:16px;"><div class="skeleton-content"><div class="skeleton-line title" style="width:48%;"></div><div class="skeleton-line desc" style="width:70%;"></div></div></div>`).join('')}
          <div class="skeleton-card" style="padding:18px;"><div class="skeleton-content"><div class="skeleton-line title" style="width:45%;"></div><div class="skeleton-line desc" style="width:85%;"></div><div class="skeleton-line" style="height:44px;border-radius:9999px;width:100%;margin-top:8px;"></div></div></div>
        </div>`;
      }
      return `<div class="page-wireframe-stage">
        <div class="skeleton-card" style="padding:32px 20px;"><div class="skeleton-content" style="align-items:center;gap:12px;"><div class="skeleton-heading" style="margin:0;"></div><div class="skeleton-line desc" style="width:72%;"></div><div class="skeleton-line" style="height:46px;border-radius:9999px;width:100%;margin-top:8px;"></div><div class="skeleton-line" style="height:46px;border-radius:9999px;width:100%;"></div></div></div>
      </div>`;
    }

    function mountPageWireframe(pageEl, tab) {
      if (!pageEl) return null;
      clearAllPageWireframes();
      const host = pageEl.firstElementChild || pageEl;
      host.insertAdjacentHTML('afterbegin', buildPageWireframeHTML(tab));
      pageEl.classList.add('is-wireframe-loading');
      return host.querySelector('.page-wireframe-stage');
    }

    window._menuHasAnimated = false;
    window.animateMenuCardsCascade = function (withEntrance) {
      const mc = document.getElementById('menu-container');
      if (!mc || typeof gsap === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const header = mc.querySelector('.menu-header-block');
      const screenTitle = mc.querySelector('.boutique-screen-title');
      const banner = mc.querySelector('.store-prepping-banner, .store-closed-banner');
      const catWraps = [...mc.querySelectorAll('.boutique-cat-wrap')];
      const catTitles = [...mc.querySelectorAll('.category-title')];
      const cards = [...mc.querySelectorAll('.prod-card')];
      const leadEls = [header, banner].filter(Boolean);
      const allEls = [...leadEls, ...catWraps, ...cards];
      if (!allEls.length) return;
      gsap.killTweensOf(allEls);

      const isInitial = Boolean(withEntrance && !window._menuHasAnimated);
      if (isInitial) {
        window._menuHasAnimated = true;
        [screenTitle, ...catTitles].filter(Boolean).forEach(el => {
          el.classList.remove('is-drawn');
          el.classList.add('rule-pending');
        });
        if (mc) mc.offsetWidth;
      } else {
        [screenTitle, ...catTitles].filter(Boolean).forEach(el => {
          el.classList.remove('rule-pending');
          el.classList.add('is-drawn');
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          [screenTitle, ...catTitles].filter(Boolean).forEach(el => el.classList.add('is-drawn'));
        }
      });

      if (!isInitial) {
        tl.fromTo(allEls,
          { opacity: 0.25, y: 10 },
          { opacity: 1, y: 0, duration: 0.3, stagger: 0.02, ease: 'power3.out', clearProps: 'transform,opacity' },
          0
        );
        return;
      }

      if (leadEls.length) {
        tl.fromTo(leadEls,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: 'expo.out', clearProps: 'transform,opacity' },
          0
        );
      }
      if (screenTitle) {
        tl.call(() => screenTitle.classList.add('is-drawn'), null, 0.1);
      }
      catWraps.forEach((catEl, idx) => {
        const fromX = idx % 2 === 0 ? -34 : 34;
        const catTitle = catEl.querySelector('.category-title');
        const atTime = 0.06 + idx * 0.1;
        tl.fromTo(catEl,
          { opacity: 0, x: fromX },
          {
            opacity: 1,
            x: 0,
            duration: 0.48,
            ease: 'expo.out',
            clearProps: 'transform,opacity'
          },
          atTime
        );
        if (catTitle) {
          tl.call(() => catTitle.classList.add('is-drawn'), null, atTime + 0.14);
        }
      });
      if (cards.length) {
        const thumbs = cards.map(c => c.querySelector('.swiggy-img')).filter(Boolean);
        tl.fromTo(cards,
          { opacity: 0, y: 18, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.44,
            stagger: 0.055,
            ease: 'expo.out',
            clearProps: 'transform,opacity'
          },
          leadEls.length ? 0.08 : 0
        );
        if (thumbs.length) {
          tl.fromTo(thumbs,
            { scale: 1.08 },
            { scale: 1, duration: 0.52, stagger: 0.055, ease: 'power2.out', clearProps: 'transform' },
            leadEls.length ? 0.1 : 0.02
          );
        }
      }
    };

    let _aboutMagObserver = null;
    let _aboutMagScrollHandler = null;

    window.teardownAboutMagazineScroll = function () {
      if (_aboutMagObserver) {
        _aboutMagObserver.disconnect();
        _aboutMagObserver = null;
      }
      if (_aboutMagScrollHandler) {
        window.removeEventListener('scroll', _aboutMagScrollHandler);
        _aboutMagScrollHandler = null;
      }
      const aboutPage = document.getElementById('page-about');
      if (aboutPage && typeof gsap !== 'undefined') {
        const targets = aboutPage.querySelectorAll('.about-mag-hero, .mag-reveal');
        gsap.killTweensOf(targets);
        gsap.set(targets, { clearProps: 'transform,opacity' });
      }
    };

    function setupAboutMagazineScroll(pageEl) {
      window.teardownAboutMagazineScroll();
      resetAboutChaptersDefault();
      if (!pageEl || typeof gsap === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const hero = pageEl.querySelector('.about-mag-hero');
      const cards = [...pageEl.querySelectorAll('.mag-reveal')];
      if (!cards.length) return;

      if (hero) {
        gsap.fromTo(hero,
          { opacity: 0, y: -14 },
          { opacity: 1, y: 0, duration: 0.56, ease: 'expo.out', clearProps: 'transform,opacity' }
        );
      }

      const revealedSet = new WeakSet();
      const getOffset = (el) => {
        if (el.classList.contains('mag-dir-up')) return { x: 0, y: 36 };
        if (el.classList.contains('mag-dir-right')) return { x: 38, y: 0 };
        return { x: -38, y: 0 };
      };

      cards.forEach((el) => {
        const off = getOffset(el);
        gsap.set(el, { opacity: 0, x: off.x, y: off.y, scale: 0.985 });
      });

      const revealCard = (el, delay = 0) => {
        if (!el || revealedSet.has(el)) return;
        revealedSet.add(el);
        if (_aboutMagObserver) _aboutMagObserver.unobserve(el);
        gsap.to(el, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.62,
          delay,
          ease: el.classList.contains('mag-dir-up') ? 'back.out(1.25)' : 'expo.out',
          clearProps: 'transform,opacity'
        });
      };

      const checkVisibleCards = (staggerInitial) => {
        if (!pageEl.classList.contains('active')) return;
        const triggerY = window.innerHeight * 0.9;
        const atPageBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 28);
        let staggerIdx = 0;
        cards.forEach((el) => {
          if (revealedSet.has(el)) return;
          const rect = el.getBoundingClientRect();
          if (atPageBottom || (rect.top <= triggerY && rect.bottom >= 0)) {
            revealCard(el, staggerInitial ? 0.08 + staggerIdx * 0.09 : 0);
            staggerIdx++;
          }
        });
      };

      if ('IntersectionObserver' in window) {
        _aboutMagObserver = new IntersectionObserver((entries) => {
          let batchIdx = 0;
          entries.forEach((entry) => {
            if (entry.isIntersecting && pageEl.classList.contains('active')) {
              revealCard(entry.target, batchIdx * 0.08);
              batchIdx++;
            }
          });
        }, { root: null, threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
        cards.forEach((el) => _aboutMagObserver.observe(el));
      }

      _aboutMagScrollHandler = () => checkVisibleCards(false);
      window.addEventListener('scroll', _aboutMagScrollHandler, { passive: true });
      requestAnimationFrame(() => checkVisibleCards(true));
    }

    function runCinematicPageCascade(pageEl, tab, dir = 1) {
      if (!pageEl || typeof gsap === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (tab === 'menu') {
        animateMenuCardsCascade(true);
        return;
      }

      if (tab === 'about') {
        setupAboutMagazineScroll(pageEl);
        return;
      }

      let rawEls = [];
      if (tab === 'cart') {
        rawEls = [...pageEl.querySelectorAll('.cart-header-section, .checkout-controls-bar, .cart-morph-card, .cart-empty-card, .glass-card-page, .cart-island-dock')];
      } else if (tab === 'checkout') {
        rawEls = [...pageEl.querySelectorAll('.checkout-header-bar, .checkout-controls-bar, .checkout-morph-card, .receipt-summary-card, #btn-place-order')];
      } else if (tab === 'success') {
        rawEls = [...pageEl.querySelectorAll('#page-success .glass-card-page > *')].filter(el => getComputedStyle(el).display !== 'none');
      }

      if (!rawEls.length) return;
      gsap.killTweensOf(rawEls);
      const tl = gsap.timeline();
      rawEls.forEach((el, idx) => {
        const targetOpacity = el.classList.contains('opacity-50') ? 0.48 : 1;
        tl.fromTo(el,
          { opacity: 0, y: 12 },
          {
            opacity: targetOpacity,
            y: 0,
            duration: 0.34,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
          },
          idx * 0.045
        );
      });
    }

    function revealPageAfterWireframe(pageEl, tab, wireframeHoldMs = 120) {
      if (_wireframeRevealTimer) {
        clearTimeout(_wireframeRevealTimer);
        _wireframeRevealTimer = null;
      }
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!pageEl || reduced || typeof gsap === 'undefined') {
        clearAllPageWireframes();
        return;
      }

      _wireframeRevealTimer = setTimeout(() => {
        _wireframeRevealTimer = null;
        if (state.activeTab !== tab) {
          clearAllPageWireframes();
          return;
        }
        const wfStage = pageEl.querySelector('.page-wireframe-stage');
        const finalizeReveal = () => {
          if (state.activeTab !== tab) {
            clearAllPageWireframes();
            return;
          }
          pageEl.classList.remove('is-wireframe-loading');
          if (wfStage) wfStage.remove();
          runCinematicPageCascade(pageEl, tab, 1);
        };
        if (wfStage) {
          gsap.to(wfStage, {
            opacity: 0,
            y: -4,
            duration: 0.11,
            ease: 'power2.in',
            onComplete: finalizeReveal
          });
        } else {
          finalizeReveal();
        }
      }, wireframeHoldMs);
    }

    window.animatePageTransitionGSAP = function (prevPage, nextPage, nextTab, dir = 1) {
      clearAllPageWireframes();
      document.querySelectorAll('.app-page').forEach(p => { if (p !== nextPage) p.classList.remove('active'); });
      if (nextPage) nextPage.classList.add('active');
      if (typeof gsap === 'undefined' || !nextPage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.killTweensOf(nextPage);
      gsap.fromTo(nextPage,
        { opacity: 0 },
        { opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'opacity' }
      );
      runCinematicPageCascade(nextPage, nextTab, dir);
      window._updateScrollMotionVisuals?.();
    };

    function initAmbientParallaxScroll() {
      const progressBar = document.getElementById('about-scroll-progress');
      if (!progressBar) return;
      if (window._ambientScrollBound) return;
      window._ambientScrollBound = true;

      let rafPending = false;
      const updateScrollVisuals = () => {
        rafPending = false;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const y = window.scrollY || document.documentElement.scrollTop || 0;
        const aboutActive = document.getElementById('page-about')?.classList.contains('active');
        if (aboutActive && !reduced) {
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const p = Math.min(1, Math.max(0, y / maxScroll));
          progressBar.style.transform = `scaleX(${p.toFixed(4)})`;
        } else {
          progressBar.style.transform = 'scaleX(0)';
        }
      };

      const scheduleUpdate = () => {
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(updateScrollVisuals);
      };

      window.addEventListener('scroll', scheduleUpdate, { passive: true });
      window._updateScrollMotionVisuals = scheduleUpdate;
      scheduleUpdate();
    }

    window.animatePrefSelectionGSAP = function (rowEl, priceEl) {
      if (typeof gsap === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (rowEl) gsap.fromTo(rowEl, { scale: 0.96 }, { scale: 1, duration: 0.2, ease: 'back.out(2)', clearProps: 'transform' });
      if (priceEl) gsap.fromTo(priceEl, { scale: 1.16 }, { scale: 1, duration: 0.24, ease: 'back.out(2)', clearProps: 'transform' });
    };

    window.animateStepFeedback = function (btn, isPlus) {
      if (!btn || typeof gsap === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.fromTo(btn, { scale: 0.85 }, { scale: 1, duration: 0.22, ease: 'back.out(2.2)', clearProps: 'transform' });
      const val = btn.closest('.swiggy-stepper')?.querySelector('.swiggy-step-val');
      if (val) {
        val.classList.add(isPlus ? 'roll-up' : 'roll-down');
        setTimeout(() => val.classList.remove('roll-up', 'roll-down'), 180);
      }
    };

    /* Boot */
    loadDynamicStoreState();
    loadSavedAddress();
    initMenuGrid();
    initHoldPlaceOrder();
    initSplashSyncHover();
    initSplashGoldenSpeckles();
    initSplashEntrance();
    initGooeyNavHover();
    initAmbientParallaxScroll();
    setTimeout(() => updateNavIndicator(state.activeTab || 'menu', true), 60);
    if (HAS_HTTP_API) setInterval(loadDynamicStoreState, 10000);

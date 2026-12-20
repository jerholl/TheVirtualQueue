import { renderArchiveShelf } from './components/ArchiveShelf.js?v=83a5e13c';
import { renderDropCard } from './components/DropCard.js?v=83a5e13c';
import { renderBannersStrip, renderFilterBar } from './components/FilterBar.js?v=83a5e13c';
import { renderFooter } from './components/Footer.js?v=83a5e13c';
import { renderHeroDrop } from './components/HeroDrop.js?v=83a5e13c';
import { renderNavbar } from './components/Navbar.js?v=83a5e13c';
import { renderProductModal } from './components/ProductModal.js?v=83a5e13c';
import { renderQueueBagDrawer } from './components/QueueBagDrawer.js?v=83a5e13c';
                                                                 
import { CHECKOUT_CONFIG, ENABLE_LIVE_RESERVATION_POST } from './config/checkout.js?v=83a5e13c';
import { MERCH_DROPS } from './data/merchDrops.js?v=83a5e13c';
                                                                                            
import {
  addItemToCart,
  computeCartTotals,
  loadCart,
  removeCartItem,
  saveCart,
  saveReservation,
  saveWaitlistEntry,
  updateCartQuantity
} from './utils/cart.js?v=83a5e13c';
import { escapeHtml, formatMoney, generateTicketCode } from './utils/format.js?v=83a5e13c';

                    
                       
                   
                   
                         
                                        
                              
                             
                            
                             
                              
 

const activeDrops = MERCH_DROPS.filter((d) => d.availability !== 'Archive');
const archivedDrops = MERCH_DROPS.filter((d) => d.availability === 'Archive');
const heroDrop = activeDrops.find((d) => d.featuredHero) || activeDrops[0];
const uniqueProjects = Array.from(new Set(activeDrops.map((d) => d.project))).sort();

const state           = {
  filters: {
    project: 'All',
    banner: 'All',
    format: 'All',
    availability: 'All',
    search: '',
    sort: 'featured'
  },
  cart: loadCart(),
  bagOpen: false,
  drawerMode: 'bag',
  lastReceipt: null,
  activeDropId: null,
  selectedColorwayId: '',
  selectedVariantId: '',
  waitlistConfirmed: false,
  toastMessage: null
};

let toastTimer                    ;

function showToast(message        )       {
  state.toastMessage = message;
  const el = document.getElementById('toast-slot');
  if (el) {
    el.innerHTML = `<div class="vq-toast" role="status" aria-live="polite">${escapeHtml(message)}</div>`;
  }
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    state.toastMessage = null;
    const slot = document.getElementById('toast-slot');
    if (slot) slot.innerHTML = '';
  }, 2600);
}

function getFilteredDrops()              {
  const { project, banner, format, availability, search, sort } = state.filters;
  const q = search.trim().toLowerCase();

  const filtered = activeDrops.filter((d) => {
    if (project !== 'All' && d.project !== project) return false;
    if (banner !== 'All' && d.banner !== banner && d.secondaryBanner !== banner) return false;
    if (format !== 'All' && d.format !== format) return false;
    if (availability !== 'All' && d.availability !== availability) return false;
    if (q) {
      const hay = `${d.title} ${d.project} ${d.banner} ${d.secondaryBanner || ''} ${d.sku} ${d.format} ${d.tags.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  if (sort === 'low_stock') {
    sorted.sort((a, b) => (a.unitsRemaining ?? 9999) - (b.unitsRemaining ?? 9999));
  } else if (sort === 'price_asc') {
    sorted.sort((a, b) => a.priceCents - b.priceCents);
  } else if (sort === 'price_desc') {
    sorted.sort((a, b) => b.priceCents - a.priceCents);
  }
  return sorted;
}

function openDropModal(dropId        )       {
  const drop = MERCH_DROPS.find((d) => d.id === dropId);
  if (!drop) return;
  state.activeDropId = drop.id;
  state.selectedColorwayId = drop.colorways[0].id;
  state.selectedVariantId = (drop.variants.find((v) => v.inStock) || drop.variants[0]).id;
  state.waitlistConfirmed = false;
  document.body.classList.add('has-overlay');
  renderOverlays();
}

function closeDropModal()       {
  state.activeDropId = null;
  if (!state.bagOpen) document.body.classList.remove('has-overlay');
  renderOverlays();
}

function openBagDrawer(mode             = 'bag')       {
  state.bagOpen = true;
  state.drawerMode = mode;
  document.body.classList.add('has-overlay');
  renderOverlays();
}

function closeBagDrawer()       {
  state.bagOpen = false;
  if (!state.activeDropId) document.body.classList.remove('has-overlay');
  renderOverlays();
}

function syncBagBadge()       {
  const totals = computeCartTotals(state.cart);
  const badge = document.getElementById('bag-count-badge');
  const totalBadge = document.getElementById('bag-total-badge');
  const trigger = document.getElementById('bag-open-btn');
  if (badge) {
    badge.textContent = String(totals.itemCount);
    badge.classList.toggle('has-items', totals.itemCount > 0);
  }
  if (totalBadge) {
    totalBadge.textContent = formatMoney(totals.estimatedTotalCents);
  }
  if (trigger) {
    trigger.setAttribute(
      'aria-label',
      `Open Queue Bag (${totals.itemCount} items, ${formatMoney(totals.estimatedTotalCents)})`
    );
  }
}

function renderCatalogSection()       {
  const slot = document.getElementById('catalog-section-slot');
  if (!slot) return;
  const filtered = getFilteredDrops();

  slot.innerHTML = `
    <div class="shell">
      <div class="section-head">
        <div>
          <span class="section-kicker">TIMED-ENTRY CATALOG</span>
          <h2 class="section-title">Active Drops &amp; Gift-Shop Staples</h2>
        </div>
        <span class="section-note">Filter by project, format, or edition window</span>
      </div>
      ${renderFilterBar(state.filters, uniqueProjects, filtered.length, activeDrops.length)}
      <div class="drops-grid" id="drops-grid">
        ${
          filtered.length > 0
            ? filtered.map(renderDropCard).join('')
            : `
              <div class="catalog-empty">
                <h3>No drops match that queue filter</h3>
                <p>Try clearing your filters or checking the Archive Vault below for retired runs.</p>
                <button type="button" class="btn btn-secondary" id="empty-reset-btn">Reset All Filters</button>
              </div>
            `
        }
      </div>
    </div>
  `;

  bindCatalogInputs();
}

function renderBannersSlot()       {
  const slot = document.getElementById('banners-slot');
  if (slot) slot.innerHTML = renderBannersStrip(state.filters.banner);
}

function renderOverlays()       {
  const modalSlot = document.getElementById('modal-slot');
  const drawerSlot = document.getElementById('drawer-slot');

  if (modalSlot) {
    const activeDrop = state.activeDropId ? MERCH_DROPS.find((d) => d.id === state.activeDropId) || null : null;
    modalSlot.innerHTML = renderProductModal(
      activeDrop,
      state.selectedColorwayId,
      state.selectedVariantId,
      state.waitlistConfirmed
    );
  }

  if (drawerSlot) {
    drawerSlot.innerHTML = renderQueueBagDrawer(state.bagOpen, state.cart, state.drawerMode, state.lastReceipt);
  }

  syncBagBadge();
  bindOverlayForms();
}

function syncHeaderSearch()       {
  const headerInput = document.getElementById('header-search-input')                           ;
  if (headerInput && headerInput.value !== state.filters.search) {
    headerInput.value = state.filters.search;
  }
}

function bindCatalogInputs()       {
  const headerForm = document.getElementById('header-search-form')                          ;
  const headerInput = document.getElementById('header-search-input')                           ;
  if (headerForm && headerInput && !headerForm.dataset.bound) {
    headerForm.dataset.bound = '1';
    headerInput.addEventListener('input', () => {
      state.filters.search = headerInput.value;
      renderCatalogSection();
    });
    headerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.filters.search = headerInput.value;
      renderCatalogSection();
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  const searchEl = document.getElementById('catalog-search')                           ;
  if (searchEl) {
    searchEl.addEventListener('input', () => {
      const pos = searchEl.selectionStart ?? searchEl.value.length;
      state.filters.search = searchEl.value;
      syncHeaderSearch();
      renderCatalogSection();
      const refreshed = document.getElementById('catalog-search')                           ;
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    });
  }

  const projectEl = document.getElementById('filter-project')                            ;
  if (projectEl) {
    projectEl.addEventListener('change', () => {
      state.filters.project = projectEl.value;
      renderCatalogSection();
    });
  }

  const availEl = document.getElementById('filter-availability')                            ;
  if (availEl) {
    availEl.addEventListener('change', () => {
      state.filters.availability = availEl.value;
      renderCatalogSection();
    });
  }

  const sortEl = document.getElementById('filter-sort')                            ;
  if (sortEl) {
    sortEl.addEventListener('change', () => {
      state.filters.sort = sortEl.value                       ;
      renderCatalogSection();
    });
  }
}

function bindOverlayForms()       {
  const waitlistForm = document.getElementById('archive-waitlist-form')                          ;
  if (waitlistForm && state.activeDropId) {
    waitlistForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('waitlist-email')                           ;
      const email = input?.value.trim() || '';
      if (!email || !state.activeDropId) return;
      saveWaitlistEntry(state.activeDropId, email);
      state.waitlistConfirmed = true;
      renderOverlays();
      showToast('Re-issue alert saved locally.');
    });
  }

  const resForm = document.getElementById('reservation-form')                          ;
  if (resForm) {
    resForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailEl = document.getElementById('reserve-email')                           ;
      const noteEl = document.getElementById('reserve-note')                              ;
      const email = emailEl?.value.trim() || '';
      const note = noteEl?.value.trim() || '';
      if (!email) return;

      const totals = computeCartTotals(state.cart);
      const record                    = {
        ticketId: generateTicketCode('RES-VQ'),
        email,
        note,
        createdAt: new Date().toISOString(),
        items: [...state.cart],
        subtotalCents: totals.estimatedTotalCents
      };
      saveReservation(record);

      if (ENABLE_LIVE_RESERVATION_POST) {
        try {
          await fetch(CHECKOUT_CONFIG.reservationEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              access_key: CHECKOUT_CONFIG.web3FormsAccessKey,
              subject: `Queue Drop Reservation ${record.ticketId}`,
              email,
              message: `${note}\n\nTotal: ${formatMoney(record.subtotalCents)}\nItems:\n${record.items
                .map((i) => `- ${i.quantity}x ${i.title} (${i.colorwayLabel} / ${i.variantLabel})`)
                .join('\n')}`
            })
          });
        } catch {
          // Local receipt still succeeds safely offline
        }
      }

      state.lastReceipt = record;
      state.drawerMode = 'receipt';
      renderOverlays();
      showToast(`Reservation ${record.ticketId} issued.`);
    });
  }
}

function resetFilters()       {
  state.filters = {
    project: 'All',
    banner: 'All',
    format: 'All',
    availability: 'All',
    search: '',
    sort: 'featured'
  };
  syncHeaderSearch();
  renderBannersSlot();
  renderCatalogSection();
}

function renderApp()       {
  const root = document.getElementById('app');
  if (!root) return;
  const totals = computeCartTotals(state.cart);

  root.innerHTML = `
    ${renderNavbar(totals.itemCount, totals.estimatedTotalCents, state.filters.search)}
    <main>
      ${renderHeroDrop(heroDrop, activeDrops.length, archivedDrops.length)}
      <div id="banners-slot"></div>
      <section class="catalog-section" id="catalog">
        <div id="catalog-section-slot"></div>
      </section>
      ${renderArchiveShelf(archivedDrops)}
    </main>
    ${renderFooter()}
    <div id="modal-slot"></div>
    <div id="drawer-slot"></div>
    <div id="toast-slot"></div>
  `;

  renderBannersSlot();
  renderCatalogSection();
  renderOverlays();
}

function initEvents()       {
  document.addEventListener('click', (e) => {
    const target = e.target                      ;
    if (!target) return;

    // Quick add button
    const quickAddBtn = target.closest('[data-quick-add]')                      ;
    if (quickAddBtn) {
      e.stopPropagation();
      const id = quickAddBtn.getAttribute('data-quick-add');
      const drop = activeDrops.find((d) => d.id === id);
      if (!drop) return;
      const cw = drop.colorways[0];
      const variant = drop.variants.find((v) => v.inStock) || drop.variants[0];
      state.cart = addItemToCart(state.cart, drop, cw, variant);
      saveCart(state.cart);
      syncBagBadge();
      showToast(`Added "${drop.project}" to Queue Bag`);
      openBagDrawer('bag');
      return;
    }

    // Open product modal
    const openBtn = target.closest('[data-open-drop]')                      ;
    if (openBtn) {
      const id = openBtn.getAttribute('data-open-drop');
      if (id) openDropModal(id);
      return;
    }

    // Banner filter button
    const bannerBtn = target.closest('[data-filter-banner]')                      ;
    if (bannerBtn) {
      const val = bannerBtn.getAttribute('data-filter-banner') || 'All';
      state.filters.banner = val;
      renderBannersSlot();
      renderCatalogSection();
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    // Format tab filter
    const fmtBtn = target.closest('[data-filter-format]')                      ;
    if (fmtBtn) {
      state.filters.format = fmtBtn.getAttribute('data-filter-format') || 'All';
      renderCatalogSection();
      return;
    }

    // Reset filters
    if (target.closest('#reset-filters-btn') || target.closest('#empty-reset-btn')) {
      resetFilters();
      return;
    }

    // Modal controls
    if (target.closest('#modal-close-btn') || target.id === 'product-modal-backdrop') {
      closeDropModal();
      return;
    }

    const cwBtn = target.closest('[data-select-colorway]')                      ;
    if (cwBtn) {
      state.selectedColorwayId = cwBtn.getAttribute('data-select-colorway') || '';
      renderOverlays();
      return;
    }

    const varBtn = target.closest('[data-select-variant]')                      ;
    if (varBtn) {
      state.selectedVariantId = varBtn.getAttribute('data-select-variant') || '';
      renderOverlays();
      return;
    }

    if (target.closest('#modal-add-to-bag') && state.activeDropId) {
      const drop = MERCH_DROPS.find((d) => d.id === state.activeDropId);
      if (!drop) return;
      const cw = drop.colorways.find((c) => c.id === state.selectedColorwayId) || drop.colorways[0];
      const variant = drop.variants.find((v) => v.id === state.selectedVariantId) || drop.variants[0];
      state.cart = addItemToCart(state.cart, drop, cw, variant);
      saveCart(state.cart);
      closeDropModal();
      openBagDrawer('bag');
      showToast(`Added "${drop.project}" (${variant.label}) to Queue Bag`);
      return;
    }

    // Bag drawer controls
    if (target.closest('#bag-open-btn')) {
      openBagDrawer('bag');
      return;
    }
    if (target.closest('#bag-close-btn') || target.id === 'bag-overlay' || target.closest('#bag-done-btn')) {
      closeBagDrawer();
      return;
    }
    if (target.closest('#bag-browse-btn')) {
      closeBagDrawer();
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (target.closest('#bag-handoff-btn')) {
      state.drawerMode = 'handoff';
      renderOverlays();
      return;
    }
    if (target.closest('#bag-reserve-btn') || target.closest('#bag-switch-reserve-btn')) {
      state.drawerMode = 'reserve';
      renderOverlays();
      return;
    }
    if (target.closest('#bag-back-btn')) {
      state.drawerMode = 'bag';
      renderOverlays();
      return;
    }

    // Cart quantity +/-/remove
    const incBtn = target.closest('[data-cart-inc]')                      ;
    if (incBtn) {
      const key = incBtn.getAttribute('data-cart-inc') || '';
      state.cart = updateCartQuantity(state.cart, key, 1);
      saveCart(state.cart);
      renderOverlays();
      return;
    }
    const decBtn = target.closest('[data-cart-dec]')                      ;
    if (decBtn) {
      const key = decBtn.getAttribute('data-cart-dec') || '';
      state.cart = updateCartQuantity(state.cart, key, -1);
      saveCart(state.cart);
      renderOverlays();
      return;
    }
    const rmBtn = target.closest('[data-cart-remove]')                      ;
    if (rmBtn) {
      const key = rmBtn.getAttribute('data-cart-remove') || '';
      state.cart = removeCartItem(state.cart, key);
      saveCart(state.cart);
      renderOverlays();
      return;
    }
  });

  // Keyboard accessibility for drop cards & overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.activeDropId) closeDropModal();
      else if (state.bagOpen) closeBagDrawer();
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      const target = e.target                      ;
      if (target && target.classList.contains('drop-card')) {
        e.preventDefault();
        const id = target.getAttribute('data-open-drop');
        if (id) openDropModal(id);
      }
    }
  });
}

renderApp();
initEvents();


//# sourceURL=main.ts
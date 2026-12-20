export function renderNavbar(cartCount        )         {
  return `
    <div class="marquee-bar" role="region" aria-label="Drop announcements">
      <div class="marquee-track">
        <span><i class="pulse-dot"></i> NOW BOARDING: BATCH 01 DROPS</span>
        <span>•</span>
        <span>THE IMMORTAL VAULT &middot; STEINMETZ PICTURES &middot; BECKLLEN CREATIVE &middot; KNIGHTHAWK &middot; WYD FILMS</span>
        <span>•</span>
        <span>PARK PACK BUNDLE: PAIR APPAREL/POSTER + PIN/ZINE/AUDIO TO SAVE $12</span>
        <span>•</span>
        <span>FREE US SHIPPING OVER $75</span>
        <span>•</span>
        <span><i class="pulse-dot"></i> NOW BOARDING: BATCH 01 DROPS</span>
        <span>•</span>
        <span>POD EVERGREEN + SMALL-BATCH LOCAL RUNS</span>
        <span>•</span>
      </div>
    </div>
    <header class="site-header" id="site-header">
      <div class="header-inner">
        <a href="#top" class="brand-lockup" aria-label="The Virtual Queue Gift Shop Home">
          <img src="/vq-logo-nav.png" alt="The Virtual Queue" class="brand-logo">
          <span class="brand-sub">GIFT SHOP // DROPS</span>
        </a>

        <nav class="header-nav" aria-label="Storefront sections">
          <a href="#catalog">Catalog</a>
          <a href="#banners">Banners</a>
          <a href="#archive">Archive Vault</a>
          <a href="#fulfillment">Fulfillment</a>
        </nav>

        <div class="header-actions">
          <button type="button" class="bag-trigger" id="bag-open-btn" aria-label="Open Queue Bag (${cartCount} items)">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span class="bag-label">Queue Bag</span>
            <span class="bag-count ${cartCount > 0 ? 'has-items' : ''}" id="bag-count-badge">${cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  `;
}


//# sourceURL=components\Navbar.ts
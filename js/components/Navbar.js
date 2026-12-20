import { DROP_FORMATS } from '../data/merchDrops.js?v=83a5e13c';
import { escapeHtml, formatMoney } from '../utils/format.js?v=83a5e13c';

export function renderNavbar(cartCount        , subtotalCents        , searchValue = '')         {
  return `
    <header class="site-header" id="site-header">
      <div class="header-main">
        <div class="header-inner">
          <a href="#top" class="brand-lockup" aria-label="The Virtual Queue Store Home">
            <span class="brand-logo-pill">
              <img src="/vq-logo-moss.png" alt="The Virtual Queue" class="brand-logo">
            </span>
          </a>

          <a href="#banners" class="dept-trigger" aria-label="Browse Studio Banners">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect></svg>
            <span>Banners</span>
          </a>

          <form class="header-search-form" id="header-search-form" role="search">
            <label for="header-search-input" class="sr-only">Search The Virtual Queue</label>
            <input
              type="search"
              id="header-search-input"
              placeholder="Search The Brute, pins, posters, Culburn, Immortal Vault..."
              value="${escapeHtml(searchValue)}"
            >
            <button type="submit" class="header-search-btn" aria-label="Search store">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </button>
          </form>

          <div class="header-actions">
            <a href="#archive" class="header-util-link">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="5" rx="1"></rect><path d="M4 9v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9"></path><path d="M10 13h4"></path></svg>
              <span>Archive</span>
            </a>

            <button type="button" class="bag-trigger" id="bag-open-btn" aria-label="Open Queue Bag (${cartCount} items, ${formatMoney(subtotalCents)})">
              <span class="bag-icon-wrap">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <span class="bag-count ${cartCount > 0 ? 'has-items' : ''}" id="bag-count-badge">${cartCount}</span>
              </span>
              <span class="bag-total" id="bag-total-badge">${formatMoney(subtotalCents)}</span>
            </button>
          </div>
        </div>
      </div>

      <div class="subnav-bar" aria-label="Store departments">
        <div class="subnav-inner">
          <span class="subnav-lead">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/></svg>
            The Immortal Vault &middot; Official Store
          </span>
          <span class="subnav-divider" aria-hidden="true"></span>
          <nav class="subnav-links" aria-label="Departments">
            <a href="#catalog" data-filter-format="All">All Drops</a>
            ${DROP_FORMATS.map(
              (fmt) => `<a href="#catalog" data-filter-format="${escapeHtml(fmt)}">${escapeHtml(fmt)}</a>`
            ).join('')}
            <a href="#fulfillment">Shipping &amp; POD</a>
            <a href="#archive">Past Releases</a>
          </nav>
        </div>
      </div>
    </header>
  `;
}


//# sourceURL=components\Navbar.ts
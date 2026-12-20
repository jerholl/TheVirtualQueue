import { DROP_FORMATS, STORE_BANNERS } from '../data/merchDrops.js?v=83a5e13c';
                                                     
import { escapeHtml } from '../utils/format.js?v=83a5e13c';

const AVAILABILITY_OPTIONS = [
  'All',
  'Now Boarding',
  'Low Allocation',
  'Pre-Order',
  'Open Edition'
];

export function renderBannersStrip(activeBanner        )         {
  return `
    <section class="banners-section" id="banners">
      <div class="shell">
        <div class="section-head">
          <div>
            <h2 class="section-title">Shop by Studio Banner</h2>
            <p class="section-sub">Browse drops across every label in the Immortal Vault network.</p>
          </div>
          ${
            activeBanner !== 'All'
              ? `<button type="button" class="text-reset-btn" data-filter-banner="All">View all banners</button>`
              : `<span class="section-note">5 official labels</span>`
          }
        </div>
        <div class="banners-grid">
          ${STORE_BANNERS.map((b) => {
            const isSelected = activeBanner === b.name;
            return `
              <button type="button" class="banner-ticket ${isSelected ? 'is-selected' : ''}" data-filter-banner="${escapeHtml(isSelected ? 'All' : b.name)}">
                <span class="banner-code">${escapeHtml(b.code)}</span>
                <strong class="banner-name">${escapeHtml(b.name)}</strong>
                <span class="banner-tagline">${escapeHtml(b.tagline)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderFilterBar(
  filters             ,
  projects          ,
  resultCount        ,
  totalActiveCount        
)         {
  const hasFilters =
    filters.project !== 'All' ||
    filters.banner !== 'All' ||
    filters.format !== 'All' ||
    filters.availability !== 'All' ||
    filters.search.trim().length > 0;

  return `
    <div class="filter-panel">
      <div class="format-tabs" role="tablist" aria-label="Filter by format">
        <button type="button" class="format-tab ${filters.format === 'All' ? 'is-active' : ''}" data-filter-format="All" role="tab" aria-selected="${filters.format === 'All'}">All Formats</button>
        ${DROP_FORMATS.map(
          (fmt) => `
          <button type="button" class="format-tab ${filters.format === fmt ? 'is-active' : ''}" data-filter-format="${escapeHtml(fmt)}" role="tab" aria-selected="${filters.format === fmt}">${escapeHtml(fmt)}</button>
        `
        ).join('')}
      </div>

      <div class="filter-controls">
        <label class="filter-field filter-search-field">
          <span class="sr-only">Filter catalog</span>
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="search" id="catalog-search" placeholder="Filter by title, film, SKU..." value="${escapeHtml(filters.search)}">
        </label>

        <label class="filter-field">
          <span class="field-caption">Project</span>
          <select id="filter-project" aria-label="Filter by project or universe">
            <option value="All">All Projects</option>
            ${projects
              .map(
                (p) =>
                  `<option value="${escapeHtml(p)}" ${filters.project === p ? 'selected' : ''}>${escapeHtml(p)}</option>`
              )
              .join('')}
          </select>
        </label>

        <label class="filter-field">
          <span class="field-caption">Status</span>
          <select id="filter-availability" aria-label="Filter by availability">
            ${AVAILABILITY_OPTIONS.map(
              (a) =>
                `<option value="${escapeHtml(a)}" ${filters.availability === a ? 'selected' : ''}>${escapeHtml(a === 'All' ? 'All Active' : a)}</option>`
            ).join('')}
          </select>
        </label>

        <label class="filter-field">
          <span class="field-caption">Sort</span>
          <select id="filter-sort" aria-label="Sort drops">
            <option value="featured" ${filters.sort === 'featured' ? 'selected' : ''}>Best sellers</option>
            <option value="low_stock" ${filters.sort === 'low_stock' ? 'selected' : ''}>Lowest stock</option>
            <option value="price_asc" ${filters.sort === 'price_asc' ? 'selected' : ''}>Price: low to high</option>
            <option value="price_desc" ${filters.sort === 'price_desc' ? 'selected' : ''}>Price: high to low</option>
          </select>
        </label>
      </div>

      <div class="filter-status-row">
        <span class="filter-count">
          Showing <strong>${resultCount}</strong> of <strong>${totalActiveCount}</strong> active drops
          ${filters.banner !== 'All' ? ` &middot; Banner: <strong class="accent-txt">${escapeHtml(filters.banner)}</strong>` : ''}
        </span>
        ${
          hasFilters
            ? `<button type="button" class="reset-chip" id="reset-filters-btn">Clear all &times;</button>`
            : ''
        }
      </div>
    </div>
  `;
}


//# sourceURL=components\FilterBar.ts
                                                   
import { renderMerchArtwork } from '../utils/art.js?v=83a5e13c';
import {
  escapeHtml,
  formatMoney,
  getAllocationPct,
  getFulfillmentShort,
  getStatusClass
} from '../utils/format.js?v=83a5e13c';

export function renderHeroDrop(drop           , activeDropCount        , archiveCount        )         {
  const defaultColorway = drop.colorways[0];
  const pct = getAllocationPct(drop.unitsRemaining, drop.unitsTotal);
  const statusClass = getStatusClass(drop.availability);

  return `
    <section class="hero-section" id="top">
      <div class="shell">
        <div class="bento-hero">
          <article class="hero-main-card" aria-label="Featured limited drop: ${escapeHtml(drop.title)}">
            <div class="hero-main-content">
              <div class="hero-pill-row">
                <span class="ticket-badge ${statusClass}">NOW BOARDING &middot; ${escapeHtml(drop.availability)}</span>
                <span class="ticket-badge badge-batch">${escapeHtml(drop.batchLabel)}</span>
              </div>

              <p class="hero-eyebrow">${escapeHtml(drop.banner)} &middot; ${escapeHtml(drop.sku)} &middot; ${escapeHtml(getFulfillmentShort(drop.fulfillment))}</p>
              <h1 class="hero-title">${escapeHtml(drop.title)}</h1>
              <p class="hero-subtitle">${escapeHtml(drop.subtitle)}</p>

              <div class="hero-price-block">
                <span class="hero-price">${formatMoney(drop.priceCents)}</span>
                <span class="hero-window-pill">Window: ${escapeHtml(drop.releaseWindow)}</span>
              </div>

              ${
                pct !== null
                  ? `
                  <div class="allocation-meter">
                    <div class="allocation-head">
                      <span>Batch allocation remaining</span>
                      <strong>${drop.unitsRemaining} / ${drop.unitsTotal} left (${pct}%)</strong>
                    </div>
                    <div class="allocation-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                      <div class="allocation-fill ${pct <= 25 ? 'is-critical' : ''}" style="width:${pct}%"></div>
                    </div>
                  </div>
                `
                  : ''
              }

              <div class="hero-cta-row">
                <button type="button" class="btn btn-primary" data-quick-add="${escapeHtml(drop.id)}">
                  Add to Bag &mdash; ${formatMoney(drop.priceCents)}
                </button>
                <button type="button" class="btn btn-secondary" data-open-drop="${escapeHtml(drop.id)}">
                  Shop Details &amp; Sizes
                </button>
              </div>
              <p class="hero-footnote">Safe static storefront preview &middot; Checkout links out to Fourthwall / Printify / Stripe (no live card capture).</p>
            </div>

            <div class="hero-main-media" data-open-drop="${escapeHtml(drop.id)}" role="button" tabindex="0" aria-label="Inspect ${escapeHtml(drop.title)}">
              ${renderMerchArtwork(drop, defaultColorway, false)}
            </div>
          </article>

          <div class="hero-side-stack">
            <a href="#catalog" class="promo-card promo-card--gold">
              <span class="promo-tag">ROLLBACK DEAL</span>
              <h2>Park Pack Bundle</h2>
              <p>Pair any <strong>Apparel</strong> or <strong>Poster</strong> with a Pin, Zine, or Audio Bundle and save <strong>$12</strong> automatically.</p>
              <span class="promo-cta">Shop bundle eligible &rarr;</span>
            </a>

            <a href="#archive" class="promo-card promo-card--moss">
              <span class="promo-tag promo-tag--light">IMMORTAL VAULT</span>
              <h2>${activeDropCount} Active &middot; ${archiveCount} Vaulted</h2>
              <p>Free US shipping over <strong>$75</strong>. Explore retired ride merch or join the Batch 02 re-issue waitlist.</p>
              <span class="promo-cta">Open Archive Vault &rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}


//# sourceURL=components\HeroDrop.ts
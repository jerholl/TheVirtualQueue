                                                   
import { renderMerchArtwork } from '../utils/art.js';
import {
  escapeHtml,
  formatMoney,
  getAllocationPct,
  getFulfillmentShort,
  getStatusClass
} from '../utils/format.js';

export function renderHeroDrop(drop           , activeDropCount        , archiveCount        )         {
  const defaultColorway = drop.colorways[0];
  const pct = getAllocationPct(drop.unitsRemaining, drop.unitsTotal);
  const statusClass = getStatusClass(drop.availability);

  return `
    <section class="hero-section" id="top">
      <div class="hero-ambient" aria-hidden="true"></div>
      <div class="shell">
        <div class="hero-intro-row">
          <div class="hero-kicker">
            <span class="boarding-indicator"><i class="pulse-dot"></i> NOW BOARDING</span>
            <span class="mono-meta">THE VIRTUAL QUEUE &middot; TIMED-ENTRY MERCH VAULT</span>
          </div>
          <div class="hero-telemetry">
            <div class="telemetry-chip">
              <span class="t-label">ACTIVE DROPS</span>
              <span class="t-val">${String(activeDropCount).padStart(2, '0')}</span>
            </div>
            <div class="telemetry-chip">
              <span class="t-label">VAULTED</span>
              <span class="t-val">${String(archiveCount).padStart(2, '0')}</span>
            </div>
            <div class="telemetry-chip">
              <span class="t-label">BATCH</span>
              <span class="t-val">01</span>
            </div>
          </div>
        </div>

        <article class="hero-pass ticket-surface" aria-label="Featured limited drop: ${escapeHtml(drop.title)}">
          <div class="hero-pass-media">
            ${renderMerchArtwork(drop, defaultColorway, false)}
            <div class="hero-media-badges">
              <span class="ticket-badge ${statusClass}">${escapeHtml(drop.availability)}</span>
              <span class="ticket-badge badge-batch">${escapeHtml(drop.batchLabel)}</span>
            </div>
          </div>

          <div class="hero-pass-perforation" aria-hidden="true"></div>

          <div class="hero-pass-body">
            <div class="pass-meta-line">
              <span class="pass-sku">${escapeHtml(drop.sku)}</span>
              <span class="pass-sep">/</span>
              <span class="pass-banner">${escapeHtml(drop.banner)}</span>
              <span class="pass-sep">/</span>
              <span class="pass-fulfill">${escapeHtml(getFulfillmentShort(drop.fulfillment))}</span>
            </div>

            <h1 class="hero-title">${escapeHtml(drop.title)}</h1>
            <p class="hero-subtitle">${escapeHtml(drop.subtitle)}</p>

            <div class="hero-window-row">
              <div class="window-box">
                <span class="window-label">RELEASE WINDOW</span>
                <span class="window-value">${escapeHtml(drop.releaseWindow)}</span>
              </div>
              <div class="window-box">
                <span class="window-label">FORMAT</span>
                <span class="window-value">${escapeHtml(drop.format)}</span>
              </div>
              <div class="window-box">
                <span class="window-label">PRICE</span>
                <span class="window-value price-accent">${formatMoney(drop.priceCents)}</span>
              </div>
            </div>

            ${
              pct !== null
                ? `
                <div class="allocation-meter">
                  <div class="allocation-head">
                    <span>QUEUE ALLOCATION</span>
                    <span class="mono-strong">${drop.unitsRemaining} / ${drop.unitsTotal} REMAINING (${pct}%)</span>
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
                <span>Add to Queue Bag &mdash; ${formatMoney(drop.priceCents)}</span>
              </button>
              <button type="button" class="btn btn-secondary" data-open-drop="${escapeHtml(drop.id)}">
                <span>Inspect Drop &amp; Variants</span>
              </button>
            </div>
            <p class="hero-disclaimer">
              Static catalog &middot; Safe checkout link-out / reservation preview (no live charges processed on this page).
            </p>
          </div>
        </article>
      </div>
    </section>
  `;
}


//# sourceURL=components\HeroDrop.ts
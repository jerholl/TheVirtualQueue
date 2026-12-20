                                                   
import { renderMerchArtwork } from '../utils/art.js?v=83a5e13c';
import {
  escapeHtml,
  formatMoney,
  getAllocationPct,
  getFulfillmentLabel,
  getStatusClass
} from '../utils/format.js?v=83a5e13c';

export function renderProductModal(
  drop                  ,
  selectedColorwayId        ,
  selectedVariantId        ,
  waitlistConfirmed         
)         {
  if (!drop) return '';

  const colorway = drop.colorways.find((c) => c.id === selectedColorwayId) || drop.colorways[0];
  const variant = drop.variants.find((v) => v.id === selectedVariantId) || drop.variants[0];
  const isArchive = drop.availability === 'Archive';
  const unitPriceCents = drop.priceCents + (variant.priceDeltaCents || 0);
  const pct = getAllocationPct(drop.unitsRemaining, drop.unitsTotal);
  const statusClass = getStatusClass(drop.availability);

  return `
    <div class="modal-backdrop" id="product-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-drop-title">
      <div class="product-modal">
        <button type="button" class="modal-close-btn" id="modal-close-btn" aria-label="Close product details">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>

        <div class="modal-grid">
          <div class="modal-art-col">
            <div class="modal-art-frame" id="modal-art-frame">
              ${renderMerchArtwork(drop, colorway, false)}
            </div>
            <div class="modal-art-caption">
              <span>VIEWING: <strong>${escapeHtml(colorway.label.toUpperCase())}</strong></span>
              <span>SKU: <strong>${escapeHtml(drop.sku)}</strong></span>
            </div>
          </div>

          <div class="modal-info-col">
            <div class="modal-badges">
              <span class="ticket-badge ${statusClass}">${escapeHtml(drop.availability)}</span>
              <span class="ticket-badge badge-batch">${escapeHtml(drop.batchLabel)}</span>
              <span class="ticket-badge badge-subtle">${escapeHtml(drop.format)}</span>
            </div>

            <h2 class="modal-title" id="modal-drop-title">${escapeHtml(drop.title)}</h2>
            <p class="modal-project-line">
              ${escapeHtml(drop.project)} &middot; <strong>${escapeHtml(drop.banner)}</strong>${
                drop.secondaryBanner ? ` &times; <strong>${escapeHtml(drop.secondaryBanner)}</strong>` : ''
              }
            </p>

            <div class="modal-price-row">
              <span class="modal-price">${formatMoney(unitPriceCents)}</span>
              <span class="modal-window">${escapeHtml(drop.releaseWindow)}</span>
            </div>

            ${
              pct !== null && !isArchive
                ? `
                <div class="allocation-meter modal-alloc">
                  <div class="allocation-head">
                    <span>BATCH ALLOCATION</span>
                    <span class="mono-strong">${drop.unitsRemaining} / ${drop.unitsTotal} LEFT</span>
                  </div>
                  <div class="allocation-track">
                    <div class="allocation-fill ${pct <= 25 ? 'is-critical' : ''}" style="width:${pct}%"></div>
                  </div>
                </div>
              `
                : ''
            }

            <div class="selector-group">
              <div class="selector-label">
                COLORWAY: <strong>${escapeHtml(colorway.label)}</strong>
              </div>
              <div class="swatch-row">
                ${drop.colorways
                  .map(
                    (cw) => `
                    <button type="button" class="swatch-btn ${cw.id === colorway.id ? 'is-active' : ''}" data-select-colorway="${escapeHtml(cw.id)}" aria-label="Colorway: ${escapeHtml(cw.label)}" title="${escapeHtml(cw.label)}">
                      <span class="swatch-fill" style="background:${escapeHtml(cw.hex)}; border-color:${escapeHtml(cw.accentHex)}"></span>
                      <span class="swatch-name">${escapeHtml(cw.label)}</span>
                    </button>
                  `
                  )
                  .join('')}
              </div>
            </div>

            <div class="selector-group">
              <div class="selector-label">
                SIZE / EDITION: <strong>${escapeHtml(variant.label)}</strong>
              </div>
              <div class="variant-row">
                ${drop.variants
                  .map((v) => {
                    const delta = v.priceDeltaCents
                      ? v.priceDeltaCents > 0
                        ? ` (+${formatMoney(v.priceDeltaCents)})`
                        : ` (${formatMoney(v.priceDeltaCents)})`
                      : '';
                    return `
                      <button type="button" class="variant-pill ${v.id === variant.id ? 'is-active' : ''} ${!v.inStock ? 'is-oos' : ''}" data-select-variant="${escapeHtml(v.id)}" ${!v.inStock ? 'disabled' : ''}>
                        ${escapeHtml(v.label)}${escapeHtml(delta)}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            ${
              isArchive
                ? `
                <div class="waitlist-box">
                  <h3>Retired to the Archive Vault</h3>
                  ${
                    waitlistConfirmed
                      ? `<p class="waitlist-ok">Logged! We&rsquo;ll ping you if ${escapeHtml(drop.project)} gets a Batch 02 re-issue.</p>`
                      : `
                        <p>This run is completely claimed. Enter your email to cast a vote for a future re-issue.</p>
                        <form id="archive-waitlist-form" class="waitlist-form">
                          <input type="email" id="waitlist-email" required placeholder="you@domain.com" aria-label="Email for re-issue alert">
                          <button type="submit" class="btn btn-primary">Notify Me</button>
                        </form>
                      `
                  }
                </div>
              `
                : `
                <div class="modal-action-row">
                  <button type="button" class="btn btn-primary btn-block" id="modal-add-to-bag">
                    Add to Queue Bag &mdash; ${formatMoney(unitPriceCents)}
                  </button>
                </div>
              `
            }

            <div class="prop-note-card">
              <div class="prop-note-kicker">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                BEHIND THE PROP / DESIGN
              </div>
              <p>${escapeHtml(drop.behindTheProp)}</p>
            </div>

            <div class="fulfillment-disclosure ${drop.fulfillment === 'POD' ? 'is-pod' : 'is-batch'}">
              <div class="fulfill-head">
                <strong>${escapeHtml(getFulfillmentLabel(drop.fulfillment))}</strong>
                <span>${escapeHtml(drop.leadTime)}</span>
              </div>
              <p>${escapeHtml(drop.fulfillmentNote)}</p>
            </div>

            <ul class="modal-specs">
              ${drop.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </div>
  `;
}


//# sourceURL=components\ProductModal.ts
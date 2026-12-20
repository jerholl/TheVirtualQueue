                                                   
import { renderMerchArtwork } from '../utils/art.js';
import {
  escapeHtml,
  formatMoney,
  getAllocationPct,
  getFulfillmentShort,
  getStatusClass
} from '../utils/format.js';

export function renderDropCard(drop           )         {
  const defaultColorway = drop.colorways[0];
  const isArchive = drop.availability === 'Archive';
  const pct = getAllocationPct(drop.unitsRemaining, drop.unitsTotal);
  const statusClass = getStatusClass(drop.availability);

  return `
    <article class="drop-card ${isArchive ? 'is-archived-card' : ''}" data-open-drop="${escapeHtml(drop.id)}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(drop.title)}">
      <div class="drop-card-media">
        ${renderMerchArtwork(drop, defaultColorway, true)}
        <div class="card-top-badges">
          <span class="ticket-badge ${statusClass}">${escapeHtml(drop.availability)}</span>
          <span class="ticket-badge badge-subtle">${escapeHtml(getFulfillmentShort(drop.fulfillment))}</span>
        </div>
        <span class="card-format-pill">${escapeHtml(drop.format)}</span>
      </div>

      <div class="card-perf-line" aria-hidden="true"></div>

      <div class="drop-card-body">
        <div class="card-meta-row">
          <span class="card-sku">${escapeHtml(drop.sku)}</span>
          <span class="card-batch">${escapeHtml(drop.batchLabel)}</span>
        </div>

        <h3 class="drop-card-title">${escapeHtml(drop.title)}</h3>
        <p class="drop-card-project">${escapeHtml(drop.project)} &middot; <span>${escapeHtml(drop.banner)}</span></p>

        <div class="card-swatches" aria-label="Available colorways">
          ${drop.colorways
            .map(
              (cw) =>
                `<span class="swatch-dot" style="background:${escapeHtml(cw.hex)}; border-color:${escapeHtml(cw.accentHex)}" title="${escapeHtml(cw.label)}"></span>`
            )
            .join('')}
          <span class="card-window">${escapeHtml(drop.releaseWindow)}</span>
        </div>

        ${
          pct !== null && !isArchive
            ? `
            <div class="card-alloc">
              <div class="allocation-track slim">
                <div class="allocation-fill ${pct <= 25 ? 'is-critical' : ''}" style="width:${pct}%"></div>
              </div>
              <span class="card-alloc-text">${drop.unitsRemaining} / ${drop.unitsTotal} left</span>
            </div>
          `
            : isArchive
              ? `<div class="card-alloc archived-line">${drop.unitsTotal || 0} / ${drop.unitsTotal || 0} claimed &middot; Retired ${escapeHtml(drop.archivedDate || '')}</div>`
              : `<div class="card-alloc open-line">Open POD allocation &middot; Always available</div>`
        }

        <div class="drop-card-footer">
          <span class="drop-price ${isArchive ? 'price-muted' : ''}">${formatMoney(drop.priceCents)}</span>
          ${
            isArchive
              ? `<span class="card-action-link">View Vault &rarr;</span>`
              : `<button type="button" class="btn-mini-add" data-quick-add="${escapeHtml(drop.id)}" aria-label="Quick add ${escapeHtml(drop.title)} to Queue Bag">+ Bag</button>`
          }
        </div>
      </div>
    </article>
  `;
}


//# sourceURL=components\DropCard.ts
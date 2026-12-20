                                                   
import { renderMerchArtwork } from '../utils/art.js?v=83a5e13c';
import {
  escapeHtml,
  formatMoney,
  getAllocationPct,
  getFulfillmentShort,
  getStatusClass
} from '../utils/format.js?v=83a5e13c';

export function renderDropCard(drop           )         {
  const defaultColorway = drop.colorways[0];
  const isArchive = drop.availability === 'Archive';
  const pct = getAllocationPct(drop.unitsRemaining, drop.unitsTotal);
  const statusClass = getStatusClass(drop.availability);

  return `
    <article class="drop-card ${isArchive ? 'is-archived-card' : ''}" data-open-drop="${escapeHtml(drop.id)}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(drop.title)}">
      <div class="drop-card-media">
        ${renderMerchArtwork(drop, defaultColorway, true)}
        <span class="ticket-badge card-corner-badge ${statusClass}">${escapeHtml(drop.availability)}</span>
        ${
          isArchive
            ? ''
            : `<button type="button" class="btn-add-pill" data-quick-add="${escapeHtml(drop.id)}" aria-label="Quick add ${escapeHtml(drop.title)} to Queue Bag">+ Add</button>`
        }
      </div>

      <div class="drop-card-body">
        <div class="drop-price-row">
          <span class="drop-price ${isArchive ? 'price-muted' : ''}">${formatMoney(drop.priceCents)}</span>
          <span class="card-fulfill-chip">${escapeHtml(getFulfillmentShort(drop.fulfillment))}</span>
        </div>

        <h3 class="drop-card-title">${escapeHtml(drop.title)}</h3>
        <p class="drop-card-project">${escapeHtml(drop.banner)} &middot; <span>${escapeHtml(drop.format)}</span></p>

        <div class="card-swatches" aria-label="Available colorways">
          ${drop.colorways
            .map(
              (cw) =>
                `<span class="swatch-dot" style="background:${escapeHtml(cw.hex)}; border-color:${escapeHtml(cw.accentHex)}" title="${escapeHtml(cw.label)}"></span>`
            )
            .join('')}
          <span class="card-sku">${escapeHtml(drop.sku)}</span>
        </div>

        ${
          pct !== null && !isArchive
            ? `
            <div class="card-alloc">
              <div class="allocation-track slim">
                <div class="allocation-fill ${pct <= 25 ? 'is-critical' : ''}" style="width:${pct}%"></div>
              </div>
              <span class="card-alloc-text">${drop.unitsRemaining} / ${drop.unitsTotal} left &middot; ${escapeHtml(drop.batchLabel)}</span>
            </div>
          `
            : isArchive
              ? `<div class="card-alloc archived-line">${drop.unitsTotal || 0} / ${drop.unitsTotal || 0} claimed &middot; Retired ${escapeHtml(drop.archivedDate || '')}</div>`
              : `<div class="card-alloc open-line">In stock &middot; Open POD edition</div>`
        }
      </div>
    </article>
  `;
}


//# sourceURL=components\DropCard.ts
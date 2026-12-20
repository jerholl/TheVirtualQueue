import { CHECKOUT_CONFIG } from '../config/checkout.js?v=76eb7d8e';
                                                                     
import { computeCartTotals } from '../utils/cart.js?v=76eb7d8e';
import { escapeHtml, formatMoney, getFulfillmentShort } from '../utils/format.js?v=76eb7d8e';

                                                                   

export function renderQueueBagDrawer(
  isOpen         ,
  items            ,
  mode            ,
  lastReceipt                          
)         {
  const totals = computeCartTotals(items);

  return `
    <div class="drawer-overlay ${isOpen ? 'is-open' : ''}" id="bag-overlay" aria-hidden="${!isOpen}">
      <aside class="bag-drawer" role="dialog" aria-modal="true" aria-label="Queue Bag and drop reservation">
        <div class="drawer-head">
          <div>
            <span class="drawer-kicker">STANDBY PASS // CART</span>
            <h2 class="drawer-title">Queue Bag <span>(${totals.itemCount})</span></h2>
          </div>
          <button type="button" class="drawer-close-btn" id="bag-close-btn" aria-label="Close Queue Bag">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        ${
          mode === 'receipt' && lastReceipt
            ? renderReceiptView(lastReceipt)
            : mode === 'handoff'
              ? renderHandoffView(items, totals)
              : mode === 'reserve'
                ? renderReserveView(totals)
                : renderBagItemsView(items, totals)
        }
      </aside>
    </div>
  `;
}

function renderBagItemsView(items            , totals                                      )         {
  if (items.length === 0) {
    return `
      <div class="drawer-empty">
        <div class="empty-ticket-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>
        </div>
        <h3>Your Queue Bag is empty</h3>
        <p>Step into a limited drop or pick up a staple tee, enamel pin, or audio cassette bundle.</p>
        <button type="button" class="btn btn-primary" id="bag-browse-btn">Browse Active Drops</button>
      </div>
    `;
  }

  return `
    <div class="drawer-shipping-bar">
      <div class="shipping-bar-text">
        ${
          totals.freeShippingUnlocked
            ? `<strong class="ok-txt">Free US Shipping Unlocked</strong>`
            : `Add <strong>${formatMoney(totals.freeShippingRemainingCents)}</strong> more for free US shipping`
        }
      </div>
      <div class="allocation-track slim">
        <div class="allocation-fill is-shipping" style="width:${totals.freeShippingPct}%"></div>
      </div>
    </div>

    <div class="bundle-hint ${totals.bundleUnlocked ? 'is-unlocked' : ''}">
      <span class="bundle-tag">${totals.bundleUnlocked ? 'UNLOCKED' : 'BUNDLE HINT'}</span>
      <p>${escapeHtml(totals.bundleHint)}</p>
    </div>

    <div class="drawer-items">
      ${items
        .map(
          (item) => `
          <div class="bag-item">
            <div class="bag-item-swatch" style="background:${escapeHtml(item.colorwayHex)}; border-color:${escapeHtml(item.colorwayAccentHex)}">
              <span>${escapeHtml(item.artMotif.slice(0, 3))}</span>
            </div>
            <div class="bag-item-body">
              <div class="bag-item-top">
                <strong class="bag-item-title">${escapeHtml(item.title)}</strong>
                <button type="button" class="bag-remove-btn" data-cart-remove="${escapeHtml(item.key)}" aria-label="Remove ${escapeHtml(item.title)}">&times;</button>
              </div>
              <div class="bag-item-meta">
                ${escapeHtml(item.colorwayLabel)} &middot; ${escapeHtml(item.variantLabel)} &middot; <span>${escapeHtml(getFulfillmentShort(item.fulfillment))}</span>
              </div>
              <div class="bag-item-bottom">
                <div class="qty-control">
                  <button type="button" data-cart-dec="${escapeHtml(item.key)}" aria-label="Decrease quantity">&minus;</button>
                  <span>${item.quantity}</span>
                  <button type="button" data-cart-inc="${escapeHtml(item.key)}" aria-label="Increase quantity">+</button>
                </div>
                <strong class="bag-item-price">${formatMoney(item.unitPriceCents * item.quantity)}</strong>
              </div>
            </div>
          </div>
        `
        )
        .join('')}
    </div>

    <div class="drawer-footer">
      <div class="summary-line">
        <span>Subtotal</span>
        <span>${formatMoney(totals.subtotalCents)}</span>
      </div>
      ${
        totals.bundleUnlocked
          ? `<div class="summary-line is-discount"><span>Park Pack Bundle</span><span>&minus;${formatMoney(totals.bundleDiscountCents)}</span></div>`
          : ''
      }
      <div class="summary-line is-total">
        <span>Est. Total</span>
        <span>${formatMoney(totals.estimatedTotalCents)}</span>
      </div>
      <div class="drawer-cta-stack">
        <button type="button" class="btn btn-primary btn-block" id="bag-handoff-btn">
          Proceed to External Checkout &rarr;
        </button>
        <button type="button" class="btn btn-secondary btn-block" id="bag-reserve-btn">
          Hold Spot / Pre-Order Interest
        </button>
      </div>
      <p class="drawer-footnote">No payment is collected on this static preview site. Provider: ${escapeHtml(CHECKOUT_CONFIG.providerLabel)}.</p>
    </div>
  `;
}

function renderHandoffView(items            , totals                                      )         {
  return `
    <div class="drawer-scroll-panel">
      <button type="button" class="drawer-back-btn" id="bag-back-btn">&larr; Back to Queue Bag</button>
      <div class="handoff-card">
        <span class="ticket-badge status-preorder">STATIC CHECKOUT HANDOFF</span>
        <h3>Ready to transfer to checkout</h3>
        <p>
          This storefront is safely configured for external checkout (<strong>Stripe Payment Links</strong>, <strong>Fourthwall</strong>, or <strong>Printify</strong>) so zero card data touches this site.
        </p>
        <div class="handoff-summary">
          <div><span>Items queued</span><strong>${totals.itemCount}</strong></div>
          <div><span>Estimated total</span><strong>${formatMoney(totals.estimatedTotalCents)}</strong></div>
          <div><span>Configured provider</span><strong>${escapeHtml(CHECKOUT_CONFIG.provider.toUpperCase())}</strong></div>
          <div><span>Target storefront</span><strong class="mono-truncate">${escapeHtml(CHECKOUT_CONFIG.storefrontUrl)}</strong></div>
        </div>
        <div class="handoff-links">
          <div class="selector-label">ITEM LINK-OUT HOOKS (src/data/merchDrops.ts)</div>
          ${items
            .map(
              (item) => `
              <div class="handoff-item-row">
                <span>${escapeHtml(item.sku)} &times;${item.quantity}</span>
                <code>${escapeHtml(item.externalUrl || CHECKOUT_CONFIG.storefrontUrl)}</code>
              </div>
            `
            )
            .join('')}
        </div>
        <div class="drawer-cta-stack">
          <button type="button" class="btn btn-primary btn-block" id="bag-switch-reserve-btn">
            Save Drop Reservation Instead
          </button>
          <a href="${escapeHtml(CHECKOUT_CONFIG.storefrontUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-block ${CHECKOUT_CONFIG.liveExternalLinksEnabled ? '' : 'is-preview-link'}">
            ${CHECKOUT_CONFIG.liveExternalLinksEnabled ? 'Open Live Checkout →' : 'Preview Storefront URL (Disabled Flag)'}
          </a>
        </div>
      </div>
    </div>
  `;
}

function renderReserveView(totals                                      )         {
  return `
    <div class="drawer-scroll-panel">
      <button type="button" class="drawer-back-btn" id="bag-back-btn">&larr; Back to Queue Bag</button>
      <div class="handoff-card">
        <span class="ticket-badge status-boarding">DROP RESERVATION</span>
        <h3>Reserve your spot in Batch 01</h3>
        <p>Leave your email to log pre-order interest for your ${totals.itemCount} queued item(s). We&rsquo;ll issue a local boarding receipt now &mdash; no payment required.</p>
        <form id="reservation-form" class="reserve-form">
          <label class="form-lbl">
            <span>Email Address</span>
            <input type="email" id="reserve-email" required placeholder="you@domain.com" autocomplete="email">
          </label>
          <label class="form-lbl">
            <span>Note (optional &mdash; sizing, pickup, or question)</span>
            <textarea id="reserve-note" rows="3" placeholder="Interested in Batch 01 shipping estimate..."></textarea>
          </label>
          <div class="summary-line is-total">
            <span>Queued Value</span>
            <span>${formatMoney(totals.estimatedTotalCents)}</span>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Issue Reservation Ticket</button>
        </form>
        <p class="drawer-footnote">Hook ready for Web3Forms POST in <code>src/config/checkout.ts</code> (<code>ENABLE_LIVE_RESERVATION_POST</code>).</p>
      </div>
    </div>
  `;
}

function renderReceiptView(receipt                   )         {
  return `
    <div class="drawer-scroll-panel">
      <div class="receipt-ticket">
        <div class="receipt-kicker">BOARDING INTEREST CONFIRMED</div>
        <div class="receipt-code">${escapeHtml(receipt.ticketId)}</div>
        <p class="receipt-sub">Logged for <strong>${escapeHtml(receipt.email)}</strong></p>
        <div class="card-perf-line" aria-hidden="true"></div>
        <div class="receipt-items">
          ${receipt.items
            .map(
              (item) => `
              <div class="receipt-row">
                <span>${escapeHtml(item.quantity)}&times; ${escapeHtml(item.title)} (${escapeHtml(item.variantLabel)})</span>
                <strong>${formatMoney(item.unitPriceCents * item.quantity)}</strong>
              </div>
            `
            )
            .join('')}
        </div>
        <div class="summary-line is-total">
          <span>Est. Total (No Charge)</span>
          <span>${formatMoney(receipt.subtotalCents)}</span>
        </div>
        <p class="drawer-footnote">Saved locally in your browser. Enable <code>ENABLE_LIVE_RESERVATION_POST</code> in <code>src/config/checkout.ts</code> to route receipts to your inbox.</p>
        <button type="button" class="btn btn-primary btn-block" id="bag-done-btn">Back to Gift Shop</button>
      </div>
    </div>
  `;
}


//# sourceURL=components\QueueBagDrawer.ts
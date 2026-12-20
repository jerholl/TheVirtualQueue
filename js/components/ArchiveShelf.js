                                                   
import { renderDropCard } from './DropCard.js?v=76eb7d8e';

export function renderArchiveShelf(archivedDrops             )         {
  return `
    <section class="archive-section" id="archive">
      <div class="shell">
        <div class="section-head">
          <div>
            <span class="section-kicker archive-kicker">PAST RELEASES // VAULT</span>
            <h2 class="section-title">Retired Attractions &amp; Archive Shelf</h2>
          </div>
          <span class="section-note">Sold-out runs kept on display for collectors &amp; lore hunters</span>
        </div>

        <div class="drops-grid archive-grid">
          ${archivedDrops.map(renderDropCard).join('')}
        </div>
      </div>
    </section>

    <section class="fulfillment-section" id="fulfillment">
      <div class="shell">
        <div class="section-head">
          <div>
            <span class="section-kicker">OPERATIONS &amp; MARGINS</span>
            <h2 class="section-title">How Drops Are Fulfilled</h2>
          </div>
          <span class="section-note">Built to keep indie film margins healthy</span>
        </div>

        <div class="fulfillment-grid">
          <div class="fulfill-card">
            <span class="ticket-badge status-open">EVERGREEN // POD</span>
            <h3>Print-on-Demand Staples</h3>
            <p>Tees, hoodies, archival posters, and open-edition zines run through Fourthwall or Printify with zero upfront inventory risk. Every size stays available without tying up film production cash.</p>
            <ul>
              <li>Best for: Open editions, multi-size apparel, global shipping</li>
              <li>Target margin: 22&ndash;35% after base cost &amp; payment fees</li>
              <li>Rule: Promote to local batch only after 30+ proven orders</li>
            </ul>
          </div>

          <div class="fulfill-card">
            <span class="ticket-badge status-low">LIMITED // LOCAL RUN</span>
            <h3>Small-Batch Collector Drops</h3>
            <p>Numbered screenprints, enamel pins, and cassette bundles are ordered in tight batches (50&ndash;100 units) for high tactile quality, signed cards, and genuine timed-entry urgency.</p>
            <ul>
              <li>Best for: Pins, signed posters, tapes, numbered zines</li>
              <li>Target margin: 45&ndash;65% once run breaks even (~35% sold)</li>
              <li>Rule: Pre-order / interest capture first when unit cost &gt; $8</li>
            </ul>
          </div>

          <div class="fulfill-card">
            <span class="ticket-badge status-preorder">HYBRID // DIGITAL</span>
            <h3>Digital Bundles &amp; Margin Cushion</h3>
            <p>Pairing physical tapes or zines with instant FLAC audio, scripts, or PDFs raises perceived value while adding near-zero marginal cost &mdash; keeping Park Pack bundle discounts profitable.</p>
            <ul>
              <li>Best for: Culburn, Tunnels to New, annotated scripts</li>
              <li>Target margin: 80&ndash;92% on digital-only tiers</li>
              <li>Rule: Offset shipping promos with digital add-ons</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}


//# sourceURL=components\ArchiveShelf.ts
export function renderFooter()         {
  const year = new Date().getFullYear();
  return `
    <footer class="store-footer">
      <div class="shell footer-inner">
        <div class="footer-brand">
          <span class="brand-logo-pill footer-logo-pill">
            <img src="/vq-logo-moss.png" alt="The Virtual Queue" class="footer-logo">
          </span>
          <p>Timed-entry merch drops, collector relics, and archive releases for independent film, animation, and narrative worlds &mdash; powered by The Immortal Vault.</p>
          <div class="footer-banners-mini">
            The Immortal Vault &middot; Steinmetz Pictures &middot; Beckllen Creative &middot; KnightHawk &middot; WYD FILMS
          </div>
        </div>

        <div class="footer-col">
          <h3>Departments</h3>
          <a href="#top">Featured Drop</a>
          <a href="#catalog">All Active Drops</a>
          <a href="#banners">Studio Banners</a>
          <a href="#archive">Archive Vault</a>
        </div>

        <div class="footer-col">
          <h3>Help &amp; Links</h3>
          <a href="#fulfillment">Shipping &amp; POD Info</a>
          <a href="/disney">Disney News Archive</a>
          <a href="/universal">Universal News Archive</a>
          <a href="/contact">Contact &amp; Support</a>
          <a href="/legal">Privacy &amp; Terms</a>
        </div>
      </div>
      <div class="shell footer-bottom">
        <span>&copy; ${year} The Virtual Queue &middot; The Immortal Vault. All rights reserved.</span>
        <span class="mono-meta">Static JAMstack Catalog &middot; External Checkout Ready</span>
      </div>
    </footer>
  `;
}


//# sourceURL=components\Footer.ts
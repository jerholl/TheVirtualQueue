export function renderFooter()         {
  const year = new Date().getFullYear();
  return `
    <footer class="store-footer">
      <div class="shell footer-inner">
        <div class="footer-brand">
          <img src="/vq-logo-nav.png" alt="The Virtual Queue" class="footer-logo">
          <p>Timed-entry merch drops, collector relics, and archive releases for independent film, animation, and narrative worlds.</p>
          <div class="footer-banners-mini">
            The Immortal Vault &middot; Steinmetz Pictures &middot; Beckllen Creative &middot; KnightHawk &middot; WYD FILMS
          </div>
        </div>

        <div class="footer-col">
          <h3>Gift Shop</h3>
          <a href="#top">Now Boarding</a>
          <a href="#catalog">Active Catalog</a>
          <a href="#banners">Studio Gates</a>
          <a href="#archive">Archive Vault</a>
        </div>

        <div class="footer-col">
          <h3>Dispatch &amp; Info</h3>
          <a href="#fulfillment">Fulfillment Model</a>
          <a href="/disney">Disney News Archive</a>
          <a href="/universal">Universal News Archive</a>
          <a href="/contact">Contact &amp; Press</a>
          <a href="/legal">Privacy &amp; Terms</a>
        </div>
      </div>
      <div class="shell footer-bottom">
        <span>&copy; ${year} The Virtual Queue. All rights reserved.</span>
        <span class="mono-meta">STATIC JAMSTACK CATALOG &middot; NO LIVE PAYMENT CAPTURE</span>
      </div>
    </footer>
  `;
}


//# sourceURL=components\Footer.ts
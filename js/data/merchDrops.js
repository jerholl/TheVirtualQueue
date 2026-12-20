                                                                            

export const STORE_BANNERS         
                    
               
                  
                 
   = [
  {
    name: 'The Immortal Vault',
    code: 'GATE A',
    tagline: 'Creature features, midnight horror, & archival relics',
    accent: '#FF8A2B'
  },
  {
    name: 'Steinmetz Pictures',
    code: 'GATE B',
    tagline: 'Found footage dossiers, analog suspense, & slow-burn drama',
    accent: '#38BDF8'
  },
  {
    name: 'Beckllen Creative',
    code: 'GATE C',
    tagline: 'Worldbuilding, nostalgic haunts, & park-inspired oddities',
    accent: '#FBBF24'
  },
  {
    name: 'KnightHawk',
    code: 'GATE D',
    tagline: 'Audio dramas, broadcast tapes, & moody field experiments',
    accent: '#A78BFA'
  },
  {
    name: 'WYD FILMS',
    code: 'GATE E',
    tagline: 'Offbeat genre shorts, drive-in prints, & transit tales',
    accent: '#10B981'
  }
];

export const DROP_FORMATS               = [
  'Apparel',
  'Enamel Pins',
  'Posters',
  'Zines/Scripts',
  'Audio/Digital Bundles'
];

export const MERCH_DROPS              = [
  // 1. HERO / NOW BOARDING — THE BRUTE
  {
    id: 'the-brute-batch-01-tee',
    sku: 'VQ-IV-001',
    title: 'The Brute — Heavyweight Attraction Tee',
    subtitle: 'Vintage ride-exit merch reimagined for the creature short',
    project: 'The Brute',
    banner: 'The Immortal Vault',
    format: 'Apparel',
    availability: 'Low Allocation',
    featuredHero: true,
    batchLabel: 'Batch 01',
    releaseWindow: 'Dec 20 – Jan 10',
    unitsRemaining: 18,
    unitsTotal: 100,
    priceCents: 3800,
    fulfillment: 'SMALL_BATCH',
    fulfillmentNote:
      'Local screenprint pilot run on 280 GSM heavyweight cotton. Hand-tagged with a stamped Batch 01 boarding stub inside the hem. Restocks move to POD only after Batch 01 sells out.',
    leadTime: 'Ships in 5–8 business days',
    behindTheProp:
      'Designed like the oversized tee you grab on the way out of a dark-ride gift shop in 1998. The back-plate silhouette pulls directly from frame 412 of the practical lighting test before the final color grade.',
    specs: [
      '280 GSM combed ringspun heavyweight cotton',
      'Soft-hand discharge front + oversized back plate',
      'Woven neck tag + numbered Batch 01 ticket stub card',
      'Boxy relaxed fit — size down for a standard cut'
    ],
    colorways: [
      { id: 'obsidian', label: 'Obsidian Black', hex: '#14161C', accentHex: '#FF8A2B', textHex: '#F5F3EE' },
      { id: 'ash', label: 'Faded Concrete', hex: '#3A3E47', accentHex: '#FBBF24', textHex: '#F5F3EE' },
      { id: 'rust', label: 'Marquee Rust', hex: '#5A261E', accentHex: '#FDE68A', textHex: '#FFF7ED' }
    ],
    variants: [
      { id: 's', label: 'S', inStock: true },
      { id: 'm', label: 'M', inStock: true },
      { id: 'l', label: 'L', inStock: true },
      { id: 'xl', label: 'XL', inStock: true },
      { id: '2xl', label: '2XL', priceDeltaCents: 400, inStock: true }
    ],
    artMotif: 'BRUTE',
    tags: ['Batch 01', 'Gift Shop Classic', 'Numbered Card'],
    checkoutUrl: 'https://shop.thevirtualqueue.com/products/the-brute-batch-01-tee'
  },

  // 2. FOUND FOOTAGE ARTIFACTS — ENAMEL PIN
  {
    id: 'found-footage-artifacts-vhs-pin',
    sku: 'VQ-SP-002',
    title: 'Found Footage Artifacts — Evidence Tape Pin',
    subtitle: 'Hard-enamel VHS cassette pin on stamped dossier backing card',
    project: 'Found Footage Artifacts',
    banner: 'Steinmetz Pictures',
    format: 'Enamel Pins',
    availability: 'Now Boarding',
    batchLabel: 'Batch 01',
    releaseWindow: 'Dec 20 – Jan 24',
    unitsRemaining: 34,
    unitsTotal: 75,
    priceCents: 1800,
    fulfillment: 'SMALL_BATCH',
    fulfillmentNote:
      'Small-batch die-struck soft/hard enamel pin stocked locally. Includes a thick 350gsm evidence-tag backing card with serialized archive stamp.',
    leadTime: 'Ships in 3–5 business days',
    behindTheProp:
      'Modeled directly after the weathered labeling used on tape #04 from the Found Footage Artifacts edit bench. Look closely at the spine code — it mirrors the exact timecode where the audio drops out.',
    specs: [
      '1.75" wide hard enamel with brushed gunmetal plating',
      'Dual rubber clutches for jackets, lanyards, & park bags',
      'Numbered Steinmetz Pictures evidence backing card',
      'Glow-in-the-dark reel window accent'
    ],
    colorways: [
      { id: 'gunmetal', label: 'VHS Gunmetal', hex: '#1E242E', accentHex: '#38BDF8', textHex: '#E0F2FE' },
      { id: 'amber-tape', label: 'Signal Amber', hex: '#281F16', accentHex: '#FF8A2B', textHex: '#FFEDD5' }
    ],
    variants: [
      { id: 'single', label: 'Single Pin', inStock: true },
      { id: 'twin', label: 'Pin + Sticker Pack', priceDeltaCents: 600, inStock: true }
    ],
    artMotif: 'VHS',
    tags: ['Glow Accent', 'Evidence Card'],
    checkoutUrl: 'https://shop.thevirtualqueue.com/products/found-footage-vhs-pin'
  },

  // 3. DATE NIGHT — SCREENPRINT POSTER
  {
    id: 'date-night-drive-in-poster',
    sku: 'VQ-WY-003',
    title: 'Date Night — Midnight Drive-In Print',
    subtitle: '18×24" 3-color metallic ink poster inspired by retro theater lobbies',
    project: 'Date Night',
    banner: 'Beckllen Creative',
    secondaryBanner: 'WYD FILMS',
    format: 'Posters',
    availability: 'Low Allocation',
    batchLabel: 'Run of 50',
    releaseWindow: 'Dec 20 – Jan 05',
    unitsRemaining: 11,
    unitsTotal: 50,
    priceCents: 4400,
    fulfillment: 'SMALL_BATCH',
    fulfillmentNote:
      'Signed and hand-numbered 18×24" print pulled locally in a single run of 50. Shipped rolled in kraft archival tubes with wax-sealed tissue.',
    leadTime: 'Ships in 5–7 business days',
    behindTheProp:
      'The typography nods to 1980s drive-in intermission reels while embedding three subtle props from the diner and parking-lot sequence inside the headlight beams.',
    specs: [
      '18" × 24" museum-grade 100lb French Paper stock',
      '3-pass screenprint with subtle warm metallic ink',
      'Signed & hand-numbered out of 50',
      'Ships in crush-resistant kraft mailing tube'
    ],
    colorways: [
      { id: 'midnight', label: 'Midnight Teal / Amber', hex: '#0F1C26', accentHex: '#FF8A2B', textHex: '#F8FAFC' },
      { id: 'crimson', label: 'Matinee Crimson', hex: '#261115', accentHex: '#FBBF24', textHex: '#FEF3C7' }
    ],
    variants: [
      { id: 'unsigned', label: 'Standard Run', inStock: true },
      { id: 'signed', label: 'Director Signed', priceDeltaCents: 1000, inStock: true }
    ],
    artMotif: 'DRIVEIN',
    tags: ['Signed Option', 'Hand-Numbered'],
    checkoutUrl: 'https://shop.thevirtualqueue.com/products/date-night-drive-in-poster'
  },

  // 4. THE MIMIC — ANNOTATED SCRIPT & ZINE
  {
    id: 'the-mimic-annotated-script',
    sku: 'VQ-IV-004',
    title: 'The Mimic — Annotated Script & Field Zine',
    subtitle: 'Print-on-demand production dossier with storyboards & director notes',
    project: 'The Mimic',
    banner: 'The Immortal Vault',
    format: 'Zines/Scripts',
    availability: 'Pre-Order',
    batchLabel: 'Batch 01',
    releaseWindow: 'Pre-Order · Ships Jan',
    unitsRemaining: 62,
    unitsTotal: 100,
    priceCents: 2400,
    fulfillment: 'POD',
    fulfillmentNote:
      'Fulfilled via print-on-demand saddle-stitched / perfect-bound partner (evergreen catalog item) to keep margins predictable without holding warehouse stock.',
    leadTime: 'Pre-order ships mid-January',
    behindTheProp:
      'Includes the original shooting draft alongside handwritten blocking margins, lighting diagrams, and a cut ending scene that never made the festival edit.',
    specs: [
      '64 pages, 6" × 9" matte uncoated cream stock',
      'Full shooting script + 14 pages of storyboard frames',
      'Redacted "Alternate Ending" appendix',
      'Includes digital PDF companion link upon release'
    ],
    colorways: [
      { id: 'dossier', label: 'Archival Cream', hex: '#23201B', accentHex: '#FBBF24', textHex: '#FEF3C7' }
    ],
    variants: [
      { id: 'print-pdf', label: 'Print Zine + PDF', inStock: true },
      { id: 'digital', label: 'Digital PDF Only', priceDeltaCents: -1200, inStock: true }
    ],
    artMotif: 'SCRIPT',
    tags: ['Pre-Order', 'Includes PDF'],
    checkoutUrl: 'https://shop.thevirtualqueue.com/products/the-mimic-annotated-script'
  },

  // 5. THE RUSTLE — APPAREL (POD)
  {
    id: 'the-rustle-field-hoodie',
    sku: 'VQ-KH-005',
    title: 'The Rustle — Night-Watch Field Hoodie',
    subtitle: 'Midweight fleece hoodie built for cold night shoots & park closes',
    project: 'The Rustle',
    banner: 'KnightHawk',
    secondaryBanner: 'Steinmetz Pictures',
    format: 'Apparel',
    availability: 'Now Boarding',
    batchLabel: 'Evergreen 01',
    releaseWindow: 'Open Window',
    unitsRemaining: null,
    unitsTotal: null,
    priceCents: 5800,
    fulfillment: 'POD',
    fulfillmentNote:
      'Evergreen print-on-demand fulfillment via Printify/Fourthwall. Printed to order with zero dead inventory so every size stays available.',
    leadTime: 'Printed & shipped in 5–9 business days',
    behindTheProp:
      'Inspired by the lantern-lit tree line motif from The Rustle. The minimal sleeve coordinates point to the sound-stage woods where we recorded the opening wind track.',
    specs: [
      '8.5 oz ring-spun cotton/poly fleece blend',
      'Subtle chest badge + full back topo graphic',
      'Tonal flat drawcords & reinforced kangaroo pocket',
      'Evergreen POD fulfillment — zero stock waste'
    ],
    colorways: [
      { id: 'pine', label: 'Night Pine', hex: '#14201C', accentHex: '#10B981', textHex: '#ECFDF5' },
      { id: 'charcoal', label: 'Stage Charcoal', hex: '#1D2026', accentHex: '#A78BFA', textHex: '#F3F4F6' }
    ],
    variants: [
      { id: 's', label: 'S', inStock: true },
      { id: 'm', label: 'M', inStock: true },
      { id: 'l', label: 'L', inStock: true },
      { id: 'xl', label: 'XL', inStock: true },
      { id: '2xl', label: '2XL', priceDeltaCents: 500, inStock: true }
    ],
    artMotif: 'RUSTLE',
    tags: ['Evergreen POD', 'All Sizes'],
    checkoutUrl: 'https://shop.thevirtualqueue.com/products/the-rustle-field-hoodie'
  },

  // 6. THE ROT — ENAMEL PIN SET
  {
    id: 'the-rot-specimen-pin-set',
    sku: 'VQ-IV-006',
    title: 'The Rot — Bio-Specimen Pin Duo',
    subtitle: '2-pin collector card with UV-reactive spore accents',
    project: 'The Rot',
    banner: 'The Immortal Vault',
    format: 'Enamel Pins',
    availability: 'Low Allocation',
    batchLabel: 'Batch 01',
    releaseWindow: 'Dec 20 – Jan 15',
    unitsRemaining: 9,
    unitsTotal: 75,
    priceCents: 2600,
    fulfillment: 'SMALL_BATCH',
    fulfillmentNote:
      'Remaining inventory from our first local drop of 75 numbered specimen cards. Once the final 9 cards leave the vault, The Rot moves to Archive.',
    leadTime: 'Ships in 3–5 business days',
    behindTheProp:
      'Each pin replicates the prop department’s containment markers taped onto the greenhouse jars in Act II. Under blacklight, the lime enamel flares bright green.',
    specs: [
      'Set of 2 hard-enamel pins (1.25" & 1.5")',
      'UV-reactive / blacklight enamel accent fill',
      'Stamped foil-accent containment card',
      'Only 9 numbered sets left in Batch 01'
    ],
    colorways: [
      { id: 'spore', label: 'Containment Green', hex: '#141D16', accentHex: '#10B981', textHex: '#D1FAE5' },
      { id: 'amber', label: 'Quarantine Amber', hex: '#231A10', accentHex: '#FF8A2B', textHex: '#FFEDD5' }
    ],
    variants: [
      { id: 'duo', label: '2-Pin Set', inStock: true }
    ],
    artMotif: 'ROT',
    tags: ['Only 9 Left', 'UV Reactive'],
    checkoutUrl: 'https://shop.thevirtualqueue.com/products/the-rot-specimen-pin-set'
  },

  // 7. INHERITANCE — POSTER (POD)
  {
    id: 'inheritance-archival-poster',
    sku: 'VQ-SP-007',
    title: 'Inheritance — Archival Key Art Poster',
    subtitle: 'Minimalist architectural print on heavy matte museum stock',
    project: 'Inheritance',
    banner: 'Steinmetz Pictures',
    format: 'Posters',
    availability: 'Pre-Order',
    batchLabel: 'First Print',
    releaseWindow: 'Pre-Order · Ships Jan',
    unitsRemaining: 44,
    unitsTotal: 80,
    priceCents: 3000,
    fulfillment: 'POD',
    fulfillmentNote:
      'Giclée print-on-demand via archival poster lab to keep shipping affordable globally without risking bent flat-stock inventory.',
    leadTime: 'Ships in 6–10 business days',
    behindTheProp:
      'Strips the short film down to its central hallway geometry and brass key motif — quiet enough to frame in a living room while rewarding anyone who caught the final shot.',
    specs: [
      '18" × 24" (or 12" × 16") archival matte giclée',
      'Fade-resistant pigmented ink (200+ gsm paper)',
      'Designed specifically to fit standard IKEA/target frames',
      'Zero plastic sleeve — recyclable tube packaging'
    ],
    colorways: [
      { id: 'slate', label: 'Slate & Brass', hex: '#181C24', accentHex: '#FBBF24', textHex: '#F8FAFC' },
      { id: 'sepia', label: 'Heirloom Sepia', hex: '#261E19', accentHex: '#E7C28D', textHex: '#FEF3C7' }
    ],
    variants: [
      { id: '12x16', label: '12" × 16"', inStock: true },
      { id: '18x24', label: '18" × 24"', priceDeltaCents: 800, inStock: true }
    ],
    artMotif: 'KEY',
    tags: ['Archival Giclée', 'Frame-Ready'],
    checkoutUrl: 'https://shop.thevirtualqueue.com/products/inheritance-archival-poster'
  },

  // 8. SPOOKY TOWN — APPAREL (OPEN EDITION POD)
  {
    id: 'spooky-town-souvenir-tee',
    sku: 'VQ-BC-008',
    title: 'Spooky Town — Main Street Souvenir Tee',
    subtitle: 'Cheerful haunted-town tee styled like a classic seasonal attraction',
    project: 'Spooky Town',
    banner: 'Beckllen Creative',
    format: 'Apparel',
    availability: 'Open Edition',
    batchLabel: 'Open Run',
    releaseWindow: 'Always Boarding',
    unitsRemaining: null,
    unitsTotal: null,
    priceCents: 3200,
    fulfillment: 'POD',
    fulfillmentNote:
      'Evergreen print-on-demand edition fulfilled through Fourthwall/Printify. Keeps the Spooky Town line available year-round with consistent unit margins.',
    leadTime: 'Printed & shipped in 4–7 business days',
    behindTheProp:
      'Conceived as the official tourist shirt from the fictional Spooky Town audio-visual universe — equal parts retro theme-park map emblem and October boardwalk souvenir.',
    specs: [
      'Midweight 100% ring-spun cotton crewneck',
      'Distressed souvenir crest front print',
      'Pre-shrunk unisex sizing',
      'Evergreen open edition'
    ],
    colorways: [
      { id: 'night', label: 'October Navy', hex: '#141926', accentHex: '#FBBF24', textHex: '#FEF3C7' },
      { id: 'pumpkin', label: 'Lantern Orange', hex: '#4F2411', accentHex: '#FDE68A', textHex: '#FFF7ED' },
      { id: 'bone', label: 'Foggy Bone', hex: '#3D3B38', accentHex: '#FF8A2B', textHex: '#F5F3EE' }
    ],
    variants: [
      { id: 's', label: 'S', inStock: true },
      { id: 'm', label: 'M', inStock: true },
      { id: 'l', label: 'L', inStock: true },
      { id: 'xl', label: 'XL', inStock: true },
      { id: '2xl', label: '2XL', priceDeltaCents: 300, inStock: true }
    ],
    artMotif: 'SPOOKY',
    tags: ['Evergreen POD', 'Year-Round'],
    checkoutUrl: 'https://shop.thevirtualqueue.com/products/spooky-town-souvenir-tee'
  },

  // 9. CULBURN — AUDIO / DIGITAL BUNDLE
  {
    id: 'culburn-cassette-digital-bundle',
    sku: 'VQ-KH-009',
    title: 'Culburn — Complete Broadcast Tape & Digital Bundle',
    subtitle: 'Limited cassette shell + lossless audio drama & liner notes PDF',
    project: 'Culburn',
    banner: 'KnightHawk',
    format: 'Audio/Digital Bundles',
    availability: 'Now Boarding',
    batchLabel: 'Batch 01',
    releaseWindow: 'Dec 20 – Feb 01',
    unitsRemaining: 41,
    unitsTotal: 100,
    priceCents: 2800,
    fulfillment: 'HYBRID_DIGITAL',
    fulfillmentNote:
      'Small-batch duplicated Type I cassette mailed locally, paired with an instant digital FLAC/MP3 + transcript download link so buyers can listen right away.',
    leadTime: 'Digital instant · Tape ships in 5–7 days',
    behindTheProp:
      'The story of Culburn lives in cracked static and late-night radio calls. Duplicating a real translucent amber tape felt like the only right physical home for the complete season.',
    specs: [
      'Real translucent-shell cassette (60 min runtime)',
      'Double-sided J-card with town map & episode log',
      'Instant FLAC/MP3 + annotated script PDF bundle',
      'Includes secret bonus static track on Side B'
    ],
    colorways: [
      { id: 'violet', label: 'Static Violet', hex: '#1B1628', accentHex: '#A78BFA', textHex: '#EDE9FE' },
      { id: 'amber-shell', label: 'Signal Amber', hex: '#241910', accentHex: '#FF8A2B', textHex: '#FFEDD5' }
    ],
    variants: [
      { id: 'tape-digital', label: 'Cassette + Digital', inStock: true },
      { id: 'digital-only', label: 'Digital Audio Only', priceDeltaCents: -1600, inStock: true }
    ],
    artMotif: 'TAPE',
    tags: ['Instant Digital', 'Real Cassette'],
    checkoutUrl: 'https://shop.thevirtualqueue.com/products/culburn-cassette-bundle'
  },

  // 10. TUNNELS TO NEW — AUDIO / DIGITAL + ZINE BUNDLE
  {
    id: 'tunnels-to-new-transit-bundle',
    sku: 'VQ-WY-010',
    title: 'Tunnels to New — Transit Map Zine & Score Bundle',
    subtitle: 'Fold-out underground map booklet paired with the full original score',
    project: 'Tunnels to New',
    banner: 'WYD FILMS',
    secondaryBanner: 'The Immortal Vault',
    format: 'Audio/Digital Bundles',
    availability: 'Low Allocation',
    batchLabel: 'Batch 01',
    releaseWindow: 'Dec 20 – Jan 18',
    unitsRemaining: 14,
    unitsTotal: 60,
    priceCents: 2600,
    fulfillment: 'HYBRID_DIGITAL',
    fulfillmentNote:
      'Small-batch risograph map zine shipped flat with a stamped metro boarding card granting instant access to the digital soundtrack & commentary track.',
    leadTime: 'Digital instant · Zine ships in 4–6 days',
    behindTheProp:
      'Every fictional station line on the fold-out map corresponds to a chapter in Tunnels to New. Pair the audio commentary track while tracing the route from Station 0 to New.',
    specs: [
      '28-page transit guide zine + fold-out line map',
      'Foil-stamped metro token boarding card',
      'Download code for original score + audio commentary',
      'Hand-assembled in a batch of 60'
    ],
    colorways: [
      { id: 'metro', label: 'Metro Emerald', hex: '#0F1F1D', accentHex: '#10B981', textHex: '#D1FAE5' },
      { id: 'blueprint', label: 'Blueprint Cyan', hex: '#0F1B26', accentHex: '#38BDF8', textHex: '#E0F2FE' }
    ],
    variants: [
      { id: 'bundle', label: 'Map Zine + Score', inStock: true },
      { id: 'digital-score', label: 'Score + Commentary Only', priceDeltaCents: -1400, inStock: true }
    ],
    artMotif: 'TRANSIT',
    tags: ['Fold-Out Map', 'Instant Audio'],
    checkoutUrl: 'https://shop.thevirtualqueue.com/products/tunnels-to-new-bundle'
  },

  // =========================================================================
  // ARCHIVE / PAST RELEASES SHELF (Retired Ride Merchandise)
  // =========================================================================

  {
    id: 'archive-the-brute-test-script',
    sku: 'VQ-IV-A01',
    title: 'The Brute — Test-Press Production Zine',
    subtitle: 'Original photocopied lookbook distributed at the first private screening',
    project: 'The Brute',
    banner: 'The Immortal Vault',
    format: 'Zines/Scripts',
    availability: 'Archive',
    batchLabel: 'Vaulted Run',
    releaseWindow: 'Vaulted Oct 2026',
    archivedDate: 'Oct 2026',
    unitsRemaining: 0,
    unitsTotal: 40,
    priceCents: 2000,
    fulfillment: 'SMALL_BATCH',
    fulfillmentNote: 'Retired small-batch run of 40. No longer stocked — join the re-issue waitlist if you want a Batch 02 reprint.',
    leadTime: 'Currently vaulted',
    behindTheProp: 'Stapled by hand the night before our screening with rough lighting polaroids and early monster sketches.',
    specs: ['36 pages B&W riso print', '40 / 40 claimed', 'Hand-numbered screening edition'],
    colorways: [
      { id: 'vault-blk', label: 'Archived Charcoal', hex: '#1C1D21', accentHex: '#9CA3AF', textHex: '#E5E7EB' }
    ],
    variants: [{ id: 'vaulted', label: 'Vaulted (0 Left)', inStock: false }],
    artMotif: 'SCRIPT',
    tags: ['Vaulted', 'First Screening']
  },

  {
    id: 'archive-spooky-town-opening-pin',
    sku: 'VQ-BC-A02',
    title: 'Spooky Town — Opening-Night Gate Pin',
    subtitle: 'Inaugural antique-brass lapel pin marking season one launch',
    project: 'Spooky Town',
    banner: 'Beckllen Creative',
    format: 'Enamel Pins',
    availability: 'Archive',
    batchLabel: 'Vaulted Run',
    releaseWindow: 'Vaulted Sep 2026',
    archivedDate: 'Sep 2026',
    unitsRemaining: 0,
    unitsTotal: 75,
    priceCents: 1600,
    fulfillment: 'SMALL_BATCH',
    fulfillmentNote: 'All 75 antique-brass pins have been retired to the archive shelf.',
    leadTime: 'Currently vaulted',
    behindTheProp: 'Modeled after an old metal turnstile token for the town square gates.',
    specs: ['1.5" antique brass soft enamel', '75 / 75 claimed', 'Numbered gate pass card'],
    colorways: [
      { id: 'brass', label: 'Antique Brass', hex: '#211C15', accentHex: '#D4A373', textHex: '#FEF3C7' }
    ],
    variants: [{ id: 'vaulted', label: 'Vaulted (0 Left)', inStock: false }],
    artMotif: 'SPOOKY',
    tags: ['Vaulted', 'Opening Night']
  },

  {
    id: 'archive-date-night-lobby-cards',
    sku: 'VQ-WY-A03',
    title: 'Date Night — Festival Lobby Card Set',
    subtitle: 'Four 8×10" glossy stills from the premiere run',
    project: 'Date Night',
    banner: 'WYD FILMS',
    format: 'Posters',
    availability: 'Archive',
    batchLabel: 'Vaulted Run',
    releaseWindow: 'Vaulted Aug 2026',
    archivedDate: 'Aug 2026',
    unitsRemaining: 0,
    unitsTotal: 30,
    priceCents: 3200,
    fulfillment: 'SMALL_BATCH',
    fulfillmentNote: 'Original festival premiere set of 30. Retired after the summer screening series.',
    leadTime: 'Currently vaulted',
    behindTheProp: 'Printed to echo vintage cinema display cases flanking the snack bar doors.',
    specs: ['Set of 4 heavy gloss lobby cards', '30 / 30 claimed', 'Stamped belly-band sleeve'],
    colorways: [
      { id: 'lobby', label: 'Vaulted Noir', hex: '#181920', accentHex: '#94A3B8', textHex: '#E2E8F0' }
    ],
    variants: [{ id: 'vaulted', label: 'Vaulted (0 Left)', inStock: false }],
    artMotif: 'DRIVEIN',
    tags: ['Vaulted', 'Festival Run']
  },

  {
    id: 'archive-culburn-pilot-reel',
    sku: 'VQ-KH-A04',
    title: 'Culburn — Pilot Broadcast Reel & Slipmat',
    subtitle: 'Early test release featuring raw episode 01 static recordings',
    project: 'Culburn',
    banner: 'KnightHawk',
    format: 'Audio/Digital Bundles',
    availability: 'Archive',
    batchLabel: 'Vaulted Run',
    releaseWindow: 'Vaulted Nov 2026',
    archivedDate: 'Nov 2026',
    unitsRemaining: 0,
    unitsTotal: 50,
    priceCents: 3400,
    fulfillment: 'HYBRID_DIGITAL',
    fulfillmentNote: 'Pilot test pressing retired once the full Season 01 Cassette Bundle boarded.',
    leadTime: 'Currently vaulted',
    behindTheProp: 'Captures the rough early voice tests and analog tape hiss that defined the show’s tone.',
    specs: ['Felt turntable slipmat + demo download', '50 / 50 claimed', 'Archival KnightHawk seal'],
    colorways: [
      { id: 'pilot', label: 'Decommissioned Slate', hex: '#191722', accentHex: '#9CA3AF', textHex: '#E5E7EB' }
    ],
    variants: [{ id: 'vaulted', label: 'Vaulted (0 Left)', inStock: false }],
    artMotif: 'TAPE',
    tags: ['Vaulted', 'Pilot Pressing']
  }
];


//# sourceURL=data\merchDrops.ts
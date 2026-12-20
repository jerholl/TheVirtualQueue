import { CHECKOUT_CONFIG } from '../config/checkout.js?v=83a5e13c';
                                                                                                                

const CART_STORAGE_KEY = 'vq-queue-bag-v1';
const WAITLIST_STORAGE_KEY = 'vq-waitlist-v1';
const RESERVATIONS_STORAGE_KEY = 'vq-reservations-v1';

export function loadCart()             {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCart(items            )       {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function buildCartKey(dropId        , colorwayId        , variantId        )         {
  return `${dropId}__${colorwayId}__${variantId}`;
}

export function addItemToCart(
  items            ,
  drop           ,
  colorway                ,
  variant                
)             {
  const key = buildCartKey(drop.id, colorway.id, variant.id);
  const unitPriceCents = drop.priceCents + (variant.priceDeltaCents || 0);
  const existing = items.find((item) => item.key === key);
  if (existing) {
    const maxUnits = drop.unitsRemaining !== null ? drop.unitsRemaining : 20;
    const nextQty = Math.min(maxUnits, existing.quantity + 1);
    return items.map((item) => (item.key === key ? { ...item, quantity: nextQty } : item));
  }
  const next           = {
    key,
    dropId: drop.id,
    sku: drop.sku,
    title: drop.title,
    project: drop.project,
    banner: drop.banner,
    format: drop.format,
    colorwayId: colorway.id,
    colorwayLabel: colorway.label,
    colorwayHex: colorway.hex,
    colorwayAccentHex: colorway.accentHex,
    variantId: variant.id,
    variantLabel: variant.label,
    unitPriceCents,
    quantity: 1,
    fulfillment: drop.fulfillment,
    externalUrl: variant.externalUrl || drop.checkoutUrl,
    artMotif: drop.artMotif
  };
  return [...items, next];
}

export function updateCartQuantity(items            , key        , delta        )             {
  return items
    .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(items            , key        )             {
  return items.filter((item) => item.key !== key);
}

                             
                    
                        
                              
                          
                     
                              
                                
                                     
                          
 

export function computeCartTotals(items            )             {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalCents = items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);

  const hasBigPiece = items.some((i) => i.format === 'Apparel' || i.format === 'Posters');
  const hasSmallPiece = items.some(
    (i) => i.format === 'Enamel Pins' || i.format === 'Zines/Scripts' || i.format === 'Audio/Digital Bundles'
  );
  const bundleUnlocked = hasBigPiece && hasSmallPiece;
  const bundleDiscountCents = bundleUnlocked ? CHECKOUT_CONFIG.bundleDiscountCents : 0;

  let bundleHint = 'Pair any Apparel/Poster with a Pin, Zine, or Audio Bundle to unlock the $12 Park Pack discount.';
  if (bundleUnlocked) {
    bundleHint = 'Park Pack Collector Bundle unlocked — $12 applied at checkout handoff.';
  } else if (hasBigPiece) {
    bundleHint = 'Add any Enamel Pin, Zine/Script, or Audio Bundle to save $12 with the Park Pack discount.';
  } else if (hasSmallPiece) {
    bundleHint = 'Add any Apparel item or Poster to save $12 with the Park Pack discount.';
  }

  const estimatedTotalCents = Math.max(0, subtotalCents - bundleDiscountCents);
  const threshold = CHECKOUT_CONFIG.freeShippingThresholdCents;
  const freeShippingRemainingCents = Math.max(0, threshold - estimatedTotalCents);
  const freeShippingUnlocked = estimatedTotalCents >= threshold && itemCount > 0;
  const freeShippingPct = Math.min(100, Math.round((estimatedTotalCents / threshold) * 100));

  return {
    itemCount,
    subtotalCents,
    bundleDiscountCents,
    bundleUnlocked,
    bundleHint,
    estimatedTotalCents,
    freeShippingUnlocked,
    freeShippingRemainingCents,
    freeShippingPct
  };
}

export function saveReservation(record                   )       {
  try {
    const raw = localStorage.getItem(RESERVATIONS_STORAGE_KEY);
    const list                      = raw ? JSON.parse(raw) : [];
    list.unshift(record);
    localStorage.setItem(RESERVATIONS_STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
  } catch {
    // Ignore storage error
  }
}

export function saveWaitlistEntry(dropId        , email        )       {
  try {
    const raw = localStorage.getItem(WAITLIST_STORAGE_KEY);
    const map                           = raw ? JSON.parse(raw) : {};
    const current = Array.isArray(map[dropId]) ? map[dropId] : [];
    if (!current.includes(email)) current.push(email);
    map[dropId] = current;
    localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage error
  }
}


//# sourceURL=utils\cart.ts
                                                                             

export function formatMoney(cents        )         {
  const dollars = cents / 100;
  return Number.isInteger(dollars) ? `$${dollars}` : `$${dollars.toFixed(2)}`;
}

export function escapeHtml(value                                    )         {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getStatusClass(status                    )         {
  switch (status) {
    case 'Now Boarding':
      return 'status-boarding';
    case 'Low Allocation':
      return 'status-low';
    case 'Pre-Order':
      return 'status-preorder';
    case 'Open Edition':
      return 'status-open';
    case 'Archive':
      return 'status-archive';
  }
}

export function getFulfillmentLabel(type                 )         {
  switch (type) {
    case 'POD':
      return 'Print-on-Demand';
    case 'SMALL_BATCH':
      return 'Small-Batch Local';
    case 'HYBRID_DIGITAL':
      return 'Small-Batch + Digital';
  }
}

export function getFulfillmentShort(type                 )         {
  switch (type) {
    case 'POD':
      return 'POD';
    case 'SMALL_BATCH':
      return 'LOCAL RUN';
    case 'HYBRID_DIGITAL':
      return 'PHYSICAL + DIGITAL';
  }
}

export function getAllocationPct(remaining               , total               )                {
  if (remaining === null || total === null || total <= 0) return null;
  return Math.max(0, Math.min(100, Math.round((remaining / total) * 100)));
}

export function generateTicketCode(prefix = 'RES-VQ')         {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${out}`;
}


//# sourceURL=utils\format.ts
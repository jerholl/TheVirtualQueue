                                                          

/**
 * Safe static/JAMstack checkout & reservation configuration.
 *
 * Swap these values when connecting a live provider (Stripe Payment Links,
 * Fourthwall, Printify, or a Web3Forms/Formspree endpoint). Never place secret
 * API keys in this client-side file — only public storefront URLs and public
 * form access keys belong here.
 *
 * Reference environment variable names (if migrated to Vite / Cloudflare Pages):
 *   PUBLIC_CHECKOUT_PROVIDER   = 'stripe_link' | 'fourthwall' | 'printify' | 'reservation_only'
 *   PUBLIC_EXTERNAL_STORE_URL  = 'https://shop.thevirtualqueue.com'
 *   PUBLIC_STRIPE_LINK_FALLBACK= 'https://buy.stripe.com/...'
 *   PUBLIC_RESERVATION_ENDPOINT= 'https://api.web3forms.com/submit'
 *   PUBLIC_WEB3FORMS_KEY       = '8b482fbd-bd96-4fb4-afc2-14999d23e009'
 */
                                 
                             
                        
                        
                                                                                                      
                                    
                                                                                        
                              
                             
                                                                          
                                     
                                                                                  
                              
 

export const CHECKOUT_CONFIG                 = {
  provider: 'fourthwall',
  providerLabel: 'Fourthwall / Printify Link-Out (Preview Mode)',
  storefrontUrl: 'https://shop.thevirtualqueue.com',
  liveExternalLinksEnabled: false,
  reservationEndpoint: 'https://api.web3forms.com/submit',
  // Reuses the existing public Web3Forms key already configured in contact.html.
  // Set liveReservationPost to true inside handleReservationSubmit when ready to email submissions.
  web3FormsAccessKey: '8b482fbd-bd96-4fb4-afc2-14999d23e009',
  freeShippingThresholdCents: 7500,
  bundleDiscountCents: 1200
};

/** Toggle to actually POST reservation emails via Web3Forms in production. */
export const ENABLE_LIVE_RESERVATION_POST = false;


//# sourceURL=config\checkout.ts
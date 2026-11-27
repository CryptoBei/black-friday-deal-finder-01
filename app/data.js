// Deal data for CartMath. Every price below was read on 2026-11-27 from the
// named source: the store's own product or listing page where one was
// reachable, otherwise a deals source that names the store. Prices are USD.
// "usual" is the regular/reference price the same source printed beside the
// sale price; the discount shown on the site is computed from the two, so the
// numbers always add up. verdict/evidence is our honest read of whether the
// cut is real, based on what the source itself said.

export const CHECKED_AT = '2026-11-27 07:25 UTC';

export const SOURCES = {
  nineToFiveBestBuy: {
    name: '9to5Toys Best Buy roundup',
    url: 'https://9to5toys.com/2026/11/26/best-buy-main-event-black-friday-sale-now-live/',
  },
  tradingView: {
    name: 'TradingView / Benzinga roundup',
    url: 'https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/',
  },
  bestBuyStore: {
    name: 'Best Buy product page',
    url: 'https://www.bestbuy.com/product/insignia-55-class-qf-series-qled-4k-uhd-smart-fire-tv/J2FPJK97F5/sku/6616640/reviews',
  },
  walmartStore: {
    name: 'Walmart product page',
    url: 'https://www.walmart.com/ip/Hisense-65-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-65H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise/20206324665',
  },
  targetStore: {
    name: 'Target listing page',
    url: 'https://WWW.TARGET.COM/s/wireless+airpods',
  },
};

const A = 'Amazon';
const BB = 'Best Buy';
const WM = 'Walmart';
const TG = 'Target';

// verdict: 'low' = source calls it a new/all-time low, 'strong' = deep cut
// worth acting on, 'routine' = real but ordinary sale pricing.
export const DEALS = [
  { id: 'airpods-pro-3-amazon', product: 'Apple AirPods Pro 3', store: A, category: 'Audio', sale: 149, usual: 249, url: 'https://link.amazon/B07k0CEGA', source: 'nineToFiveBestBuy', verdict: 'low', evidence: 'Roundup flags $100 off; the same $149 price is live at three stores.', group: 'airpods-pro-3' },
  { id: 'airpods-pro-3-target', product: 'Apple AirPods Pro 3', store: TG, category: 'Audio', sale: 149.99, usual: 249.99, url: 'https://WWW.TARGET.COM/s/wireless+airpods', source: 'targetStore', verdict: 'low', evidence: 'Target listing shows $149.99 against a $249.99 regular price.', group: 'airpods-pro-3' },
  { id: 'airpods-max-2', product: 'Apple AirPods Max 2', store: A, category: 'Audio', sale: 419, usual: 549, url: 'https://link.amazon/B01Hntsu2', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: '$130 off list in the roundup; no lower price was shown elsewhere.' },
  { id: 'beats-360', product: 'Beats 360 Wireless Headphones', store: A, category: 'Audio', sale: 249, usual: 349, url: 'https://link.amazon/B0iYawxcK', source: 'nineToFiveBestBuy', verdict: 'low', evidence: 'Source marks it an all-time low.' },
  { id: 'beats-studio-pro', product: 'Beats Studio Pro (Matte White)', store: WM, category: 'Audio', sale: 99, usual: 299, url: 'https://www.walmart.com/ip/Beats-by-Dr-Dre-Studio-Pro-Wireless-Headphones-Matte-White-Bundle/14280620660', source: 'walmartStore', verdict: 'strong', evidence: 'Store page: $99 for Matte White and White & Black; other colours are $149.95, so pick the colour first.', note: 'Matte White / White & Black only' },
  { id: 'beats-solo-4', product: 'Beats Solo 4', store: TG, category: 'Audio', sale: 79.99, usual: 199.99, url: 'https://www.target.com/c/electronics/-/n-5xtg6/Nao-433200?Nao=192', source: 'tradingView', verdict: 'strong', evidence: '60% off the printed regular price in the roundup.' },
  { id: 'bose-qc', product: 'Bose QuietComfort Headphones', store: TG, category: 'Audio', sale: 169.99, usual: 359.99, url: 'https://www.target.com/c/electronics/-/n-5xtg6/Nao-433200?Nao=192', source: 'tradingView', verdict: 'strong', evidence: 'Less than half the printed regular price.' },
  { id: 'airtag-2', product: 'Apple AirTag (2nd generation), single', store: A, category: 'Accessories', sale: 18, usual: 29, url: 'https://link.amazon/B04qpdmMY', source: 'nineToFiveBestBuy', verdict: 'low', evidence: 'Source marks it an all-time low.' },
  { id: 'apple-pencil-usbc', product: 'Apple Pencil (USB-C)', store: A, category: 'Accessories', sale: 49, usual: 79, url: 'https://link.amazon/B00onChzS', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: '$30 off list; check iPad compatibility on the product page.' },
  { id: 'watch-series-12', product: 'Apple Watch Series 12 GPS 42mm', store: A, category: 'Wearables', sale: 299, usual: 399, url: 'https://link.amazon/B0cxgE5NG', source: 'nineToFiveBestBuy', verdict: 'low', evidence: 'Source marks it an all-time low.' },
  { id: 'watch-se-3', product: 'Apple Watch SE 3 GPS 40mm', store: A, category: 'Wearables', sale: 179, usual: 249, url: 'https://link.amazon/B000uQFZv', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: 'Roundup shows it cut again from $199 to $179.' },
  { id: 'watch-ultra-4', product: 'Apple Watch Ultra 4 GPS + Cellular 49mm', store: A, category: 'Wearables', sale: 649, usual: 799, url: 'https://link.amazon/B0i4t6rSc', source: 'nineToFiveBestBuy', verdict: 'low', evidence: 'Source calls it a new all-time low, $150 off.' },
  { id: 'pixel-watch-5', product: 'Google Pixel Watch 5 41mm', store: A, category: 'Wearables', sale: 285, usual: 400, url: 'https://www.amazon.com/dp/B0H7X25DRT?ie=UTF8&plpRedirect=mhFallback&s=psc&ASIN=B0H7X25DRT&lv=shuf&tag=toysj-20&channelId=1', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: 'Roundup notes it dropped again to $285.' },
  { id: 'macbook-neo', product: 'Apple MacBook Neo 13-inch 256GB', store: A, category: 'Computing', sale: 599, usual: 699, url: 'https://link.amazon/B00DubRkn', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: 'Roundup: now even lower at $100 off.' },
  { id: 'macbook-air-m5', product: 'Apple MacBook Air 13-inch M5 16GB/512GB', store: A, category: 'Computing', sale: 999, usual: 1299, url: 'https://link.amazon/B05iL1ATJ', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: '$300 off the printed regular price.' },
  { id: 'macbook-pro-m6-amazon', product: 'Apple MacBook Pro 14-inch M6 16GB/1TB', store: A, category: 'Computing', sale: 1779, usual: 1999, url: 'https://link.amazon/B0aFYaLlT', source: 'nineToFiveBestBuy', verdict: 'low', evidence: 'Source marks it an all-time low; Best Buy lists the M6 line from $1,749.', group: 'macbook-pro-m6' },
  { id: 'macbook-pro-m6-bestbuy', product: 'Apple MacBook Pro (M6), from', store: BB, category: 'Computing', sale: 1749, usual: 1999, url: 'https://www.bestbuy.com/black-friday', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: 'Doorbuster line: save $250, starting at $1,749. Confirm your configuration price in the cart.', group: 'macbook-pro-m6', note: 'Starting price' },
  { id: 'mac-mini-m6', product: 'Apple Mac mini M6 16GB/256GB', store: A, category: 'Computing', sale: 779, usual: 899, url: 'https://link.amazon/B06Di4Xnh', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: '$120 off list in the roundup.' },
  { id: 'studio-display', product: 'Apple Studio Display, tilt stand', store: A, category: 'Computing', sale: 1399, usual: 1599, url: 'https://link.amazon/B02pebXFc', source: 'nineToFiveBestBuy', verdict: 'routine', evidence: 'A real $200 cut, but only 13% — ordinary sale pricing for this display.' },
  { id: 'ipad-mini', product: 'Apple iPad mini (A20 Pro) 128GB', store: A, category: 'Tablets', sale: 599, usual: 699, url: 'https://link.amazon/B0aTmxI1F', source: 'nineToFiveBestBuy', verdict: 'low', evidence: 'Source marks it an all-time low at $100 off.' },
  { id: 'galaxy-tab-s11', product: 'Samsung Galaxy Tab S11 128GB', store: A, category: 'Tablets', sale: 700, usual: 1000, url: 'https://www.amazon.com/dp/B0FGKCL9C2?tag=toysj-20&psc=1', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: '30% off the printed regular price.' },
  { id: 'pixel-11', product: 'Google Pixel 11', store: A, category: 'Phones', sale: 692, usual: 899, url: 'https://amzn.to/3U9EyxC', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: 'Roundup notes it dropped again to $692.' },
  { id: 'pixel-11-pro', product: 'Google Pixel 11 Pro', store: A, category: 'Phones', sale: 749, usual: 1099, url: 'https://amzn.to/3U9FVMM', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: '$350 off the printed regular price.' },
  { id: 'pixel-11-pro-xl', product: 'Google Pixel 11 Pro XL', store: A, category: 'Phones', sale: 899, usual: 1299, url: 'https://www.amazon.com/dp/B0H8387SYN?ie=UTF8&plpRedirect=mhFallback&s=psc&ASIN=B0H8387SYN&lv=shuf&tag=toysj-20&channelId=1', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: '$400 off the printed regular price.' },
  { id: 'galaxy-s26-ultra', product: 'Samsung Galaxy S26 Ultra 256GB', store: A, category: 'Phones', sale: 950, usual: 1400, url: 'https://link.amazon/B0ij7pyeg', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: '$450 off the printed regular price.' },
  { id: 'galaxy-z-fold-8', product: 'Samsung Galaxy Z Fold 8 256GB', store: A, category: 'Phones', sale: 1550, usual: 1900, url: 'https://link.amazon/B00Qa7cyn', source: 'nineToFiveBestBuy', verdict: 'strong', evidence: '$350 off the printed regular price.' },
  { id: 'hisense-h5r1', product: 'Hisense 65-inch H5R1 4K Roku TV (2026)', store: WM, category: 'TVs', sale: 228, usual: 398, url: 'https://www.walmart.com/ip/Hisense-65-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-65H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise/20206324665', source: 'walmartStore', verdict: 'strong', evidence: 'Store page confirms $228. The $398 reference is Walmart\u2019s own, so judge it on $228 for a 65-inch 4K screen.', note: 'Free shipping' },
  { id: 'insignia-qf-55', product: 'Insignia 55-inch QF Series QLED 4K Fire TV', store: BB, category: 'TVs', sale: 199.99, usual: 399.99, url: 'https://www.bestbuy.com/product/insignia-55-class-qf-series-qled-4k-uhd-smart-fire-tv/J2FPJK97F5/sku/6616640/reviews', source: 'bestBuyStore', verdict: 'routine', evidence: 'Store page shows $199.99 against a $399.99 comparable value — half price, but this line is discounted most of the year.' },
  { id: 'switch-2-bundle', product: 'Nintendo Switch 2 + Mario Kart World Bundle', store: TG, category: 'Gaming', sale: 499.99, usual: 549.99, url: 'https://www.target.com/s/mario+bundle', source: 'targetStore', verdict: 'routine', evidence: 'Only $50 off, but a current console bundle is rarely cut at all; buy it for the bundle, not the discount.' },
  { id: 'kindle-paperwhite', product: 'Amazon Kindle Paperwhite', store: TG, category: 'Reading', sale: 129.99, usual: 199.99, url: 'https://www.target.com/c/electronics/-/n-5xtg6/Nao-433200?Nao=192', source: 'tradingView', verdict: 'strong', evidence: 'Roundup reports a $70 reduction at Target.' },
  { id: 'google-home-speaker', product: 'Google Home Speaker (2026)', store: BB, category: 'Smart Home', sale: 80, usual: 100, url: 'https://www.bestbuy.com/black-friday', source: 'nineToFiveBestBuy', verdict: 'low', evidence: 'Source marks $80 an all-time low against the $100 regular price.' },
  { id: 'hp-omnibook-5', product: 'HP OmniBook 5 14-inch OLED Touchscreen Laptop', store: BB, category: 'Computing', sale: 449.99, usual: 799.99, url: 'https://www.bestbuy.com/black-friday', source: 'tradingView', verdict: 'strong', evidence: 'Roundup: $449.99, down $350 at Best Buy. Confirm the configuration on the sale page.' },
];

const markets = new Set(['amazon.com','amazon.in','amazon.co.uk','amazon.de','amazon.fr','amazon.es','amazon.it','amazon.ca','amazon.com.au','amazon.co.jp','amazon.com.br','amazon.com.mx','amazon.nl','amazon.se','amazon.sg','amazon.ae','amazon.sa']);

// Canonicalize on the server before any outbound request. Substring matching is unsafe.
export function normalizeProductUrl(value: string): string {
  if(typeof value !== 'string' || value.length > 2048) throw new Error('Enter a valid Amazon product link.');
  let url: URL;
  try {url=new URL(value);} catch {throw new Error('Enter a valid Amazon product link.');}
  const hostname=url.hostname.toLowerCase().replace(/^www\./,'');
  if(url.protocol!=='https:' || url.username || url.password || url.port || !markets.has(hostname))throw new Error('Use an HTTPS product link from a supported Amazon website.');
  const asin=url.pathname.match(/\/(?:dp|gp\/product)\/([a-z0-9]{10})(?:\/|$)/i)?.[1];
  if(!asin)throw new Error('Use a product page link containing its product ID.');
  return `https://www.${hostname}/dp/${asin.toUpperCase()}`;
}

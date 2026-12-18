import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeProductUrl} from '../lib/product-url.ts';
test('canonicalizes product links and removes tracking data',()=>{assert.equal(normalizeProductUrl('https://www.amazon.in/item/dp/B012345678?tag=tracking'),'https://www.amazon.in/dp/B012345678');assert.equal(normalizeProductUrl('https://amazon.co.uk/gp/product/B012345678/'),'https://www.amazon.co.uk/dp/B012345678');});
test('rejects host-substring bypasses, credentials, local addresses and non-product URLs',()=>{for(const url of ['https://amazon.com.evil.example/dp/B012345678','https://evilamazon.com/dp/B012345678','https://amazon.com@127.0.0.1/dp/B012345678','http://amazon.com/dp/B012345678','https://amazon.com:8443/dp/B012345678','https://127.0.0.1/dp/B012345678','file:///etc/passwd','https://amazon.com/s?k=thing'])assert.throws(()=>normalizeProductUrl(url));});

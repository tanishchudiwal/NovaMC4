import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enquiryText, whatsappUrl } from './enquiry.ts';

const labels = { product: 'Product', quantity: 'Quantity', use: 'Buying for', name: 'Name', city: 'City' };

test('skips empty fields and keeps label order', () => {
  const enquiry = { product: '1500 V connector', quantity: '100 pairs', use: 'Trade', name: ' Asha ', city: ' ' };
  assert.equal(
    enquiryText('Hello', enquiry, labels),
    'Hello\nProduct: 1500 V connector\nQuantity: 100 pairs\nBuying for: Trade\nName: Asha',
  );
});

test('special characters survive the WhatsApp link', () => {
  const text = 'Name: A & B?\nशहर: पुणे #1';
  const url = new URL(whatsappUrl('919408681111', text));
  assert.equal(url.pathname, '/919408681111');
  assert.equal(url.searchParams.get('text'), text);
  assert.equal([...url.searchParams].length, 1);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_QUANTITY, cartSummary, rand, readCart, updateCart } from '../app/lib/cart.mjs';

const product = { id: 'fixture-01', title: 'Shoes', category: 'Clothing', image: '/shoes.png', unitCents: 2999 };
const add = (lines, item = product) => updateCart(lines, { type: 'add', product: item });

test('repeated adds combine into one line and calculate in cents', () => {
    const lines = add(add([]));
    assert.equal(lines.length, 1);
    assert.equal(lines[0].quantity, 2);
    assert.deepEqual(cartSummary(lines), { count: 2, subtotalCents: 5998 });
    assert.equal(rand(5998), 'R 59.98');
});

test('distinct products remain separate and reload values', () => {
    const lines = add(add([]), { ...product, id: 'fixture-02', title: 'Bag', unitCents: 12001 });
    assert.deepEqual(readCart(JSON.stringify(lines)), lines);
    assert.deepEqual(cartSummary(lines), { count: 2, subtotalCents: 15000 });
});

test('editing quantities and removing recalculate without negative amounts', () => {
    const original = add([]);
    const lines = updateCart(original, { type: 'quantity', id: product.id, quantity: 3 });
    assert.equal(original[0].quantity, 1);
    assert.deepEqual(cartSummary(lines), { count: 3, subtotalCents: 8997 });
    for (const quantity of [0, 1.5, -3, MAX_QUANTITY + 1]) {
        assert.equal(updateCart(lines, { type: 'quantity', id: product.id, quantity }), lines);
    }
    assert.deepEqual(updateCart(lines, { type: 'remove', id: product.id }), []);
});

test('ignores the old counter, malformed state and invalid product data', () => {
    for (const raw of [null, '2', '{notJSON', '[null]', JSON.stringify([{ ...product, image: '//external.test/img', quantity: 4 }])]) {
        assert.deepEqual(readCart(raw), []);
    }
    assert.deepEqual(add([], { ...product, unitCents: Infinity }), []);
});

test('caps quantity and ignores duplicate stored ids', () => {
    const full = [{ ...product, quantity: MAX_QUANTITY }];
    assert.equal(add(full), full);
    assert.deepEqual(readCart(JSON.stringify([...full, ...full])), full);
});

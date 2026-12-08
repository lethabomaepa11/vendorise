export const CART_KEY = 'vendorise.cart.v1';
export const MAX_QUANTITY = 99;

function normalizeProduct(product) {
    if (
        !product || typeof product.id !== 'string' || !product.id || product.id.length > 100 ||
        typeof product.title !== 'string' || !product.title.trim() || product.title.length > 180 ||
        typeof product.category !== 'string' || product.category.length > 100 ||
        typeof product.image !== 'string' || !product.image.startsWith('/') || product.image.startsWith('//') ||
        !Number.isSafeInteger(product.unitCents) || product.unitCents < 0 || product.unitCents > 100000000
    ) return null;

    const { id, title, category, image, unitCents } = product;
    return { id, title, category, image, unitCents };
}

export function readCart(raw) {
    try {
        const stored = JSON.parse(raw);
        if (!Array.isArray(stored)) return [];
        const lines = new Map();
        for (const entry of stored.slice(0, 100)) {
            const product = normalizeProduct(entry);
            if (product && !lines.has(product.id) && Number.isSafeInteger(entry.quantity) && entry.quantity >= 1 && entry.quantity <= MAX_QUANTITY) {
                lines.set(product.id, { ...product, quantity: entry.quantity });
            }
        }
        return [...lines.values()];
    } catch {
        return [];
    }
}

export function updateCart(lines, action) {
    switch (action.type) {
        case 'add': {
            const product = normalizeProduct(action.product);
            if (!product) return lines;
            const existing = lines.find(line => line.id === product.id);
            if (!existing) return lines.length >= 100 ? lines : [...lines, { ...product, quantity: 1 }];
            if (existing.quantity >= MAX_QUANTITY) return lines;
            return lines.map(line => line.id === product.id ? { ...product, quantity: line.quantity + 1 } : line);
        }
        case 'quantity': {
            if (!Number.isSafeInteger(action.quantity) || action.quantity < 1 || action.quantity > MAX_QUANTITY) return lines;
            return lines.map(line => line.id === action.id ? { ...line, quantity: action.quantity } : line);
        }
        case 'remove':
            return lines.filter(line => line.id !== action.id);
        default:
            return lines;
    }
}

export function cartSummary(lines) {
    return lines.reduce(
        (sum, line) => ({
            count: sum.count + line.quantity,
            subtotalCents: sum.subtotalCents + line.unitCents * line.quantity
        }),
        { count: 0, subtotalCents: 0 }
    );
}

export function rand(cents) {
    return 'R ' + (cents / 100).toFixed(2);
}

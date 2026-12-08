"use client"
import { useSyncExternalStore } from 'react';
import { CART_KEY, cartSummary, readCart, updateCart } from '../lib/cart.mjs';

const empty = [];
let current;
const listeners = new Set();
const serverSnapshot = () => null;

function getSnapshot() {
    if (current === undefined) {
        try { current = readCart(localStorage.getItem(CART_KEY)); }
        catch { current = empty; }
    }
    return current;
}

function notify() {
    listeners.forEach(listener => listener());
}

function refresh(event) {
    if (event.key !== CART_KEY && event.key !== null) return;
    current = readCart(event.newValue);
    notify();
}

function subscribe(listener) {
    if (listeners.size === 0) window.addEventListener('storage', refresh);
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
            window.removeEventListener('storage', refresh);
            current = undefined;
        }
    };
}

function change(action) {
    const previous = getSnapshot();
    const next = updateCart(previous, action);
    if (next === previous) return false;
    current = next;
    // If storage is blocked, retain the in-memory cart for this session.
    try { localStorage.setItem(CART_KEY, JSON.stringify(next)); } catch {}
    notify();
    return true;
}

export function useCart() {
    // Each consumer reads the same empty server snapshot during its own hydration.
    const snapshot = useSyncExternalStore(subscribe, getSnapshot, serverSnapshot);
    const lines = snapshot ?? empty;
    return { ready: snapshot !== null, lines, change, ...cartSummary(lines) };
}

export default function CartProvider({ children }) {
    return children;
}

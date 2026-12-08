"use client"
import Image from 'next/image';
import { Button, Divider } from '@mantine/core';
import { DeleteOutline } from '@mui/icons-material';
import { useCart } from '../hooks/CartContext';
import { MAX_QUANTITY, rand } from '../lib/cart.mjs';

export default function ItemsCart() {
    const { lines, count, subtotalCents, change } = useCart();

    return (
        <div className="flex justify-center">
            <div className="mb-5 flex w-full flex-col lg:w-4/5 lg:flex-row lg:rounded-lg lg:shadow-lg">
                <section aria-label="Cart items" className="w-full space-y-3 p-3 lg:w-[70%] lg:p-10">
                    <div className="flex justify-between gap-2">
                        <h1 className="text-xl font-bold">Shopping Cart</h1>
                        <p className="rounded-lg bg-teal-600 p-1 font-bold text-white" aria-live="polite">
                            {count} {count === 1 ? 'item' : 'items'}
                        </p>
                    </div>
                    <Divider />
                    {lines.map(line => (
                        <article key={line.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg p-2 hover:bg-gray-100">
                            <div className="flex items-center gap-3">
                                <Image className="rounded-lg" src={line.image} alt="" width={60} height={60} />
                                <div>
                                    <h2 className="font-semibold">{line.title}</h2>
                                    <p className="text-sm">{line.category}</p>
                                    <p className="text-sm">{rand(line.unitCents)} each</p>
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <Button size="xs" variant="default" aria-label={`Decrease quantity of ${line.title}`} disabled={line.quantity === 1}
                                        onClick={() => change({ type: 'quantity', id: line.id, quantity: line.quantity - 1 })}>−</Button>
                                    <span aria-label={`Quantity of ${line.title}`}>{line.quantity}</span>
                                    <Button size="xs" variant="default" aria-label={`Increase quantity of ${line.title}`} disabled={line.quantity === MAX_QUANTITY}
                                        onClick={() => change({ type: 'quantity', id: line.id, quantity: line.quantity + 1 })}>+</Button>
                                    <Button size="xs" color="red" variant="subtle" aria-label={`Remove ${line.title}`}
                                        onClick={() => change({ type: 'remove', id: line.id })}><DeleteOutline /></Button>
                                </div>
                                <p className="mt-2 text-right font-bold">{rand(line.unitCents * line.quantity)}</p>
                            </div>
                        </article>
                    ))}
                </section>
                <aside className="w-full space-y-3 bg-gray-100 p-3 lg:w-[30%] lg:p-10">
                    <h2 className="text-xl font-bold">Cart summary</h2>
                    <Divider />
                    <p className="flex flex-wrap justify-between gap-1"><span>Subtotal</span><strong aria-live="polite">{rand(subtotalCents)}</strong></p>
                    <p className="text-sm text-gray-600">Orders and payments are not available in this demo.</p>
                </aside>
            </div>
        </div>
    );
}

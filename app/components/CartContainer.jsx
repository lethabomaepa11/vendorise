"use client"
import Link from 'next/link';
import { Anchor } from '@mantine/core';
import { AddShoppingCartRounded } from '@mui/icons-material';
import LoadingUI from './LoadingUI';
import ProductList from './ProductList';
import ItemsCart from './ItemsCart';
import { useCart } from '../hooks/CartContext';

export default function CartContainer() {
    const { ready, count } = useCart();
    if (!ready) return <LoadingUI />;

    return (
        <div>
            {!count ? (
                <div className="mt-10 flex flex-col items-center justify-center">
                    <AddShoppingCartRounded className="animate-bounce" sx={{ fontSize: 80 }} />
                    <p className="font-bold">Your Cart is empty</p>
                    <p className="text-sm">Let&apos;s add some items</p>
                    <Anchor component={Link} fw={500} href="/">Start shopping</Anchor>
                </div>
            ) : <ItemsCart />}
            <ProductList />
        </div>
    );
}

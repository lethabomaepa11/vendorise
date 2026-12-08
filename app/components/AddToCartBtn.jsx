"use client"
import { useCart } from '@/app/hooks/CartContext';
import { notifications } from '@mantine/notifications';
import { AddShoppingCartOutlined, CheckOutlined } from '@mui/icons-material';
import { Button } from '@mantine/core';
import { MAX_QUANTITY } from '../lib/cart.mjs';

export default function AddToCartBtn({ product }) {
    const { change, lines, ready } = useCart();
    const line = lines.find(item => item.id === product.id);

    function add() {
        if (!change({ type: 'add', product })) return;
        notifications.show({
            title: 'Added to cart',
            message: `You added "${product.title}" to your cart`,
            icon: <CheckOutlined />
        });
    }

    return <Button disabled={!ready || line?.quantity >= MAX_QUANTITY} onClick={add} leftSection={<AddShoppingCartOutlined />}>Add to Cart</Button>;
}

import Link from "next/link";
import ProductList from "@/app/components/ProductList";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl space-y-7">
      <header className="space-y-2">
        <p className="text-sm text-teal-700 font-semibold">Vendorise storefront preview</p>
        <h1 className="text-3xl font-bold">Browse the sample catalog</h1>
        <p className="text-gray-600">Try adding a product to your cart. Your cart stays in this browser; no orders or payments are placed.</p>
        <Link className="text-teal-700 underline" href="/cart">View your cart</Link>
      </header>
      <ProductList />
    </main>
  );
}

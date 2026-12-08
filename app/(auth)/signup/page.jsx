import Link from "next/link";

export default function DemoAccountNotice() {
  return <section className="mx-auto max-w-lg p-6 space-y-3"><h1 className="text-xl font-bold">Create account</h1><p>This is a demo storefront. Accounts are not available here; no personal details are collected.</p><Link className="underline" href="/">Browse sample products</Link></section>;
}

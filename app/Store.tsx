"use client";
import { Details } from "@/components/Sections";
import { useState } from "react";
import { products } from "@/lib/data";
import { Product } from "@/components/Art";

export default function Store() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const total = products.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  return (
    <>
      <div className="basket" aria-live="polite">
        <span>{count ? `${count} in basket, €${total}. ${total > 75 ? "Delivery in Germany is free." : `€${75 - total} more for free delivery.`}` : "Your basket is empty."}</span>
        {!!count && <button onClick={() => setCart({})}>Empty basket</button>}
      </div>
      <div className="grid">{products.map(p => (
        <article key={p.id}>
          <Product id={p.id} name={p.name} />
          <h2>{p.name}</h2><p>{p.text}</p>
          <Details name={p.name} />
          <div><strong>€{p.price}</strong>
            <button disabled={!p.stock || (cart[p.id] ?? 0) >= p.stock} onClick={() => setCart({ ...cart, [p.id]: (cart[p.id] ?? 0) + 1 })}>{p.stock ? "Add to basket" : "Out of stock"}</button></div>
        </article>
      ))}</div>
      <p className="note">Demo basket: there is no checkout or payment.</p>
    </>
  );
}

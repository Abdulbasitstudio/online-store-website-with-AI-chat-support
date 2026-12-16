import Shell from "@/components/Shell";
import { About, Faq } from "@/components/Sections";
import { Rider } from "@/components/Art";
import Store from "./Store";

export default function Shop() {
  return (
    <Shell site="shop" home>
      <header className="hero split"><div><h1>Gear for riding to work in any weather.</h1>
        <p>Free delivery in Germany above €75. 30-day returns.</p></div><Rider /></header>
      <About site="shop" />
      <section id="products"><h2 className="title">Products</h2><Store /></section>
      <div className="perks" id="service">
        <div><h2>Fast delivery</h2><p>Order before 13:00 on a working day and it leaves the same day.</p></div>
        <div><h2>30-day returns</h2><p>Free within Germany for unused items.</p></div>
        <div><h2>2-year warranty</h2><p>On every product we sell.</p></div>
      </div>
      <Faq site="shop" />
    </Shell>
  );
}

import { useRouter } from "next/router";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PRODUCTS from "@/data/products.json";
import { useState } from "react";

const SIZES = ["XS","S","M","L","XL","XXL","3XL"];

export default function ProductPage(){
  const router = useRouter();
  const { id } = router.query;
  const product = PRODUCTS.find(p => String(p.id) === String(id));
  const [size, setSize] = useState("M");

  if(!product) return (
    <>
      <Navbar />
      <div className="container" style={{padding:'40px 0'}}>
        <p>Product not found. <Link href="/">Go back</Link></p>
      </div>
      <Footer />
    </>
  );

  return (
    <>
      <Navbar />
      <main className="container section">
        <div className="pdp">
          <div className="images">
            {product.images.map((src, i)=>(
              <img key={i} src={src} alt={`${product.title} ${i+1}`} />
            ))}
          </div>
          <div>
            <h1>{product.title}</h1>
            <p className="price">₹{product.price}</p>
            <p>{product.description}</p>

            <div className="buy">
              <label htmlFor="size">Size</label>
              <div style={{display:'flex', gap:8, flexWrap:'wrap', margin:'6px 0 10px'}}>
                {SIZES.map(s => (
                  <button key={s} className="size-pill" aria-pressed={size===s} onClick={()=>setSize(s)}>{s}</button>
                ))}
              </div>
              <button className="btn" onClick={()=>alert(`Added ${product.title} (${size}) to bag`)}>Add to bag</button>

              <div className="meta">
                <div><strong>Material:</strong> 92% Polyamide, 8% Elastane</div>
                <div><strong>Return policy:</strong> 30-day returns. Free exchanges.</div>
                <div><strong>Care:</strong> Machine wash cold, do not bleach.</div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

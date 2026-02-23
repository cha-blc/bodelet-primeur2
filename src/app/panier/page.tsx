"use client";

import { getCart } from "@/lib/cart";

export default function PanierPage() {

  const cart = getCart();

  return (
    <main style={{ padding: "40px" }}>

      <h1>Votre panier</h1>

      {cart.length === 0 && <p>Panier vide</p>}

      {cart.map((item, index) => (
        <div key={index}>
          {item.name} - {item.price}
        </div>
      ))}

      <hr />

      <h2>Click & Collect</h2>

      <p>
        Retrait :  
        12 Rue du Marché  
        75000 Paris
      </p>

      <button>Valider la demande</button>

    </main>
  );
}
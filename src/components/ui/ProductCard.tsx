"use client";
import { addToCart } from "@/lib/cart";

type Props = {
  name: string;
  price: string;
  image: string;
};

export default function ProductCard({ name, price, image }: Props) {
  return (
    <div className="productCard">

      <img src={image} alt={name} />

      <div className="productInfos">
        <h3>{name}</h3>
        <p>{price}</p>

        <button
          onClick={() =>
            addToCart({ name, price })
          }
        >
          Ajouter
        </button>
      </div>

    </div>
  );
}
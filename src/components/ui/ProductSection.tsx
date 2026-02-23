import ProductCard from "./ProductCard";
import { products } from "@/data/products";

export default function ProductSection() {
  return (
    <section className="productsSection">

      <h2>Produits du moment</h2>

      <div className="productsGrid">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}

      </div>

    </section>
  );
}
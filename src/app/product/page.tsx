import { ProductCard } from "@/components/ProductCard";

const products = [
  { id: 1, name: "Modern Chair", price: 120, image: "/images/chair.jpg" },
  { id: 2, name: "Table Lamp", price: 40, image: "/images/lamp.jpg" },
  { id: 3, name: "Wooden Shelf", price: 200, image: "/images/shelf.jpg" },
];

export default function ProductsPage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">All Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

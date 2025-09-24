import Link from "next/link";

type Product = { id: number; name: string; price: number; image: string };

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="rounded mb-4" />
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="text-gray-600">${product.price}</p>
      <Link href={`/products/${product.id}`}>
        <button className="bg-blue-600 text-white px-3 py-1 rounded mt-3">
          View Details
        </button>
      </Link>
    </div>
  );
}

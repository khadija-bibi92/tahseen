import { notFound } from "next/navigation";

const products = [
  { id: 1, name: "Modern Chair", price: 120, image: "/images/chair.jpg", desc: "Comfortable chair for your living room." },
  { id: 2, name: "Table Lamp", price: 40, image: "/images/lamp.jpg", desc: "Stylish lamp to brighten your space." },
  { id: 3, name: "Wooden Shelf", price: 200, image: "/images/shelf.jpg", desc: "Durable shelf for books and décor." },
];

export default function ProductDetail({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === Number(params.id));
  if (!product) return notFound();

  return (
    <div className="max-w-2xl mx-auto">
      <img src={product.image} alt={product.name} className="rounded-lg shadow mb-6" />
      <h2 className="text-3xl font-bold">{product.name}</h2>
      <p className="text-gray-600 my-4">{product.desc}</p>
      <p className="text-xl font-semibold mb-4">${product.price}</p>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Buy Now</button>
    </div>
  );
}

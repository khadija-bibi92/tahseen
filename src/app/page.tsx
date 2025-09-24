import Link from "next/link";
import { Button } from "@/components/Button";

export default function HomePage() {
  return (
    <section className="text-center py-12">
      <h1 className="text-4xl font-bold mb-6">Welcome to Our Store</h1>
      <p className="text-lg mb-8">Find the best products for your lifestyle</p>
      <Link href="/products">
        <Button>Shop Now</Button>
      </Link>
    </section>
  );
}

"use client";

import { useState } from "react";

type CartItem = { id: number; name: string; price: number; qty: number };

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([
    { id: 1, name: "Modern Chair", price: 120, qty: 1 },
  ]);

  const updateQty = (id: number, qty: number) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Your Cart</h2>
      {cart.map((item) => (
        <div key={item.id} className="flex justify-between mb-4">
          <span>{item.name}</span>
          <input
            type="number"
            min={1}
            value={item.qty}
            onChange={(e) => updateQty(item.id, Number(e.target.value))}
            className="w-16 border p-1"
          />
          <span>${item.price * item.qty}</span>
        </div>
      ))}
      <p className="text-xl font-bold mt-6">Total: ${total}</p>
      <button className="bg-green-600 text-white px-4 py-2 rounded mt-4">Checkout</button>
    </div>
  );
}

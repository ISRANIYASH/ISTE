import { useState } from "react";

export default function InventoryList() {
  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "Milk", stock: 12 },
    { id: 2, name: "Bread", stock: 4 },
    { id: 3, name: "Eggs", stock: 30 },
    { id: 4, name: "Rice", stock: 2 },
    { id: 5, name: "Sugar", stock: 18 },
  ];

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h3 className="font-semibold mb-4">Inventory Status</h3>

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-4 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
      />

      <div className="space-y-3">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="flex justify-between items-center border-b pb-2"
          >
            <span>{product.name}</span>

            <span
              className={`px-3 py-1 text-sm rounded-full font-medium ${
                product.stock <= 5
                  ? "bg-red-100 text-red-600"
                  : "bg-green-100 text-green-600"
              }`}
            >
              {product.stock <= 5
                ? `Low Stock (${product.stock})`
                : `In Stock (${product.stock})`}
            </span>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <p className="text-gray-400 text-sm">No products found</p>
        )}
      </div>
    </div>
  );
}

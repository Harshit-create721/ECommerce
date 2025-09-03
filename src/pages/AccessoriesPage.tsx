import { useState } from "react";

const accessories = [
  { id: 1, name: "Leather Handbag", price: 120, image: "/assets/accessories/bag1.jpg" },
  { id: 2, name: "Sunglasses", price: 80, image: "/assets/accessories/sunglasses.jpg" },
  { id: 3, name: "Silk Scarf", price: 60, image: "/assets/accessories/scarf.jpg" },
  { id: 4, name: "Wrist Watch", price: 200, image: "/assets/accessories/watch.jpg" },
  { id: 5, name: "Designer Belt", price: 90, image: "/assets/accessories/belt.jpg" },
  { id: 6, name: "Earrings", price: 50, image: "/assets/accessories/earrings.jpg" },
];

export default function AccessoriesPage() {
  const [sortOption, setSortOption] = useState("default");

  const sortedAccessories = [...accessories].sort((a, b) => {
    if (sortOption === "low-to-high") return a.price - b.price;
    if (sortOption === "high-to-low") return b.price - a.price;
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Accessories</h1>
      <div className="flex justify-end mb-6">
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2"
        >
          <option value="default">Sort by</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {sortedAccessories.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition">
            <img src={item.image} alt={item.name} className="w-full h-64 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-gray-600">₹{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

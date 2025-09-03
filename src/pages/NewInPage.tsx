import React, { useState } from "react";

const products = [
  { id: 1, name: "Embroidered Kurta", price: 2500, image: "/assets/new1.jpg" },
  { id: 2, name: "Silk Saree", price: 4200, image: "/assets/new2.jpg" },
  { id: 3, name: "Beaded Necklace", price: 1800, image: "/assets/new3.jpg" },
  { id: 4, name: "Festive Earrings", price: 1200, image: "/assets/new4.jpg" },
  { id: 5, name: "Designer Clutch", price: 2200, image: "/assets/new5.jpg" },
  { id: 6, name: "Lehenga Choli", price: 5500, image: "/assets/new6.jpg" }
];

export default function NewInPage() {
  const [sortOrder, setSortOrder] = useState("asc");

  const sortedProducts = [...products].sort((a, b) =>
    sortOrder === "asc" ? a.price - b.price : b.price - a.price
  );

  return (
    <section className="py-20 px-6 md:px-16">
      <div className="container mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-[#8B7355]">
            New In
          </h2>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg text-[#8B7355] focus:outline-none"
          >
            <option value="asc">Sort: Low to High</option>
            <option value="desc">Sort: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {sortedProducts.map((product) => (
            <div
              key={product.id}
              className="group border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-500"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-serif text-[#8B7355] mb-2">
                  {product.name}
                </h3>
                <p className="text-[#A0937C] mb-4">₹{product.price}</p>
                <button className="w-full bg-[#8B7355] text-white py-2 rounded-lg hover:bg-[#6F5C3E] transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

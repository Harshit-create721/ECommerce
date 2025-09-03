import React, { useState } from "react";
import ringImg from "../assets/ring.jpg";
import necklaceImg from "../assets/necklace.jpg";
import earringsImg from "../assets/earrings.jpg";
import braceletImg from "../assets/bracelet.jpg";

const products = [
  { id: 1, name: "Diamond Ring", price: 25000, image: ringImg, category: "diamond" },
  { id: 2, name: "Gold Necklace", price: 45000, image: necklaceImg, category: "gold" },
  { id: 3, name: "Pearl Earrings", price: 15000, image: earringsImg, category: "pearl" },
  { id: 4, name: "Gold Bracelet", price: 30000, image: braceletImg, category: "gold" },
];

const JewelryPage: React.FC = () => {
  const [filters, setFilters] = useState<{ [key: string]: boolean }>({});
  const [maxPrice, setMaxPrice] = useState(50000);
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});

  const toggleFilter = (category: string) => {
    setFilters((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  const filteredProducts = products.filter((p) => {
    const categoryMatch =
      Object.values(filters).every((v) => v === false) || filters[p.category];
    const priceMatch = p.price <= maxPrice;
    return categoryMatch && priceMatch;
  });

  const handleAddToCart = (product: any) => {
    const qty = quantities[product.id] || 1;

    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");

    const itemIndex = existingCart.findIndex((item: any) => item.id === product.id);

    if (itemIndex > -1) {
 
      existingCart[itemIndex].quantity += qty;
    } else {

      existingCart.push({ ...product, quantity: qty });
    }


    localStorage.setItem("cart", JSON.stringify(existingCart));

    alert(`${qty} × ${product.name} added to cart!`);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left Sidebar */}
      <aside className="w-1/4 p-6 bg-white shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Filters</h2>

        <div className="mb-6">
          <label className="block mb-2 font-medium">Max Price: ₹{maxPrice}</label>
          <input
            type="range"
            min="5000"
            max="100000"
            step="5000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <h3 className="font-medium mb-2">Categories</h3>
          <div className="space-y-2">
            {["diamond", "gold", "pearl"].map((cat) => (
              <label key={cat} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters[cat] || false}
                  onChange={() => toggleFilter(cat)}
                  className="mr-2"
                />
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </label>
            ))}
          </div>
        </div>
      </aside>

      {/* Right Products Grid */}
      <main className="w-3/4 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white shadow-lg rounded-lg overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-600">₹{product.price.toLocaleString()}</p>

              {/* ✅ Quantity Selector */}
              <input
                type="number"
                min="1"
                value={quantities[product.id] || 1}
                onChange={(e) =>
                  setQuantities((prev) => ({
                    ...prev,
                    [product.id]: Math.max(1, Number(e.target.value)),
                  }))
                }
                className="mt-2 w-16 border rounded px-2 py-1 text-center"
              />

              <button
                onClick={() => handleAddToCart(product)}
                className="mt-3 block w-full bg-[#E8B4A0] text-white px-4 py-2 rounded hover:bg-[#D4A086]"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <p className="col-span-full text-center text-gray-500">
            No products match your filters.
          </p>
        )}
      </main>
    </div>
  );
};

export default JewelryPage;

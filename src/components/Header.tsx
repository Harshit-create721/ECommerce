import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Header() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const [cart, setCart] = useState<{ id: number; name: string; price: number; qty: number }[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCart(JSON.parse(storedCart));
  }, []);

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <header className="flex justify-between items-center p-4 bg-gray-100 shadow relative">
      <div className="flex items-center space-x-6">
        <Link to="/">
          <h1 className="text-xl font-bold cursor-pointer">ShopLune</h1>
        </Link>
        <nav className="hidden md:flex space-x-4">
          <Link to="/tune-in" className="hover:text-gray-600">Tune In</Link>
          <Link to="/jewelry" className="hover:text-gray-600">Jewelry</Link>
          <Link to="/ethnic-wear" className="hover:text-gray-600">Ethnic Wear</Link>
          <Link to="/collections" className="hover:text-gray-600">Collections</Link>
        </nav>
      </div>

      <div className="flex items-center space-x-4 relative">
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button
            className="p-2 rounded-full hover:bg-gray-200 relative"
            onClick={() => navigate("/cart")}
          >
            🛒
            {cart.length > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>

          {isHovered && (
            <div className="absolute right-0 top-12 w-80 bg-white shadow-lg rounded-lg border p-4 z-50">
              {cart.length === 0 ? (
                <p className="text-center text-gray-500">Your cart is empty</p>
              ) : (
                <>
                  <div className="max-h-60 overflow-y-auto divide-y">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between items-center py-2">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-500">₹{item.price} × {item.qty}</p>
                        </div>
                        <p className="font-semibold">₹{item.price * item.qty}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 border-t pt-2 flex justify-between font-bold">
                    <span>Total:</span>
                    <span>₹{totalPrice}</span>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <Link to={isLoggedIn ? "/profile" : "/login"}>
          <button className="p-2 rounded-full hover:bg-gray-200">👤</button>
        </Link>
      </div>
    </header>
  );
}

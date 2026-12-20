import { useState } from "react";
import Product from "./Product";

const Cart = () => {
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      image: "laptop.png",
    },
    {
      id: 2,
      name: "Smartphone",
      price: 20000,
      image: "smartphone.png",
    },
    {
      id: 3,
      name: "Headphones",
      price: 2000,
      image: "headphone.png",
    },
    {
      id: 4,
      name: "Keyboard",
      price: 1500,
      image: "keyboard.png",
    },
    {
      id: 5,
      name: "Mouse",
      price: 800,
      image: "mouse.png",
    },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="min-h-screen bg-white p-6 md:p-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Mini Shopping Store
          </h1>

          <p className="text-gray-500 mt-1">Find your favourite products</p>
        </div>
      </div>

      {/* Products */}
      <h2 className="text-2xl font-bold text-gray-800 mb-5">Our Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {products.map((product) => (
          <Product
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            addToCart={addToCart}
          />
        ))}
      </div>

      {/* Cart Summary */}
      <div className="mt-10 border border-gray-200 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-gray-800">Cart Summary</h2>

        <p className="text-gray-600 mt-3">Total Items: {cart.length}</p>

        <h3 className="text-2xl font-bold text-teal-700 mt-2">
          Total: ₹{totalPrice}
        </h3>

        <button
          disabled={cart.length === 0}
          className="bg-teal-700 hover:bg-teal-800 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg mt-5 font-semibold"
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;

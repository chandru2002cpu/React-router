import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { removeFromCart, increaseQuantity, decreaseQuantity } = useCart();
  const itemTotal = item.price * item.quantity;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4 hover:shadow-lg transition-shadow duration-200">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Product Image */}
        <div className="w-full md:w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center p-2">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            {item.title}
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            Category: {item.category}
          </p>
          <p className="text-xl font-bold text-sky-600 mb-3">
            ${item.price.toFixed(2)} each
          </p>

          {/* Quantity Controls */}
          <div className="flex items-center gap-4 mb-3">
            <span className="text-sm font-semibold text-gray-700">Quantity:</span>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => decreaseQuantity(item.id)}
                disabled={item.quantity <= 1}
                className="px-3 py-1 text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                -
              </button>
              <span className="px-4 py-1 font-semibold border-x border-gray-300">
                {item.quantity}
              </span>
              <button
                onClick={() => increaseQuantity(item.id)}
                className="px-3 py-1 text-gray-700 hover:bg-gray-100 transition"
              >
                +
              </button>
            </div>
          </div>

          {/* Item Total and Remove Button */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <p className="text-sm text-gray-600">Total for this item:</p>
              <p className="text-2xl font-bold text-gray-900">
                ${itemTotal.toFixed(2)}
              </p>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-200 flex items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              Remove from Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;

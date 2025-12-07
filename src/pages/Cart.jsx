import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { cartItems, getCartTotal } = useCart();
  
  // Calculate totals
  const subtotal = getCartTotal();
  const discount = subtotal * 0.10; // 10% discount
  const finalPrice = subtotal - discount;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <svg
            className="mx-auto h-24 w-24 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">Your cart is empty</h2>
          <p className="mt-2 text-gray-600">Start shopping to add items to your cart!</p>
          <Link
            to="/"
            className="mt-8 inline-block bg-sky-600 hover:bg-sky-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
        <p className="text-gray-600">
          You have {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
            
            {/* Subtotal */}
            <div className="flex justify-between mb-3">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-900 font-semibold">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            {/* Discount */}
            <div className="flex justify-between mb-3">
              <span className="text-green-600 flex items-center">
                <svg
                  className="h-5 w-5 mr-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Discount (10%)
              </span>
              <span className="text-green-600 font-semibold">
                -${discount.toFixed(2)}
              </span>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-300 my-4"></div>

            {/* Total */}
            <div className="flex justify-between mb-6">
              <span className="text-xl font-bold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-sky-600">
                ${finalPrice.toFixed(2)}
              </span>
            </div>

            {/* Checkout Button */}
            <button className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 mb-3">
              Proceed to Checkout
            </button>

            {/* Continue Shopping Link */}
            <Link
              to="/"
              className="block text-center text-sky-600 hover:text-sky-700 font-semibold transition-colors duration-200"
            >
              Continue Shopping
            </Link>

            {/* Savings Info */}
            <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-green-800 font-semibold">
                🎉 You're saving ${discount.toFixed(2)} with this order!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

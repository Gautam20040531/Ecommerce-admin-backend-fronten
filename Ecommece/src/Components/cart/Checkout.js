import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  addItemLocally,
  removeItemLocally,
  clearCart,
} from "../store/cartSlice";
import { Plus, Minus, Trash2, ShoppingCart, ArrowLeft } from "lucide-react";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { cartItems, cartTotal } = useSelector((state) => state.cart);

  // Calculate totals
  const subtotal = cartTotal;
  const deliveryFee = 0; // Free delivery
  const total = subtotal + deliveryFee;

  // Handle quantity increase
  const handleIncreaseQuantity = (item) => {
    dispatch(addItemLocally(item));
  };

  // Handle quantity decrease
  const handleDecreaseQuantity = (item) => {
    dispatch(removeItemLocally(item._id));
  };

  // Handle item removal
  const handleRemoveItem = (item) => {
    const qty = item.quantity || 1;
    for (let i = 0; i < qty; i++) {
      dispatch(removeItemLocally(item._id));
    }
  };

  // Handle place order
  const handlePlaceOrder = () => {
    alert("🎉 Order placed successfully! Thank you for shopping with Organica.");
    dispatch(clearCart());
    navigate("/");
  };

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6 flex flex-col items-center justify-center text-center min-h-[50vh]">
        <ShoppingCart className="w-24 h-24 text-gray-300 mb-4" />
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Your cart is empty
        </h2>
        <p className="text-gray-600 mb-6">
          Add some products to continue checkout.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-lime-600 text-white px-6 py-3 rounded-lg hover:bg-lime-700 transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-600 hover:text-lime-600 transition-colors mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </button>

      {/* Title */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Checkout</h1>

      {/* Delivery Info */}
      <div className="bg-lime-50 border border-lime-200 p-4 rounded-xl mb-6 shadow-sm">
        <h2 className="font-semibold text-lg text-lime-700">
          🚚 Free Delivery
        </h2>
        <p className="text-gray-600 text-sm mt-1">
          Enjoy free delivery on all orders!
        </p>
      </div>

      {/* Cart Items */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Your Items ({cartItems.length})
        </h2>
        <ul className="divide-y">
          {cartItems.map((item) => (
            <li
              key={item._id}
              className="flex justify-between items-center py-4"
            >
              <div className="flex items-center space-x-4 flex-1">
                <img
                  src={
                    item.images?.[0] ||
                    item.image ||
                    "https://via.placeholder.com/80"
                  }
                  alt={item.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-gray-600 text-sm">₹{item.price} each</p>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => handleDecreaseQuantity(item)}
                    className="p-2 hover:bg-gray-100"
                  >
                    {item.quantity <= 1 ? (
                      <Trash2 className="w-3 h-3 text-red-500" />
                    ) : (
                      <Minus className="w-3 h-3 text-gray-600" />
                    )}
                  </button>

                  <div className="px-4 py-2 text-sm font-medium min-w-[50px] text-center">
                    {item.quantity}
                  </div>

                  <button
                    onClick={() => handleIncreaseQuantity(item)}
                    className="p-2 hover:bg-gray-100"
                  >
                    <Plus className="w-3 h-3 text-lime-600" />
                  </button>
                </div>

                <div className="text-right min-w-[80px]">
                  <p className="font-semibold text-gray-800">
                    ₹{((item.price || 0) * (item.quantity || 0)).toFixed(2)}
                  </p>
                  <button
                    onClick={() => handleRemoveItem(item)}
                    className="text-xs text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Order Summary */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          Order Summary
        </h2>
        <div className="space-y-2">
          <div className="flex justify-between text-gray-700">
            <span>Subtotal ({cartItems.length} items)</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lime-600">
            <span>Delivery Fee</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between text-gray-600 text-sm">
            <span>Tax & Service Charges</span>
            <span>Included</span>
          </div>
          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between font-bold text-lg text-gray-900">
              <span>Total Amount</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => navigate("/")}
          className="sm:w-1/3 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-300 transition-colors"
        >
          Continue Shopping
        </button>
        <button
          onClick={handlePlaceOrder}
          disabled={cartItems.length === 0}
          className="sm:w-2/3 bg-lime-600 text-white py-3 rounded-xl font-medium hover:bg-lime-700 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Place Order (₹{total.toFixed(2)})
        </button>
      </div>
    </div>
  );
}

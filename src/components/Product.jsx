import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/Slices/CartSlice";
import toast from "react-hot-toast";

const Product = ({ product }) => {
  const cart = useSelector((state) => state.cart);

  const dispatch = useDispatch();

  function removeFromCart() {
    dispatch(remove(product.id));
    toast.success("Item removed from cart");
  }

  function addToCart() {
    dispatch(add(product));
    toast.success("Item added to cart");
  }

  return (
    <div className="flex flex-col h-full bg-white shadow-md rounded-xl p-6 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
      {/* Product Image */}
      <div className="h-48 overflow-hidden rounded-md mb-4 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Product Title */}
      <div className="flex-grow my-2">
        <p className="text-xl font-bold text-gray-800 line-clamp-2">
          {product.title}
        </p>
      </div>

      {/* Product Description */}
      <div className="flex-grow mt-2 mb-4">
        <p className="text-sm text-gray-500 line-clamp-3">
          {product.description}
        </p>
      </div>

      {/* Price and Button Container */}
      <div className="mt-auto flex flex-col items-center justify-center pt-4 border-t border-gray-200">
        <p className="text-2xl font-bold text-gray-900 mb-4">
          ${product.price}
        </p>
        <button
          className="w-full bg-indigo-600 text-white font-medium py-3 px-6 rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200"
          onClick={
            cart?.some((p) => p.id === product.id) ? removeFromCart : addToCart
          }
        >
          {cart?.some((p) => p.id === product.id)
            ? "Remove Item"
            : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default Product;

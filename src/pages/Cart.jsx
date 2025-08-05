import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useEffect, useState } from "react";

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    setTotalAmount(cart.reduce((acc, curr) => acc + curr.price, 0));
  }, [cart]);

  return (
    <div className="min-h-screen flex items-start justify-center py-10 px-4 sm:px-6 lg:px-8 bg-gray-100">
      {cart.length > 0 ? (
        <div className="flex flex-col lg:flex-row w-full max-w-7xl gap-10">
          {/* Cart Items List */}
          <div className="flex-1 space-y-6">
            {cart.map((item, index) => (
              <CartItem key={item.id} item={item} itemIndex={index} />
            ))}
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3 p-6 bg-white rounded-lg shadow-md flex flex-col justify-between h-fit lg:sticky top-20">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 border-b pb-4 mb-4">
                Order Summary
              </h2>
              <div className="text-lg text-gray-600 mb-2">
                <p>
                  Total Items:{" "}
                  <span className="font-semibold text-gray-900">
                    {cart.length}
                  </span>
                </p>
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 mt-6">
                Total Amount:{" "}
                <span className="text-indigo-600">
                  ${totalAmount.toFixed(2)}
                </span>
              </p>
              <button className="mt-6 w-full py-3 px-6 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition-colors duration-200">
                Checkout Now
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-lg shadow-md max-w-sm">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Your Cart Is Empty
          </h2>
          <p className="text-gray-500 mb-6">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link to="/">
            <button className="bg-indigo-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-indigo-700 transition-colors duration-200">
              Shop Now
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;

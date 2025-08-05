import { NavLink } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { FaAmazon } from "react-icons/fa";
import { useSelector } from "react-redux";

const Navbar = () => {
  const cart = useSelector((state) => state.cart);
  console.log("Inside navbar");
  console.log(cart.length);
  return (
    <div className="">
      <nav className="flex  justify-between items-center h-[20] max-w-6xl mx-auto">
        <NavLink to="/">
          <div className="ml-5">
            <FaAmazon className="text-[100px]" color="white" />
          </div>
        </NavLink>
        <div className="flex gap-x-4 items-center justify-center font-medium text-slate-100 mr-5">
          <NavLink to="/">
            <p className="cursor-pointer">Home</p>
          </NavLink>

          <NavLink
            to="/cart"
            className="relative transition-transform duration-300 hover:scale-110 cursor-pointer"
          >
            {/* Shopping Cart Icon */}
            <div className="text-2xl text-gray-700 hover:text-indigo-600 transition-colors duration-200">
              <FaShoppingCart />
            </div>

            {/* Conditional Cart Count Badge */}
            {cart.length > 0 && (
              <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 min-w-[20px] h-5 bg-red-500 text-white text-xs font-semibold rounded-full flex items-center justify-center p-1 animate-pulse">
                {cart.length}
              </div>
            )}
          </NavLink>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;

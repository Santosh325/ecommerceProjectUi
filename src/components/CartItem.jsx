import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { remove } from "../redux/Slices/CartSlice";
import toast from "react-hot-toast";
import { useState } from "react";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  // Function to show the confirmation dialog
  function handleRemoveClick() {
    setShowConfirmDialog(true);
  }

  // Function to remove the item after confirmation
  function confirmRemove() {
    dispatch(remove(item.id));
    toast.success("Item removed successfully");
    setShowConfirmDialog(false); // Close the dialog
  }

  // Function to cancel the removal and close the dialog
  function cancelRemove() {
    setShowConfirmDialog(false);
  }

  return (
    <div className="relative">
      <div className="flex items-center p-5 justify-between border-b-2 border-gray-200 last:border-b-0 gap-x-8">
        {/* Product Image */}
        <div className="w-1/4 min-w-[120px] max-w-[150px] aspect-square flex items-center justify-center">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800 line-clamp-1 mb-2">
              {item.title}
            </h1>
            <p className="text-sm text-gray-500 line-clamp-2">
              {item.description}
            </p>
          </div>

          {/* Price and Remove Button */}
          <div className="flex items-center justify-between mt-4">
            <p className="text-xl font-bold text-indigo-600 transition-transform duration-200 hover:scale-105 cursor-pointer">
              ${item.price}
            </p>
            <button
              onClick={handleRemoveClick}
              className="p-3 bg-red-100 rounded-full text-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75 hover:bg-red-200 transition-all duration-200 transform hover:scale-110 active:scale-95 cursor-pointer"
              aria-label={`Remove ${item.title} from cart`}
            >
              <RiDeleteBin6Line size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-xs mx-auto shadow-2xl transform transition-transform duration-300 scale-100 animate-slide-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              Confirm Removal
            </h2>
            <p className="text-gray-600 mb-6 text-center">
              Are you sure you want to remove this item from your cart?
            </p>
            <div className="flex justify-between gap-4">
              <button
                onClick={cancelRemove}
                className="flex-1 py-3 px-4 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={confirmRemove}
                className="flex-1 py-3 px-4 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors duration-200"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartItem;

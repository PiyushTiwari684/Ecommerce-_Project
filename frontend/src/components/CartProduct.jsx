// import React, { useState } from "react";

// const CartCard = () => {
//   const [quantity, setQuantity] = useState(5);
//   const pricePerItem = 250;

//   const increment = () => setQuantity((prev) => prev + 1);
//   const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

//   const totalPrice = pricePerItem * quantity;

//   return (
//     <div className="max-w-xl mx-auto bg-white rounded-lg shadow p-4 space-y-4">
//       <div className="flex items-center justify-between">
//         {/* Product Info */}
//         <div className="flex items-center gap-4">
//           <img
//             src="https://i.ibb.co/YdV9nJh/kidshirt.png"
//             alt="Kids Tshirt"
//             className="w-16 h-16 object-cover rounded"
//           />
//           <div>
//             <h3 className="font-semibold text-lg">Kids Tshirt</h3>
//             <div className="flex items-center gap-2 mt-2">
//               <button
//                 onClick={decrement}
//                 className="w-7 h-7 flex items-center justify-center bg-gray-200 rounded-full text-lg"
//               >
//                 −
//               </button>
//               <span className="w-6 text-center">{quantity}</span>
//               <button
//                 onClick={increment}
//                 className="w-7 h-7 flex items-center justify-center bg-gray-200 rounded-full text-lg"
//               >
//                 +
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Price and Delete */}
//         <div className="flex flex-col items-end justify-between h-full">
//           <span className="text-lg font-semibold">${totalPrice}</span>
//           <button className="text-gray-500 hover:text-red-600 mt-2">🗑️</button>
//         </div>
//       </div>

//       <hr />

//       {/* Total and Checkout */}
//       <div className="flex justify-between items-center">
//         <span className="font-medium text-lg">Total</span>
//         <span className="font-semibold text-lg">${totalPrice}</span>
//       </div>

//       <button className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition">
//         Checkout
//       </button>
//     </div>
//   );
// };

// export default CartCard;


import { IoTrashBinOutline } from "react-icons/io5";

const CartProduct = ({ product, onDecrease, onIncrease, onRemove }) => {
  return (
    <div className="p-3 flex gap-3 rounded-xl shadow-md border border-gray-200 bg-white items-center">
      <img
        src={
          "https://www.dropicts.com/wp-content/uploads/Dropicts-Feautred-Images-Beauty-Product-02.jpg"
        }
        alt={product.title}
        className="border h-24 w-24 object-center object-cover rounded-lg"
      />
      <div className="flex flex-col w-full text-black gap-2">
        <div className="flex justify-between items-center">
          <h1 className="capitalize font-semibold text-lg md:text-xl line-clamp-1">
            {product.title}
          </h1>
          <button
            className="text-red-500 hover:text-red-700 text-xl px-2 py-1 rounded transition-colors"
            title="Remove from cart"
          >
            <IoTrashBinOutline onClick={() => onRemove(product)} />
          </button>
        </div>
        <div className="flex items-center gap-2 text-gray-600 text-sm">
          <span className="capitalize">{product.category}</span>
          <span className="capitalize">| {product.brand}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-gray-400 line-through font-semibold">
            Rs.{product.price}
          </span>
          <span className="text-violet-600 font-bold text-lg">
            Rs.{product.salePrice}
          </span>
        </div>
        <div className="flex items-center gap-4 mt-2">
          <button
            className="h-8 w-8 flex items-center justify-center font-bold text-lg rounded-full bg-gray-200 hover:bg-gray-300 transition-all"
            disabled={product.quantity <= 1}
            title="Decrease quantity"
            onClick={() => onDecrease(product)}
          >
            -
          </button>
          <span className="text-lg font-semibold w-8 text-center select-none">
            {product.quantity}
          </span>
          <button
            className="h-8 w-8 flex items-center justify-center font-bold text-lg rounded-full bg-gray-200 hover:bg-gray-300 transition-all"
            title="Increase quantity"
            onClick={() => onIncrease(product)}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartProduct;
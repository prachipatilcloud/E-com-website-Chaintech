const CartItem = ({ image, title, price, quantity, onIncrease, onDecrease, onRemove }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4 hover:shadow-md transition-shadow duration-200">
      {/* Product image */}
      <img
        src={image}
        alt={title}
        className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
      />

      {/* Product info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-inter font-semibold text-sm text-navy truncate">
          {title}
        </h3>
        <p className="text-emerald font-poppins font-bold text-base mt-1">
          ${price.toFixed(2)}
        </p>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={onDecrease}
          className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors font-medium"
        >
          −
        </button>
        <span className="w-8 text-center font-inter font-semibold text-navy">
          {quantity}
        </span>
        <button
          onClick={onIncrease}
          className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors font-medium"
        >
          +
        </button>
      </div>

      {/* Remove button */}
      <button
        onClick={onRemove}
        className="text-red-400 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-lg"
        title="Remove item"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};

export default CartItem;

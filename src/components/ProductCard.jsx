const ProductCard = ({ image, title, price, onAddToCart, isAdded }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <div className="aspect-square overflow-hidden bg-gray-50">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-t-xl hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-inter font-semibold text-sm text-navy leading-tight line-clamp-2 mb-2 min-h-[2.5rem]">
          {title}
        </h3>
        <p className="text-emerald font-poppins font-bold text-lg mb-3">
          ${price.toFixed(2)}
        </p>
        <button
          onClick={onAddToCart}
          disabled={isAdded}
          className={`w-full py-2.5 rounded-lg font-inter font-medium text-sm transition-all duration-200 mt-auto ${
            isAdded
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-emerald text-white hover:bg-emerald/90 active:scale-[0.98]'
          }`}
        >
          {isAdded ? 'Added ✓' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

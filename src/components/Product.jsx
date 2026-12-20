const Product = ({ name, price, image, addToCart }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden">
      <img src={image} alt={name} className="w-full h-48 object-contain p-4 " />

      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-800">{name}</h2>

        <p className="text-teal-700 font-bold text-xl mt-2">₹{price}</p>

        <button
          onClick={() => addToCart({ name, price, image })}
          className="w-full bg-teal-400 hover:bg-teal-500 text-white py-2 rounded-lg mt-4 font-semibold"
        >
          Add to Cart +
        </button>
      </div>
    </div>
  );
};

export default Product;

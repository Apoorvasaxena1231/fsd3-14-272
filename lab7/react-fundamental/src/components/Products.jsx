import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
      console.log(data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  useEffect(() => {
    loadProducts();
  }, []);

  

return (
  <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100 px-6 py-10">

    <div className="text-center mb-12">
      <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm mb-2">
        Explore Our Collection
      </p>

      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
        Discover Products
      </h1>

      <p className="text-gray-500 mt-3 text-lg">
        Total <span className="text-blue-600 font-bold">{products.length}</span> Products Found
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

      {products.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
        >

          <div className="bg-gray-50 h-56 flex items-center justify-center p-5 overflow-hidden relative">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="h-full w-full object-contain group-hover:scale-110 transition duration-500"
            />

            <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
              New
            </span>
          </div>

          <div className="p-5">

            <h2 className="text-xl font-bold text-gray-800 mb-2">
              {item.title}
            </h2>

            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              {item.description}
            </p>

            <div className="flex items-center justify-between mb-4">
              <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-lg text-sm font-semibold">
                ⭐ {item.rating}
              </span>

              <span className="text-sm text-gray-400">
                {item.category}
              </span>
            </div>

            <div className="flex items-center justify-between mb-5">
              <span className="text-2xl font-extrabold text-blue-600">
                ₹{item.price}
              </span>

              <span className="text-xs text-green-600 font-semibold">
                In Stock
              </span>
            </div>

            <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 active:scale-95 transition-all duration-300 shadow-md">
              + Add To Cart
            </button>

          </div>
        </div>
      ))}

    </div>
  </div>
);
};
export default Products;

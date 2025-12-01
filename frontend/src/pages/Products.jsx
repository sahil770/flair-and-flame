import { useEffect, useState } from "react";
import { getProducts } from "../api/products";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const data = await getProducts();
      setProducts(data);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <h1 className="text-3xl text-red-400 font-bold animate-pulse">
          Loading Products...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24 px-6">
      <h1 className="text-4xl font-bold mb-8 text-red-500 text-center">
        Our Products
      </h1>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

        {products.map((p) => (
          <div
            key={p._id}
            className="bg-gray-900 p-6 rounded-2xl shadow-xl border border-gray-800
                       hover:shadow-red-500/20 hover:-translate-y-2 transition-all duration-300"
          >
            {/* Product Image */}
            {p.image ? (
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-60 object-cover rounded-xl mb-4"
              />
            ) : (
              <div className="w-full h-60 bg-gray-800 rounded-xl mb-4 flex items-center justify-center text-gray-500">
                No Image
              </div>
            )}

            {/* Name */}
            <h2 className="text-2xl font-bold text-red-400 mb-2">{p.name}</h2>

            {/* Description */}
            <p className="text-gray-400 mb-4 line-clamp-2">
              {p.description}
            </p>

            {/* Price */}
            <p className="text-xl font-semibold text-red-500 mb-4">
              £{p.price}
            </p>

            {/* View Details Button */}
            <a
  href={`/product/${p._id}`}
  className="w-full block bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl
             font-semibold transition-all hover:scale-105 text-center"
>
  View Details
</a>
          </div>
        ))}

      </div>
    </div>
  );
}

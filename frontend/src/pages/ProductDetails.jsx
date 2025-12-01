import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/products";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getProductById(id);
      setProduct(data);
    }
    fetchData();
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-red-500 text-2xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-28 px-6 flex flex-col md:flex-row gap-10 max-w-6xl mx-auto">

      {/* Image */}
      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          className="w-full md:w-1/2 h-[400px] object-cover rounded-xl shadow-lg"
        />
      ) : (
        <div className="w-full md:w-1/2 h-[400px] bg-gray-800 rounded-xl flex items-center justify-center text-gray-500">
          No Image
        </div>
      )}

      {/* Product Info */}
      <div className="md:w-1/2">
        <h1 className="text-4xl font-bold text-red-400 mb-4">{product.name}</h1>
        <p className="text-gray-300 mb-6">{product.description}</p>
        <p className="text-3xl font-semibold text-red-500 mb-6">£{product.price}</p>

        <button className="bg-red-600 hover:bg-red-700 text-white py-3 px-8 rounded-xl font-semibold transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

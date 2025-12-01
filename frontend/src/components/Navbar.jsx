import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-black/80 backdrop-blur-md text-white py-4 px-6 flex justify-between items-center shadow-lg fixed top-0 left-0 w-full z-20">
      <h1 className="text-2xl font-bold text-red-500">Flair & Flame</h1>

      <div className="flex gap-6 text-lg">
        <Link to="/" className="hover:text-red-500 transition">Home</Link>
        <Link to="/products" className="hover:text-red-500 transition">Products</Link>
        <Link to="/contact" className="hover:text-red-500 transition">Contact</Link>
      </div>
    </nav>
  );
}

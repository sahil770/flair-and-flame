export default function Home() {
  return (
<div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 pt-24">

      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/40 to-black -z-10"></div>

      {/* Flair & Flame Title */}
      <h1 className="text-6xl md:text-7xl font-extrabold text-red-500 drop-shadow-lg mb-6 fade-in">
        Flair & Flame 🔥
      </h1>

      {/* Tagline */}
      <p className="text-lg md:text-2xl text-gray-300 mb-10 text-center">
        Light up your world with premium scents & elegant design.
      </p>

      {/* Buttons */}
      <div className="flex gap-6">
        <a
          href="/products"
          className="bg-red-600 hover:bg-red-700 text-white py-3 px-8 rounded-xl text-lg font-semibold shadow-lg hover:scale-105 transition"
        >
          Shop Now
        </a>

        <a
          href="/contact"
          className="border border-red-500 hover:bg-red-500 text-white py-3 px-8 rounded-xl text-lg font-semibold hover:scale-105 transition"
        >
          Contact Us
        </a>
      </div>

    </div>
  );
}

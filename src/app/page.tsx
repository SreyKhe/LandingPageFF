import Image from "next/image";
import NavBar from "@/components/NavBar";

export default function Home() {
  return (
   
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <header className="bg-vp text-white py-16 text-center shadow-lg">
        <h1 className="text-5xl font-extrabold">Free Fire Diamond Top-up</h1>
        <p className="mt-4 text-lg text-pink-100">Fast • Secure • Trusted</p>
        <div className="mt-6 flex justify-center gap-4">
          <span className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm">
            🔒 100% Secure Payment
          </span>
          <span className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm">
            ✅ Official & Reliable
          </span>
        </div>
      </header>

      {/* Packages */}
      <section className="max-w-5xl mx-auto py-16 px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { diamonds: 100, price: "$1" },
          { diamonds: 200, price: "$2" },
          { diamonds: 500, price: "$5" },
        ].map((pkg, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 text-center border border-gray-200"
          >
            <h2 className="text-2xl font-bold text-violet-600">{pkg.diamonds} Diamonds</h2>
            <p className="mt-2 text-gray-500">Top-up instantly</p>
            <p className="mt-4 text-xl font-semibold text-pink-600">{pkg.price}</p>
            <button className="mt-6 w-full py-2 rounded-xl bg-gradient-to-r from-violet-600 to-pink-500 text-white font-semibold hover:opacity-90 transition">
              Buy Now
            </button>
            <p className="mt-2 text-xs text-gray-400">🔒 Secure Payment Gateway</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-sm text-gray-500 border-t">
        © 2025 YourBrand • Secure & Trusted Top-up Service
      </footer>
    </div>
  );
}

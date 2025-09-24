// src/app/page.tsx
"use client";

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-100 to-white text-gray-900 flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Welcome to <span className="text-blue-600">PackPro Company</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Hum provide karte hain affordable aur reliable{" "}
          <span className="text-blue-500">Packages</span> jo aapke business aur
          personal needs ke liye perfect hain.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition">
          Buy Packages Now
        </button>
      </section>

      {/* Packages Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl w-full">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">
            Basic Package
          </h2>
          <p className="text-gray-600">
            Small businesses aur startups ke liye best. Low cost aur essential
            features ke sath.
          </p>
          <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full text-sm">
            Choose Plan
          </button>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">
            Standard Package
          </h2>
          <p className="text-gray-600">
            Growing companies ke liye flexible aur balanced option. Best value
            for money.
          </p>
          <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full text-sm">
            Choose Plan
          </button>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">
            Premium Package
          </h2>
          <p className="text-gray-600">
            Large businesses aur enterprises ke liye full features aur premium
            support ke sath.
          </p>
          <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full text-sm">
            Choose Plan
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} PackPro Company. All rights reserved.
      </footer>
    </main>
  );
};

export default Home;

// src/pages/Home.jsx
import React from "react";
import PlantCard from "../components/PlantCard";
import plants from "../data/plants";

const Home = () => {
  return (
    <div className="min-h-screen bg-green-50">
      {/* Navbar */}
      <header className="bg-green-700 text-white p-4 text-center text-2xl font-bold">
        Virtual Herbal Garden 🌱
      </header>

      {/* Gallery */}
      <main className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {plants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} />
        ))}
      </main>
    </div>
  );
};

export default Home;

import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function PlantInfoCarousel() {
  const [activeTab, setActiveTab] = useState("info");

  const plant = {
    name: "Tulsi",
    botanicalName: "Ocimum tenuiflorum",
    description:
      "Tulsi, also known as Holy Basil, is one of the most revered medicinal herbs in India. It is known for boosting immunity, reducing stress, and improving respiratory health. In Ayurveda, it is considered a sacred plant with powerful healing properties.",
    images: [
      "https://i.etsystatic.com/18026585/r/il/65b6eb/2240039219/il_fullxfull.2240039219_59ht.jpg",
      "https://static.vecteezy.com/system/resources/previews/055/821/794/non_2x/green-fresh-tulsi-leaf-on-transparent-background-free-png.png",
      "https://th.bing.com/th/id/R.cc9ddbc5966ae230e904aa338087966a?rik=omOElpyn2TK79Q&riu=http%3a%2f%2fwww.iquad.in%2fassets%2fimages%2fthulasilarg-600x396-73-600x396-55-600x396-6.jpg&ehk=mmYPzHZ9EQKYWqJtAZdqzvZoI5HF%2bQzktjaMaQuE5EQ%3d&risl=&pid=ImgRaw&r=0",
    ],
    model:
      "https://sketchfab.com/3d-models/turmeric-b730ff6210c747a185e1c9c085bef6c0/embed",
  };

  // ✅ Helper function to generate safe iframe
  const renderSafeIframe = (url, title = "3D Model") => {
    return (
      <iframe
        title={title}
        src={url}
        frameBorder="0"
        allow="autoplay; fullscreen; xr-spatial-tracking"
        allowFullScreen
        className="w-full h-[600px] rounded-2xl shadow-lg"
      />
    );
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-50 via-green-100 to-emerald-200 flex flex-col">
      {/* Navigation */}
      <nav className="w-full bg-white/70 backdrop-blur-md shadow-md border-b border-green-200 px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-green-800">🌱 Plant Explorer</h1>
        <div className="space-x-4">
          <button
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === "info"
                ? "bg-green-600 text-white shadow-md"
                : "text-green-700 hover:bg-green-100"
            }`}
            onClick={() => setActiveTab("info")}
          >
            Plant Info
          </button>
          <button
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === "model"
                ? "bg-green-600 text-white shadow-md"
                : "text-green-700 hover:bg-green-100"
            }`}
            onClick={() => setActiveTab("model")}
          >
            3D Model
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-grow flex items-center justify-center p-6">
        <div className="w-full h-full bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-green-200 p-8 flex items-center justify-center">
          {activeTab === "info" ? (
            <div className="max-w-5xl w-full flex flex-col md:flex-row">
              {/* Carousel */}
              <div className="md:w-1/2">
                <Slider {...settings}>
                  {plant.images.map((img, idx) => (
                    <div key={idx} className="focus:outline-none focus:ring-0">
                      <img
                        src={img}
                        alt={`${plant.name} ${idx}`}
                        className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
                      />
                    </div>
                  ))}
                </Slider>
              </div>

              {/* Plant Info */}
              <div className="md:w-1/2 p-8 flex flex-col justify-center space-y-5">
                <h2 className="text-5xl font-extrabold text-green-800 drop-shadow-sm">
                  {plant.name}
                </h2>
                <p className="text-xl text-green-600 italic">
                  Botanical Name: {plant.botanicalName}
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {plant.description}
                </p>

                <div className="flex space-x-4 pt-6">
                  <button className="px-6 py-3 bg-green-600 text-white rounded-2xl shadow-lg hover:bg-green-700 hover:scale-105 transition">
                    🌱 Add to My Garden
                  </button>
                  <button className="px-6 py-3 bg-white border border-green-500 text-green-700 rounded-2xl shadow-lg hover:bg-green-50 hover:scale-105 transition">
                    Share
                  </button>
                  <button className="px-6 py-3 bg-white border border-green-500 text-green-700 rounded-2xl shadow-lg hover:bg-green-50 hover:scale-105 transition">
                    Detailed Info
                  </button>
                </div>
              </div>
            </div>
          ) : (
            renderSafeIframe(plant.model, plant.name)
          )}
        </div>
      </div>
    </div>
  );
}

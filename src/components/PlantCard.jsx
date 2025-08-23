// src/components/PlantCard.jsx
import React from "react";

const PlantCard = ({ plant }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
      <h2 className="text-xl font-bold text-green-700">{plant.commonName}</h2>
      <p className="italic text-sm text-gray-500 mb-2">{plant.scientificName}</p>

      <div className="space-y-1 text-gray-700 text-sm">
        <p><span className="font-semibold">Family:</span> {plant.family}</p>
        <p><span className="font-semibold">Part Used:</span> {plant.partUsed}</p>
        <p><span className="font-semibold">Primary Uses:</span> {plant.primaryUses}</p>
        <p><span className="font-semibold">Dosage:</span> {plant.dosage}</p>
        <p><span className="font-semibold">Side Effects:</span> {plant.sideEffects}</p>
        <p><span className="font-semibold">Contraindications:</span> {plant.contraindications}</p>
        <p><span className="font-semibold">Growing Region:</span> {plant.growingRegion}</p>
        <p><span className="font-semibold">Harvesting Season:</span> {plant.harvestingSeason}</p>
        <p><span className="font-semibold">Storage Method:</span> {plant.storageMethod}</p>
        <p><span className="font-semibold">Traditional Use:</span> {plant.traditionalUse}</p>
        <p><span className="font-semibold">Research Status:</span> {plant.researchStatus}</p>
        <a href={plant.modelLink}>3D View</a>
      </div>
    </div>
  );
};

export default PlantCard;

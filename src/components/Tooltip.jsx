import React, { useState, useContext } from "react";
import { Info, X } from "lucide-react";
import FlightContext from "../contexts/FlightContext";

const LocationContext = React.createContext({ userLocation: "Pune" });

const Tooltip = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const { userLocation } = useContext(LocationContext);

  const destinations = ["Mumbai", "Shirdi"];

  const { city, nearByAirports } = useContext(FlightContext);
  console.log(nearByAirports);
  const tooltipContent = {
    title:
      "These suggestions are based on the cheapest fares to popular destinations in the next six months.",
    subtitle:
      "Prices include required taxes + fees for 1 adult. Optional charges and bag fees may apply.",
  };

  return (
    <div className="mx-auto text-white p-6 rounded-lg max-w-[1280px]">
      {/* Header with tooltip */}
      <div className="relative mb-6">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-xl font-medium">
            Find cheap flights from {city} to anywhere
          </h2>
          <button
            onClick={() => setShowTooltip(!showTooltip)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <Info size={20} />
          </button>
        </div>

        {/* Tooltip */}
        {showTooltip && (
          <div className="absolute top-10 left-0 bg-gray-800 border border-gray-700 rounded-lg p-4 max-w-sm z-10 shadow-lg">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <p className="text-sm text-gray-200 mb-2">
                  {tooltipContent.title}
                </p>
                <p className="text-xs text-gray-400">
                  {tooltipContent.subtitle}
                </p>
              </div>
              <button
                onClick={() => setShowTooltip(false)}
                className="text-gray-400 hover:text-white ml-2 flex-shrink-0"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Origin and Destination Buttons */}
      <div className="flex flex-wrap gap-3">
        {/* Origin button (highlighted) */}
        <button className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-medium hover:bg-blue-700 transition-colors">
          {userLocation}
        </button>

        {/* Destination buttons */}
        {nearByAirports.map((airport) => (
          <button
            key={airport}
            className="px-4 py-2 bg-gray-700 text-gray-200 rounded-full text-sm font-medium hover:bg-gray-600 transition-colors border border-gray-600"
          >
            {airport.presentation.suggestionTitle}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Tooltip;

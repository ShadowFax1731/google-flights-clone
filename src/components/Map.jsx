import { useContext } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import FlightContext from "../contexts/FlightContext";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const FullscreenMap = () => {
  const { city } = useContext(FlightContext);
  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 mt-[16px]">
      <div className="relative bg-black rounded-2xl h-[300px]">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{ scale: 400 }}
          style={{ width: "100%", height: "100%" }}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  style={{
                    default: {
                      fill: "#1e4747",
                      stroke: "#2c5959",
                      strokeWidth: 0.3,
                      outline: "none",
                    },
                  }}
                />
              ))
            }
          </Geographies>
        </ComposableMap>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <button className="pointer-events-auto bg-[#1c1c1e] text-blue-400 text-sm px-4 py-2 rounded-full shadow-md">
            Explore destinations
          </button>
        </div>
      </div>
    </div>
  );
};

export default FullscreenMap;

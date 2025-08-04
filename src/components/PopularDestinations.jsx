import { useContext, useEffect, useState } from "react";
import FlightContext from "../contexts/FlightContext";
import Destination from "./Destination";

const UNSPLASH_ACCESS_KEY = "Hqs5iC4UfuMzJXZ1WNftEB-jdstJneaDkgmj3sa-OpE";

const PopularDestinations = () => {
  const { city, location, nearByAirports } = useContext(FlightContext);
  const [popularDestinations, setPopularDestinations] = useState([]);

  const lat = location?.latitude;
  const lng = location?.longitude;

  useEffect(() => {
    if (
      !lat ||
      !lng ||
      !Array.isArray(nearByAirports) ||
      nearByAirports.length === 0
    )
      return;

    const fetchImageForPlace = async (place) => {
      try {
        const res = await fetch(
          `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
            place,
          )}&client_id=${UNSPLASH_ACCESS_KEY}&per_page=1`,
        );
        const data = await res.json();
        return data.results[0]?.urls?.regular || null;
      } catch (error) {
        console.error("Error fetching image for", place, error);
        return null;
      }
    };

    const fetchNearbyAirports = async () => {
      try {
        const enrichedDestinations = await Promise.all(
          nearByAirports.slice(0, 10).map(async (dest) => {
            const city =
              dest.navigation?.relevantHotelParams?.localizedName ||
              dest.cityName ||
              dest.airportName;
            const image = await fetchImageForPlace(city);
            return { ...dest, image };
          }),
        );
        setPopularDestinations(enrichedDestinations);
      } catch (error) {
        console.error("Error fetching nearby airports:", error);
      }
    };

    fetchNearbyAirports();
  }, [lat, lng, nearByAirports]);
  return (
    <div className="mt-[36px] max-w-[1280px] mx-auto px-4">
      <h2 className="font-semibold text-[#e8eaed] text-[1.5em] mb-4">
        Popular Destinations from {city}
      </h2>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {popularDestinations.map((dest) => (
          <Destination key={dest.navigation.entityId} dest={dest} />
        ))}
      </div>
    </div>
  );
};

export default PopularDestinations;

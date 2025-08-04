import { createContext, useEffect, useState } from "react";

const FlightContext = createContext();

export function FlightProvider({ children }) {
  const [location, setLocation] = useState(null);
  const [city, setCity] = useState(null);
  const [error, setError] = useState(null);
  const [nearByAirports, setNearByAirports] = useState([]);
  const locationIQAPIKEY = "pk.00123316951d32b274c2666194444654";
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const coords = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          setLocation(coords);

          try {
            const res = await fetch(
              `https://us1.locationiq.com/v1/reverse?key=${locationIQAPIKEY}&lat=${coords.latitude}&lon=${coords.longitude}&format=json&`,
            );
            const data = await res.json();
            const address = data.address;

            const city =
              address.city ||
              address.state_district ||
              address.state ||
              "Unknown";

            setCity(city || "Unknown location");
          } catch (err) {
            setError("Failed to fetch city: " + err.message);
          }
        },
        (err) => {
          setError(err.message);
        },
      );
    } else {
      setError("Geolocation is not supported by your browser");
    }
  }, []); // Remove location dependency - this should only run once

  useEffect(() => {
    if (!location?.latitude || !location?.longitude) return;

    const fetchNearByAirports = async () => {
      const url = `https://sky-scrapper.p.rapidapi.com/api/v1/flights/getNearByAirports?lat=${location.latitude}&lng=${location.longitude}&locale=en-US`;
      const options = {
        method: "GET",
        headers: {
          "x-rapidapi-key":
            "ef88832100msh07215047c317a22p186d43jsn58018f7ab665",
          "x-rapidapi-host": "sky-scrapper.p.rapidapi.com",
        },
      };

      try {
        const response = await fetch(url, options);
        const result = await response.json();
        setNearByAirports(result.data.nearby);
      } catch (error) {
        console.error("Error fetching nearby airports", error);
      }
    };

    fetchNearByAirports();
  }, [location?.latitude, location?.longitude]); // Use specific values instead of the entire location object

  return (
    <FlightContext.Provider value={{ location, city, error, nearByAirports }}>
      {children}
    </FlightContext.Provider>
  );
}

export default FlightContext;

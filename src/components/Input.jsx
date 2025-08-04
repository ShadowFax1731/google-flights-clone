import React, { useState } from "react";
import { ArrowLeftRight, Search, User, Calendar, MapPin } from "lucide-react";

export default function FlightBookingUI() {
  const [tripType, setTripType] = useState("roundtrip");
  const [travelClass, setTravelClass] = useState("economy");
  const [fromCity, setFromCity] = useState("Pune");
  const [toCity, setToCity] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [showPassengerDropdown, setShowPassengerDropdown] = useState(false);
  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infants: 0,
    infantsOnLap: 0,
  });
  const [multiCityFlights, setMultiCityFlights] = useState([
    { from: "Pune", to: "", date: "" },
    { from: "", to: "Pune", date: "" },
  ]);

  const swapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const updatePassengerCount = (type, increment) => {
    setPassengers((prev) => ({
      ...prev,
      [type]: Math.max(0, prev[type] + (increment ? 1 : -1)),
    }));
  };

  const getTotalPassengers = () => {
    return (
      passengers.adults +
      passengers.children +
      passengers.infants +
      passengers.infantsOnLap
    );
  };

  const addFlight = () => {
    setMultiCityFlights([...multiCityFlights, { from: "", to: "", date: "" }]);
  };

  const removeFlight = (index) => {
    if (multiCityFlights.length > 2) {
      setMultiCityFlights(multiCityFlights.filter((_, i) => i !== index));
    }
  };

  const updateMultiCityFlight = (index, field, value) => {
    const updated = multiCityFlights.map((flight, i) =>
      i === index ? { ...flight, [field]: value } : flight,
    );
    setMultiCityFlights(updated);
  };

  const swapMultiCityFlight = (index) => {
    const updated = multiCityFlights.map((flight, i) =>
      i === index ? { ...flight, from: flight.to, to: flight.from } : flight,
    );
    setMultiCityFlights(updated);
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 max-w-[1280px] mx-auto">
      <div className="bg-slate-800/90 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 w-full max-w-5xl mx-auto shadow-2xl">
        {/* Trip Options Header */}
        <div className="flex items-center gap-6 mb-8">
          {/* Trip Type */}
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="w-4 h-4 text-slate-400" />
            <select
              value={tripType}
              onChange={(e) => setTripType(e.target.value)}
              className="bg-transparent text-slate-200 text-sm border-none outline-none cursor-pointer"
            >
              <option value="roundtrip" className="bg-slate-800">
                Round trip
              </option>
              <option value="oneway" className="bg-slate-800">
                One way
              </option>
              <option value="multicity" className="bg-slate-800">
                Multi-city
              </option>
            </select>
          </div>

          {/* Passengers */}
          <div className="relative">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setShowPassengerDropdown(!showPassengerDropdown)}
            >
              <User className="w-4 h-4 text-slate-400" />
              <span className="text-slate-200 text-sm">
                {getTotalPassengers()}
              </span>
            </div>

            {showPassengerDropdown && (
              <div className="absolute top-full left-0 mt-2 bg-slate-800 border border-slate-600 rounded-lg shadow-xl z-50 w-64 p-4">
                {/* Adults */}
                <div className="flex items-center justify-between py-3 border-b border-slate-700">
                  <div>
                    <div className="text-slate-200 font-medium">Adults</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updatePassengerCount("adults", false)}
                      className="w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center text-slate-300"
                      disabled={passengers.adults <= 1}
                    >
                      −
                    </button>
                    <span className="text-slate-200 min-w-[20px] text-center">
                      {passengers.adults}
                    </span>
                    <button
                      onClick={() => updatePassengerCount("adults", true)}
                      className="w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center text-slate-300"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Children */}
                <div className="flex items-center justify-between py-3 border-b border-slate-700">
                  <div>
                    <div className="text-slate-200 font-medium">Children</div>
                    <div className="text-slate-400 text-xs">Aged 2-11</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updatePassengerCount("children", false)}
                      className="w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center text-slate-300"
                      disabled={passengers.children <= 0}
                    >
                      −
                    </button>
                    <span className="text-slate-200 min-w-[20px] text-center">
                      {passengers.children}
                    </span>
                    <button
                      onClick={() => updatePassengerCount("children", true)}
                      className="w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center text-slate-300"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Infants in seat */}
                <div className="flex items-center justify-between py-3 border-b border-slate-700">
                  <div>
                    <div className="text-slate-200 font-medium">Infants</div>
                    <div className="text-slate-400 text-xs">In seat</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updatePassengerCount("infants", false)}
                      className="w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center text-slate-300"
                      disabled={passengers.infants <= 0}
                    >
                      −
                    </button>
                    <span className="text-slate-200 min-w-[20px] text-center">
                      {passengers.infants}
                    </span>
                    <button
                      onClick={() => updatePassengerCount("infants", true)}
                      className="w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center text-slate-300"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Infants on lap */}
                <div className="flex items-center justify-between py-3 border-b border-slate-700">
                  <div>
                    <div className="text-slate-200 font-medium">Infants</div>
                    <div className="text-slate-400 text-xs">On lap</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        updatePassengerCount("infantsOnLap", false)
                      }
                      className="w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center text-slate-300"
                      disabled={passengers.infantsOnLap <= 0}
                    >
                      −
                    </button>
                    <span className="text-slate-200 min-w-[20px] text-center">
                      {passengers.infantsOnLap}
                    </span>
                    <button
                      onClick={() => updatePassengerCount("infantsOnLap", true)}
                      className="w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center text-slate-300"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setShowPassengerDropdown(false)}
                    className="text-blue-400 hover:text-blue-300 text-sm font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setShowPassengerDropdown(false)}
                    className="text-blue-400 hover:text-blue-300 text-sm font-medium"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Travel Class */}
          <div className="flex items-center gap-2">
            <select
              value={travelClass}
              onChange={(e) => setTravelClass(e.target.value)}
              className="bg-transparent text-slate-200 text-sm border-none outline-none cursor-pointer"
            >
              <option value="economy" className="bg-slate-800">
                Economy
              </option>
              <option value="premium" className="bg-slate-800">
                Premium Economy
              </option>
              <option value="business" className="bg-slate-800">
                Business
              </option>
              <option value="first" className="bg-slate-800">
                First Class
              </option>
            </select>
          </div>
        </div>

        {/* Search Form */}
        {tripType === "multicity" ? (
          /* Multi-city Form */
          <div className="space-y-4 mb-6">
            {multiCityFlights.map((flight, index) => (
              <div key={index} className="bg-slate-700/50 rounded-xl p-1">
                <div className="grid grid-cols-4 gap-0">
                  {/* From Location */}
                  <div className="relative group">
                    <div className="p-4 rounded-lg hover:bg-slate-600/30 transition-colors cursor-pointer">
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="text-xs text-slate-400 uppercase tracking-wide">
                          From
                        </span>
                      </div>
                      <input
                        type="text"
                        value={flight.from}
                        onChange={(e) =>
                          updateMultiCityFlight(index, "from", e.target.value)
                        }
                        className="bg-transparent text-slate-200 text-lg font-medium w-full border-none outline-none placeholder-slate-400"
                        placeholder="Where from?"
                      />
                    </div>
                  </div>

                  {/* Swap Button */}
                  <div className="flex items-center justify-center">
                    <button
                      onClick={() => swapMultiCityFlight(index)}
                      className="w-10 h-10 bg-slate-600/50 hover:bg-slate-600/70 rounded-full flex items-center justify-center transition-all hover:rotate-180 duration-300"
                    >
                      <ArrowLeftRight className="w-4 h-4 text-slate-300" />
                    </button>
                  </div>

                  {/* To Location */}
                  <div className="relative group">
                    <div className="p-4 rounded-lg hover:bg-slate-600/30 transition-colors cursor-pointer">
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="text-xs text-slate-400 uppercase tracking-wide">
                          To
                        </span>
                      </div>
                      <input
                        type="text"
                        value={flight.to}
                        onChange={(e) =>
                          updateMultiCityFlight(index, "to", e.target.value)
                        }
                        className="bg-transparent text-slate-200 text-lg font-medium w-full border-none outline-none placeholder-slate-400"
                        placeholder="Where to?"
                      />
                    </div>
                  </div>

                  {/* Date with Remove Button */}
                  <div className="relative group border-l border-slate-600/50 flex">
                    <div className="p-4 rounded-lg hover:bg-slate-600/30 transition-colors cursor-pointer flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        <span className="text-xs text-slate-400 uppercase tracking-wide">
                          {index === 0
                            ? "Wed, Aug 20"
                            : index === 1
                              ? "Sun, Aug 24"
                              : "Date"}
                        </span>
                      </div>
                      <input
                        type="date"
                        value={flight.date}
                        onChange={(e) =>
                          updateMultiCityFlight(index, "date", e.target.value)
                        }
                        className="bg-transparent text-slate-200 text-lg font-medium w-full border-none outline-none placeholder-slate-400 cursor-pointer"
                      />
                    </div>
                    {multiCityFlights.length > 2 && (
                      <button
                        onClick={() => removeFlight(index)}
                        className="p-2 text-slate-400 hover:text-slate-200 transition-colors"
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Add Flight Button */}
            <button
              onClick={addFlight}
              className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
            >
              Add flight
            </button>
          </div>
        ) : (
          /* Single/Round-trip Form */
          <div className="bg-slate-700/50 rounded-xl p-1 mb-6">
            <div
              className={`grid gap-0 ${tripType === "oneway" ? "grid-cols-4" : "grid-cols-5"}`}
            >
              {/* From Location */}
              <div className="relative group">
                <div className="p-4 rounded-lg hover:bg-slate-600/30 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-400 uppercase tracking-wide">
                      From
                    </span>
                  </div>
                  <input
                    type="text"
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value)}
                    className="bg-transparent text-slate-200 text-lg font-medium w-full border-none outline-none placeholder-slate-400"
                    placeholder="Where from?"
                  />
                </div>
              </div>

              {/* Swap Button */}
              <div className="flex items-center justify-center">
                <button
                  onClick={swapCities}
                  className="w-10 h-10 bg-slate-600/50 hover:bg-slate-600/70 rounded-full flex items-center justify-center transition-all hover:rotate-180 duration-300"
                >
                  <ArrowLeftRight className="w-4 h-4 text-slate-300" />
                </button>
              </div>

              {/* To Location */}
              <div className="relative group">
                <div className="p-4 rounded-lg hover:bg-slate-600/30 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-400 uppercase tracking-wide">
                      To
                    </span>
                  </div>
                  <input
                    type="text"
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                    className="bg-transparent text-slate-200 text-lg font-medium w-full border-none outline-none placeholder-slate-400"
                    placeholder="Where to?"
                  />
                </div>
              </div>

              {/* Departure Date */}
              <div className="relative group border-l border-slate-600/50">
                <div className="p-4 rounded-lg hover:bg-slate-600/30 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-400 uppercase tracking-wide">
                      Departure
                    </span>
                  </div>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="bg-transparent text-slate-200 text-lg font-medium w-full border-none outline-none placeholder-slate-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Return Date - Only show for round trip */}
              {tripType === "roundtrip" && (
                <div className="relative group border-l border-slate-600/50">
                  <div className="p-4 rounded-lg hover:bg-slate-600/30 transition-colors cursor-pointer">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className="text-xs text-slate-400 uppercase tracking-wide">
                        Return
                      </span>
                    </div>
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="bg-transparent text-slate-200 text-lg font-medium w-full border-none outline-none placeholder-slate-400 cursor-pointer"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Explore Button */}
        <div className="flex justify-center">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-medium text-lg flex items-center gap-2 transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25">
            <Search className="w-5 h-5" />
            Explore
          </button>
        </div>
      </div>
    </div>
  );
}

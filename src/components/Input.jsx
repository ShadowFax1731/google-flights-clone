import { useState } from "react";
import {
    MapPin,
    ArrowLeftRight,
    Calendar,
    Users,
    Minus,
    Plus,
} from "lucide-react";

const Input = () => {
    const [tripType, setTripType] = useState("return");
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [fromSuggestions, setFromSuggestions] = useState([]);
    const [toSuggestions, setToSuggestions] = useState([]);
    const [showFromSuggestions, setShowFromSuggestions] = useState(false);
    const [showToSuggestions, setShowToSuggestions] = useState(false);
    const [departDate, setDepartDate] = useState("");
    const [returnDate, setReturnDate] = useState("");
    const [showPassengers, setShowPassengers] = useState(false);

    const [passengers, setPassengers] = useState({
        adults: 1,
        children: 0,
        infantsInSeat: 0,
        infantsInLap: 0,
    });

    const updatePassengerCount = (type, increment) => {
        setPassengers((prev) => ({
            ...prev,
            [type]: Math.max(0, prev[type] + (increment ? 1 : -1)),
        }));
    };

    const getTotalPassengers = () => {
        return Object.values(passengers).reduce((sum, val) => sum + val, 0);
    };

    const handleFromChange = (value) => {
        setFrom(value);
        setShowFromSuggestions(true);
        // TODO: Fetch fromSuggestions from API
    };

    const handleToChange = (value) => {
        setTo(value);
        setShowToSuggestions(true);
        // TODO: Fetch toSuggestions from API
    };

    const selectAirport = (airport, type) => {
        const name = airport.presentation?.suggestionTitle || airport.name;
        if (type === "from") {
            setFrom(name);
            setShowFromSuggestions(false);
        } else {
            setTo(name);
            setShowToSuggestions(false);
        }
    };

    const swapLocations = () => {
        setFrom(to);
        setTo(from);
    };

    return (
        <div className="max-w-[1024px] mx-auto mt-10 px-4 flex flex-col">
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 sm:p-6 mb-8">
                {/* Trip Type */}
                <div className="flex flex-wrap gap-4 mb-6">
                    <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                            type="radio"
                            value="return"
                            checked={tripType === "return"}
                            onChange={(e) => setTripType(e.target.value)}
                            className="text-blue-600"
                        />
                        <span className="text-gray-700 text-sm sm:text-base">
                            Round trip
                        </span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                            type="radio"
                            value="oneway"
                            checked={tripType === "oneway"}
                            onChange={(e) => setTripType(e.target.value)}
                            className="text-blue-600"
                        />
                        <span className="text-gray-700 text-sm sm:text-base">One way</span>
                    </label>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-6">
                    {/* From */}
                    <div className="relative sm:col-span-1 lg:col-span-2 xl:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            From
                        </label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={from}
                                onChange={(e) => handleFromChange(e.target.value)}
                                placeholder="Where from?"
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
                            />
                            {showFromSuggestions && fromSuggestions.length > 0 && (
                                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto z-20">
                                    {fromSuggestions.slice(0, 5).map((airport, index) => (
                                        <button
                                            key={index}
                                            onClick={() => selectAirport(airport, "from")}
                                            className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                                        >
                                            <div className="font-medium text-gray-900 text-sm">
                                                {airport.presentation?.suggestionTitle}
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                {airport.presentation?.subtitle}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Swap Button */}
                    <div className="flex items-end justify-center order-3 sm:order-2 sm:col-span-2 lg:col-span-4 xl:col-span-1 lg:justify-start">
                        <button
                            onClick={swapLocations}
                            className="p-2 rounded-full border border-gray-300 bg-white hover:bg-gray-50 transition-colors"
                        >
                            <ArrowLeftRight className="w-5 h-5 text-gray-600" />
                        </button>
                    </div>

                    {/* To */}
                    <div className="relative order-2 sm:order-3 sm:col-span-1 lg:col-span-2 xl:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            To
                        </label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={to}
                                onChange={(e) => handleToChange(e.target.value)}
                                placeholder="Where to?"
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
                            />
                            {showToSuggestions && toSuggestions.length > 0 && (
                                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto z-20">
                                    {toSuggestions.slice(0, 5).map((airport, index) => (
                                        <button
                                            key={index}
                                            onClick={() => selectAirport(airport, "to")}
                                            className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                                        >
                                            <div className="font-medium text-gray-900 text-sm">
                                                {airport.presentation?.suggestionTitle}
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                {airport.presentation?.subtitle}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Departure */}
                    <div className="relative order-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Departure
                        </label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <input
                                type="date"
                                value={departDate}
                                onChange={(e) => setDepartDate(e.target.value)}
                                min={new Date().toISOString().split("T")[0]}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
                            />
                        </div>
                    </div>

                    {/* Return */}
                    {tripType === "return" && (
                        <div className="relative order-5">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Return
                            </label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                                <input
                                    type="date"
                                    value={returnDate}
                                    onChange={(e) => setReturnDate(e.target.value)}
                                    min={departDate || new Date().toISOString().split("T")[0]}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Passengers */}
                <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
                    <div className="relative">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Passengers
                        </label>
                        <div className="relative">
                            <Users className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <button
                                onClick={() => setShowPassengers(!showPassengers)}
                                className="w-full sm:w-auto pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-left bg-white hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base min-w-[160px]"
                            >
                                {getTotalPassengers()} passenger
                                {getTotalPassengers() !== 1 ? "s" : ""}
                            </button>
                            {showPassengers && (
                                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg p-6 z-10 min-w-[300px] space-y-4">
                                    {[
                                        {
                                            label: "Adults",
                                            key: "adults",
                                            note: "Ages 16+",
                                            min: 1,
                                        },
                                        {
                                            label: "Children",
                                            key: "children",
                                            note: "Ages 2-15",
                                            min: 0,
                                        },
                                        {
                                            label: "Infants in seat",
                                            key: "infantsInSeat",
                                            note: "Under 2",
                                            min: 0,
                                        },
                                        {
                                            label: "Infants on lap",
                                            key: "infantsInLap",
                                            note: "Under 2",
                                            min: 0,
                                        },
                                    ].map(({ label, key, note, min }) => (
                                        <div
                                            key={key}
                                            className="flex items-center justify-between"
                                        >
                                            <div>
                                                <div className="font-medium text-gray-900">{label}</div>
                                                <div className="text-sm text-gray-500">{note}</div>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <button
                                                    onClick={() => updatePassengerCount(key, false)}
                                                    disabled={passengers[key] <= min}
                                                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50"
                                                >
                                                    <Minus className="w-4 h-4" />
                                                </button>
                                                <span className="w-8 text-center font-medium">
                                                    {passengers[key]}
                                                </span>
                                                <button
                                                    onClick={() => updatePassengerCount(key, true)}
                                                    disabled={
                                                        key === "infantsInLap" &&
                                                        passengers.infantsInLap >= passengers.adults
                                                    }
                                                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50"
                                                >
                                                    <Plus className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="pt-4 border-t border-gray-200">
                                        <button
                                            onClick={() => setShowPassengers(false)}
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                                        >
                                            Done
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Input;

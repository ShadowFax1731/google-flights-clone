import React, { useState } from "react";

const PassengerSelector = () => {
    const [open, setOpen] = useState(false);
    const [passengers, setPassengers] = useState({
        adults: 1,
        children: 0,
        infants: 0,
    });
    const [cabinClass, setCabinClass] = useState("Economy");

    const totalPassengers =
        passengers.adults + passengers.children + passengers.infants;

    const increment = (type) => {
        setPassengers((prev) => ({ ...prev, [type]: prev[type] + 1 }));
    };

    const decrement = (type) => {
        setPassengers((prev) => ({
            ...prev,
            [type]: Math.max(0, prev[type] - 1),
        }));
    };

    return (
        <div className="relative w-full md:w-1/2">
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="w-full border border-gray-300 rounded-md px-4 py-2 text-left focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                {totalPassengers} traveler{totalPassengers > 1 ? "s" : ""}, {cabinClass}
            </button>

            {open && (
                <div className="absolute z-10 mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg p-4">
                    {/* Passenger Counters */}
                    {["adults", "children", "infants"].map((type) => (
                        <div
                            key={type}
                            className="flex justify-between items-center py-2 capitalize"
                        >
                            <span>{type}</span>
                            <div className="flex items-center space-x-2">
                                <button
                                    type="button"
                                    onClick={() => decrement(type)}
                                    className="px-2 py-1 rounded border border-gray-400"
                                >
                                    −
                                </button>
                                <span className="w-6 text-center">{passengers[type]}</span>
                                <button
                                    type="button"
                                    onClick={() => increment(type)}
                                    className="px-2 py-1 rounded border border-gray-400"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Cabin Class Dropdown */}
                    <div className="mt-4">
                        <label className="block text-sm mb-1">Cabin Class</label>
                        <select
                            value={cabinClass}
                            onChange={(e) => setCabinClass(e.target.value)}
                            className="w-full border border-gray-300 rounded-md px-3 py-2"
                        >
                            <option>Economy</option>
                            <option>Premium Economy</option>
                            <option>Business</option>
                            <option>First</option>
                        </select>
                    </div>

                    {/* Done Button */}
                    <div className="mt-4 text-right">
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="text-blue-600 font-medium"
                        >
                            Done
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PassengerSelector;

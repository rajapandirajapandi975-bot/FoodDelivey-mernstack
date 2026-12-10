import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function Restaurants() {

    const navigate = useNavigate();

    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const getRestaurants = async () => {
            try {
                const token = localStorage.getItem("customerToken");

                if (!token) {
                    setError("Please login as a customer to view restaurants");
                    setLoading(false);
                    return;
                }

                const response = await API.get(
                    "/api/restaurants/getrestaurantsforcustomers",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (response.data.success === true) {
                    setRestaurants(response.data.data);
                }

            } catch (error) {
                console.log("Restaurant API Error:", error.response?.data || error.message);

                setError(
                    error.response?.data?.message ||
                    "Unable to fetch restaurants. Please try again."
                );

            } finally {
                setLoading(false);
            }
        };

        getRestaurants();

    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-10">

                    <h1 className="text-4xl font-extrabold text-orange-600">
                        Explore Restaurants
                    </h1>

                    <p className="text-gray-600 mt-3 text-lg">
                        Discover your favourite restaurants and enjoy delicious food.
                    </p>

                </div>

                {loading ? (

                    <div className="bg-white rounded-xl shadow p-10 text-center">
                        <h2 className="text-xl font-semibold text-gray-600">
                            Loading Restaurants...
                        </h2>
                    </div>

                ) : error ? (

                    <div className="bg-white rounded-xl shadow p-10 text-center">

                        <p className="text-red-500 text-lg font-semibold">
                            {error}
                        </p>

                        <button
                            onClick={() => window.location.reload()}
                            className="mt-5 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600"
                        >
                            Try Again
                        </button>

                    </div>

                ) : restaurants.length === 0 ? (

                    <div className="bg-white rounded-xl shadow p-10 text-center">

                        <h2 className="text-2xl font-bold text-gray-700">
                            No Restaurants Available
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Currently, there are no restaurants available.
                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {restaurants.map((restaurant) => (

                            <div
                                key={restaurant._id}
                                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
                            >

                                <div className="h-40 bg-gradient-to-r from-orange-400 to-orange-600 flex items-center justify-center">

                                    <h2 className="text-3xl font-bold text-white">
                                        {restaurant.restaurantName}
                                    </h2>

                                </div>

                                <div className="p-6">

                                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                                        {restaurant.restaurantName}
                                    </h3>

                                    <p className="text-gray-600 mb-2">
                                        <span className="font-semibold">Owner:</span>{" "}
                                        {restaurant.ownerName}
                                    </p>

                                    <p className="text-gray-600 mb-2">
                                        <span className="font-semibold">Address:</span>{" "}
                                        {restaurant.address}
                                    </p>

                                    <p className="text-gray-600 mb-5">
                                        <span className="font-semibold">Phone:</span>{" "}
                                        {restaurant.phone}
                                    </p>

                                    <button
                                        onClick={() => navigate(
                                            "/customer/restaurantDetails",
                                            { state: restaurant }
                                        )}
                                        className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition duration-300"
                                    >
                                        View Restaurant
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default Restaurants;
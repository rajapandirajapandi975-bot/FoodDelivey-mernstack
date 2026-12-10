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
                console.log(error.response?.data);
                setError("Failed to fetch restaurants");
            } finally {
                setLoading(false);
            }
        };
        getRestaurants();
    }, []);
    if (loading) {
        return <h2 className="text-center mt-10">Loading Restaurants...</h2>;
    }
    if (error) {
        return <h2 className="text-center text-red-500 mt-10">{error}</h2>;
    }

    return (
        <div className="min-h-screen bg-orange-50 p-8">
            <h1 className="text-3xl font-bold text-center text-orange-600 mb-8">
                Available Restaurants
            </h1>

            {restaurants.length === 0 ? (
                <p className="text-center text-gray-600">
                    No Restaurants Available
                </p>

            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {restaurants.map((restaurant) => (
                        <div
                            key={restaurant._id}
                            className="bg-white rounded-xl shadow-lg p-6"
                        >

                            <h2 className="text-2xl font-bold text-gray-800 mb-3">
                                {restaurant.restaurantName}
                            </h2>

                            <p className="text-gray-600 mb-2">
                                Owner: {restaurant.ownerName}
                            </p>

                            <p className="text-gray-600 mb-2">
                                Address: {restaurant.address}
                            </p>

                            <p className="text-gray-600 mb-4">
                                Phone: {restaurant.phone}
                            </p>

                            <button
                                onClick={() => navigate("/customer/restaurantDetails", {
                                    state: restaurant
                                })}
                                className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600"
                            >
                                View Restaurant
                            </button>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default Restaurants;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function AddFood() {

    const navigate = useNavigate();

    const [fooddata, setFooddata] = useState({
        foodName: "",
        description: "",
        price: "",
        category: ""
    });
    function handlechange(e) {
        setFooddata({
            ...fooddata,
            [e.target.name]: e.target.value
        });
    }

    const handlesubmit = async (event) => {
        event.preventDefault();
        try {
            const token = localStorage.getItem("restaurantToken");
            const response = await API.post(
                "/api/foods/addfood",
                fooddata,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            if (response.data.success === true) {
                alert("Food added successfully!");
                setFooddata({
                    foodName: "",
                    description: "",
                    price: "",
                    category: ""
                });
            }
        } catch (error) {
            console.log(error.response?.data);
            alert(error.response?.data?.message || "Food adding failed");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
                <h1 className="text-3xl font-bold text-center mb-2">
                    Add New Food
                </h1>
                <p className="text-gray-500 text-center mb-8">
                    Add delicious food items to your restaurant menu
                </p>

                <form onSubmit={handlesubmit} className="space-y-5">
                    <div>
                        <label className="block font-semibold mb-2"> Food Name </label>
                        <input type="text" name="foodName" value={fooddata.foodName} onChange={handlechange} placeholder="Enter food name" required
                            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-400" />
                    </div>

                    <div>
                        <label className="block font-semibold mb-2"> Description </label>
                        <textarea name="description" value={fooddata.description} onChange={handlechange} placeholder="Enter food description" required
                            rows="4"
                            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-400" />
                    </div>

                    <div>
                        <label className="block font-semibold mb-2"> Price (₹) </label>
                        <input type="number" name="price" value={fooddata.price} onChange={handlechange} placeholder="Enter price" required
                            min="1"
                            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-400" />
                    </div>

                    <div>
                        <label className="block font-semibold mb-2"> Category </label>
                        <select name="category" value={fooddata.category} onChange={handlechange}  required
                            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-400" >
                            <option value="">Select Category</option>
                            <option value="Biryani">Biryani</option>
                            <option value="Pizza">Pizza</option>
                            <option value="Burger">Burger</option>
                            <option value="Meals">Meals</option>
                            <option value="Starters">Starters</option>
                            <option value="Desserts">Desserts</option>
                            <option value="Drinks">Drinks</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <button type="submit"
                        className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition">
                        Add Food
                    </button>
                </form>
            </div>
        </div>

    );

}

export default AddFood;
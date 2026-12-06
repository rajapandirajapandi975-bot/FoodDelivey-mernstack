import { useState } from 'react'
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function RestaurantRegister() {
      const navigate=useNavigate();
      const [restaurant,setRestaurant]=useState({
        restaurantName:"",
        ownerName:"",
        email:"",
        password:"",
        phone:"",
        address:""
      });

    function handlechange(e) {
    setRestaurant({
        ...restaurant,
        [e.target.name]: e.target.value
    });
}
    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await API.post("/api/auth/restaurants/restaurantregister", restaurant );
        if (response.data.success === true) {
            alert("Restaurant registration successful");
            navigate("/restaurantlogin");
        }
    } catch (error) {
        console.log(error.response.data || error.message);
        alert(error.response.data.message ||"Restaurant registration failed");
    }
  }

 return (
        <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-orange-200 flex items-center justify-center p-6">
            <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="bg-orange-500 text-white text-center py-7">
                    <h1 className="text-3xl font-extrabold tracking-widest"> FOODLY </h1>
                    <p className="text-orange-100 mt-2">
                        Bring your restaurant to the world!
                    </p>
                </div>

                <div className="p-8">
                    <h2 className="text-2xl font-bold text-gray-800 text-center"> Restaurant Registration </h2>
                    <p className="text-gray-500 text-center mt-2 mb-7">
                        Register your restaurant with Foodly
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">   Restaurant Name  </label>
                            <input type="text"  placeholder="Enter restaurant name" name="restaurantName" value={restaurant.restaurantName} onChange={handlechange} required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition duration-300"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-2"> Owner Name </label>
                            <input type="text" placeholder="Enter owner name" name="ownerName" value={restaurant.ownerName} onChange={handlechange} required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition duration-300"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-2"> Email </label>
                            <input type="email" placeholder="Enter email address" name="email"  value={restaurant.email} onChange={handlechange} required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition duration-300"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-2"> Password </label>
                            <input type="password" placeholder="Enter password"  name="password" value={restaurant.password} onChange={handlechange}  required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition duration-300"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-2"> Phone Number </label>
                            <input type="tel" placeholder="Enter phone number" name="phone" value={restaurant.phone} onChange={handlechange} required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition duration-300"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-2"> Restaurant Address </label>
                            <input type="text" placeholder="Enter restaurant address" name="address" value={restaurant.address} onChange={handlechange} required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition duration-300"
                            />
                        </div>

                        <button type="submit" className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold text-lg shadow-md hover:bg-orange-600 hover:shadow-xl hover:-translate-y-1 transition duration-300" >
                            Register Restaurant
                        </button>

                    </form>

                    <p className="text-center text-gray-600 mt-7">
                        Already registered?
                        <span onClick={() => navigate("/restaurantlogin")}
                            className="text-orange-600 font-bold ml-2 cursor-pointer hover:text-orange-800 hover:underline"
                        >
                            Login
                        </span>
                    </p>
                </div>

                <div className="bg-gray-100 text-center py-4">
                    <p className="text-sm text-gray-500">
                        © 2026 Foodly. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
 )
}
export default RestaurantRegister;
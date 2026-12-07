import { useState } from 'react';
import { useNavigate, useLocation } from "react-router-dom";
import API from "../../components/api";
import {jwtDecode} from "jwt-decode";

function RestaurantLogin() {
    const navigate = useNavigate();
    const location = useLocation();
    const registerdata = location.state;
    const [formdata, setFormdata] = useState({
        email: "",
        password: ""
    });

    const handlechange = (e) => {
    setFormdata({
        ...formdata,
        [e.target.name]: e.target.value
    });
};
    const print = async (e) => {
        e.preventDefault(); 
   try {
        const response = await API.post("/api/auth/restaurants/restaurantlogin",formdata);

               if (response.data.success === true) {
                    const decoded = jwtDecode(response.data.token);
                    localStorage.removeItem("adminToken");
                    localStorage.removeItem("customerToken");
                    localStorage.removeItem("restaurantToken");
                    if(decoded.role==="restaurant"){
                    localStorage.setItem("restaurantToken", response.data.token);
                    alert("Restaurant login successful");
                    navigate("/restaurant/restaurantdashboard", {state: response.data.restaurant});
                    }else if(decoded.role==="admin"){
                    localStorage.setItem("adminToken", response.data.token);
                    alert("Admin login successful");
                    navigate("/admin/dashboard",{state: response.data.restaurant})
                    }else{
                        alert("Invalid Role")
                    }
                }
    }catch(error) {
               console.log(error.response.data);
               alert( error.response.data.message || "Invalid username or password");
           }
    };
  
    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-orange-200 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="bg-orange-500 text-white text-center py-8 px-6">
                    <h1 className="text-3xl font-extrabold tracking-widest"> FOODLY  </h1>
                    <p className="text-orange-100 mt-2">
                        Restaurant Partner Login
                    </p>
                </div>

                <div className="p-8">
                    <h2 className="text-2xl font-bold text-gray-800 text-center"> Welcome Back! </h2>
                    <p className="text-gray-500 text-center mt-2 mb-8"> Manage your restaurant with Foodly </p>

                    <form onSubmit={print} className="space-y-6">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2"> Restaurant Email </label>
                            <input placeholder="Enter restaurant email" required type="email" name="email" value={formdata.email} onChange={handlechange}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition duration-300" />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-2"> Password </label>
                            <input placeholder="Enter password" required type="password" name="password" value={formdata.password} onChange={handlechange} 
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition duration-300" />
                        </div>

                        <button type="submit"
                            className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold text-lg shadow-md hover:bg-orange-600 hover:shadow-xl hover:-translate-y-1 transition duration-300" >
                            Login to Dashboard
                        </button>
                    </form>
                    <p className="text-center text-gray-600 mt-7">
                        Don't have a restaurant account?
                        <span onClick={() => navigate("/restaurantregister")}
                            className="text-orange-600 font-bold ml-2 cursor-pointer hover:text-orange-800 hover:underline">
                            Register Now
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
    );
}

export default RestaurantLogin;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";
import {jwtDecode} from "jwt-decode";

function Login() {
    const navigate = useNavigate();
    const [logindata, setLogindata] = useState({
        email: "",
        password: ""
    });
    function handlechange(e) {
        setLogindata({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }
    const handlesubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await API.post("/api/auth/customers/login",logindata);
            if (response.data.success === true) {
                 const decoded=jwtDecode(response.data.token);
                 localStorage.removeItem("adminToken");
                 localStorage.removeItem("customerToken");
                 localStorage.removeItem("restaurantToken");
                 if(decoded.role==="customer"){
                    localStorage.setItem("customerToken", response.data.token);
                    alert("Customer login successful");
                    navigate("/customer/customerDashboard", {state: response.data.user});
                 }else if(decoded.role==="admin"){
                    localStorage.setItem("adminToken", response.data.token);
                    alert("Admin Login Success");
                    navigate("/admin/dashboard",{state: response.data.user})
                 }else{
                    console.log("Invalid Role")
                 }
                 console.log(decoded);
            }
        } catch (error) {
            console.log(error.response?.data);
            alert("Login failed");
        }
    };

     return (
        <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-orange-200 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="bg-orange-500 text-white text-center py-8 px-6">
                    <h1 className="text-3xl font-extrabold tracking-widest"> FOODLY </h1>
                    <p className="text-orange-100 mt-2">
                        Your favourite food is waiting!
                    </p>
                </div>
                <div className="p-8">
                    <h2 className="text-2xl font-bold text-gray-800 text-center"> Welcome Back! </h2>
                    <p className="text-gray-500 text-center mt-2 mb-8">
                        Login to continue your delicious journey.
                    </p>

                    <form onSubmit={handlesubmit} className="space-y-6">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2"> Email Address </label>
                            <input type="email" name="email" placeholder="Enter your email" value={logindata.email} onChange={handlechange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition duration-300" />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-2"> Password </label>
                            <input type="password" name="password" placeholder="Enter your password" value={logindata.password} onChange={handlechange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition duration-300" />
                        </div>

                        <button type="submit" className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold text-lg shadow-md hover:bg-orange-600 hover:shadow-xl hover:-translate-y-1 transition duration-300" >
                            Login
                        </button>

                    </form>
                    <p className="text-center text-gray-600 mt-7">
                        Don't have an account?
                        <span onClick={() => navigate("/register")} className="text-orange-600 font-bold ml-2 cursor-pointer hover:text-orange-800 hover:underline" >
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

export default Login;

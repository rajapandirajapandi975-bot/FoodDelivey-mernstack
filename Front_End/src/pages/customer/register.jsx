import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function Register() {
    const navigate = useNavigate();

    const [formdata, setFormdata] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        address: ""
    });

    function handlechange(e) {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        });
    }

    const handlesubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await API.post("/api/auth/customers/register",formdata);
            if (response.data.success === true) {
                alert("Customer registration successful");
                navigate("/login");
            }
        } catch (error) {
            console.log(error.response?.data);
            alert(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    };
   return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-orange-50 to-yellow-100 flex items-center justify-center p-6">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-orange-500 text-white text-center py-7 px-6">
                <h1 className="text-3xl font-bold tracking-wide"> FOODLY </h1>

                <p className="text-orange-100 mt-2">
                    Delicious food, delivered to your door
                </p>

            </div>
            <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-800 text-center"> Create Account </h2>

                <p className="text-gray-500 text-center mt-2 mb-7">
                    Register to start ordering your favourite food!
                </p>

                <form onSubmit={handlesubmit} className="space-y-5">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2"> Name </label>
                        <input  type="text" name="name" placeholder="Enter your name" value={formdata.name} onChange={handlechange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition" />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-2"> Email </label>
                        <input type="email" name="email" placeholder="Enter your email" value={formdata.email} onChange={handlechange} required  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition" />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-2"> Password </label>
                        <input type="password" name="password" placeholder="Enter your password" value={formdata.password} onChange={handlechange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition" />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-2"> Phone Number </label>
                        <input type="tel" name="phone" placeholder="Enter your phone number" value={formdata.phone} onChange={handlechange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition" />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-2"> Address </label>
                        <input type="text" name="address" placeholder="Enter your address" value={formdata.address} onChange={handlechange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition"/>
                    </div>

                    <button type="submit" className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold text-lg shadow-md hover:bg-orange-600 hover:shadow-lg hover:-translate-y-1 transition duration-300">
                        Create Account
                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Already have an account?
                    <span onClick={() => navigate("/login")}
                        className="text-orange-600 font-bold ml-2 cursor-pointer hover:text-orange-800 hover:underline" >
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
);
}

export default Register;
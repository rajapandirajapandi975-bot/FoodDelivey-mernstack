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
                    navigate("/restaurantdashboard", {state: response.data.restaurant});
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
        <>
            <div>
                <form onSubmit={print}>
                    <label>Restaurant Email</label>
                    <input placeholder="Enter Restaurant Email" required type="email" name="email"  value={formdata.email} onChange={handlechange}/>
                    <br /><br />

                    <label>Password</label>
                    <input placeholder="Enter Password" required type="password" name="password" value={formdata.password} onChange={handlechange}/>
                    <br /><br />

                    <button type="submit">Login</button>
                </form>
            </div>
        </>
    );
}

export default RestaurantLogin;
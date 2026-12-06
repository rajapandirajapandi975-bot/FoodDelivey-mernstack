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
        <div>
            <h2>Customer Login</h2>
            <form onSubmit={handlesubmit}>

                <label>Email</label>
                <input type="email" name="email" placeholder="Enter your email" value={logindata.email} onChange={handlechange} required/>
                <br /><br />

                <label>Password</label>
                <input type="password" name="password" placeholder="Enter your password" value={logindata.password} onChange={handlechange} required/>
                <br /><br />

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;

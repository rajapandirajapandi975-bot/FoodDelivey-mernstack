import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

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
            const response = await API.post("/api/customers/login",logindata);
            if (response.data.success === true) {
                alert("Customer login successful");
                 localStorage.setItem("token", response.data.token);
                navigate("/dashboard", {state: response.data.user
                });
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

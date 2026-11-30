import { useState } from 'react';
import { useNavigate, useLocation } from "react-router-dom";

function RestaurantLogin() {
    const navigate = useNavigate();
    const location = useLocation();
    const registerdata = location.state;
    const [formdata, setFormdata] = useState({
        user: "",
        pass: ""
    });

    const print = (e) => {
        e.preventDefault();
        console.log("Register data", registerdata);
        console.log("Login data", formdata);
        if (registerdata && formdata.user=== registerdata.name&& formdata.pass === registerdata.password) 
          {
            console.log("Login Success");
            alert("Restaurant Login Successful");
            navigate("/dashboard", { state: formdata });
        } else {
            console.log("Invalid credentials");
            alert("Invalid username or password");
        }
    };

    function handlechange(e) {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        });
    }
    return (
        <>
            <div>
                <form onSubmit={print}>
                    <label>Restaurant Name</label>
                    <input placeholder="Enter Restaurant Name" required type="text" name="user"  value={formdata.user} onChange={handlechange}
                    />
                    <br /><br />

                    <label>Password</label>
                    <input placeholder="Enter Password" required type="password" name="pass" value={formdata.pass} onChange={handlechange}
                    />
                    <br /><br />

                    <button type="submit">Login</button>
                </form>
            </div>
        </>
    );
}

export default RestaurantLogin;
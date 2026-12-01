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
            const response = await API.post(
                "/api/customers/register",
                formdata
            );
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
        <div>
            <h2>Customer Registration</h2>

            <form onSubmit={handlesubmit}>

                <input type="text" name="name" placeholder="Enter your name" value={formdata.name} onChange={handlechange} required/>
                <br /><br />

                <input type="email" name="email" placeholder="Enter your email" value={formdata.email} onChange={handlechange} required/>
                <br /><br />

                <input type="password" name="password" placeholder="Enter your password" value={formdata.password} onChange={handlechange} required/>
                <br /><br />

                <input type="tel" name="phone" placeholder="Enter your phone number" value={formdata.phone} onChange={handlechange} required/>
                <br /><br />

                <input type="text" name="address" placeholder="Enter your address" value={formdata.address} onChange={handlechange} required/>
                <br /><br />

                <button type="submit">
                    Register
                </button>

            </form>

        </div>
    );
}

export default Register;
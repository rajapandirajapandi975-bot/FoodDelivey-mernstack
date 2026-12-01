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

                <input type="text" name="name" placeholder="Enter your name" value={formdata.name} onChange={handlechange} required
                />
                <br /><br />

                <input type="email" name="email" placeholder="Enter your email" value={formdata.email} onChange={handlechange} required
                />
                <br /><br />

                <input type="password" name="password" placeholder="Enter your password" value={formdata.password} onChange={handlechange} required
                />
                <br /><br />

                <input type="tel" name="phone" placeholder="Enter your phone number" value={formdata.phone} onChange={handlechange} required
                />
                <br /><br />

                <input type="text" name="address" placeholder="Enter your address" value={formdata.address} onChange={handlechange} required
                />
                <br /><br />

                <button type="submit">
                    Register
                </button>

            </form>

        </div>
    );
}

export default Register;




{/*import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate=useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");


  function handleSubmit(e) {
    e.preventDefault();
    const data = {
        name: name,
        email: email,
        password: password,
        phone: phone
    };

    console.log(data);
     alert("Registration successful");

    navigate("/login", { state: data })
   
  }

  return (
    <div>
      <h2>Customer Registration</h2>

      <form onSubmit={handleSubmit}>

        <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)}/>
        <br /><br />

        <input type="email" placeholder="Enter you email" value={email} onChange={(e) => setEmail(e.target.value)}/>
        <br /><br />

        <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}/>
        <br /><br />

        <input type="tel" placeholder="Enter your phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <br /><br />

        <button type="submit">Register</button>

      </form>
    </div>
  );
}

export default Register;
*/}
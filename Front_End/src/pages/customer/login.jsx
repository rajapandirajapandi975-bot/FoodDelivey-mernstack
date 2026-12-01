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

            const response = await API.post(
                "/api/customers/login",
                logindata
            );

            if (response.data.success === true) {

                alert("Customer login successful");

                navigate("/dashboard", {
                    state: response.data.user
                });

            }

        } catch (error) {

            console.log(error.response?.data);

            alert(
                error.response?.data?.message || "Login failed"
            );

        }
    };

    return (
        <div>

            <h2>Customer Login</h2>

            <form onSubmit={handlesubmit}>

                <label>Email</label>
                <input type="email" name="email" placeholder="Enter your email" value={logindata.email} onChange={handlechange} required
                />
                <br /><br />

                <label>Password</label>
                <input type="password" name="password" placeholder="Enter your password" value={logindata.password} onChange={handlechange} required
                />
                <br /><br />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
}

export default Login;





{/*import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import axios from "axios";
function Login() {
    const navigate=useNavigate();
    const location = useLocation();
    const registerdata = location.state;
    const[formdata,setFormdata]=useState({email:"",pass:""})

    const print = (e)=>{
        e.preventDefault();
        console.log("Register data",registerdata)
        console.log("Login data",formdata)
        if( registerdata && formdata.email===registerdata.email && formdata.pass===registerdata.password){
            console.log("Login Success")
            navigate("/dashboard",{state:formdata})
        }else{
            console.log("Invalid credentials.")
            alert("Invalid email or password")
        }
    }

function handlechange(e){
    setFormdata({
      ...formdata,
      [e.target.name]:e.target.value})
}
  return (
    <>
   <div>
    <form onSubmit={print}>
        <label>Email </label>
        <input placeholder="Enter Email" required type="email" name="email" value={formdata.email} onChange={handlechange} />
        <br></br>

        <label>Password </label>
        <input placeholder="Enter Password" required type="password" name="pass" value={formdata.pass} onChange={handlechange} />
        <br></br>

        <button type="submit">Submit</button>
    </form>
    </div>
  </>
  );
}
export default Login;*/}
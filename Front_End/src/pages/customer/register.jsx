import { useState } from "react";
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
import { useState } from 'react'
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
function RestaurantRegister() {
      const navigate=useNavigate();
      const [restaurant,setRestaurant]=useState({
        name:"",
        ownername:"",
        email:"",
        password:"",
        address:""
      });

    function handlechange(e) {
    setRestaurant({
        ...restaurant,
        [e.target.name]: e.target.value
    });
}

  function handleSubmit(e) {
    e.preventDefault();
     const data = restaurant;
     console.log(data)
     alert("Registration successful");
     navigate("/restaurantLogin", { state: data })
}

  return (
    <div>
    
      <form onSubmit={handleSubmit}>

        <input type="text" placeholder="Enter a Restaurant Name" name="name" value={restaurant.name} onChange={handlechange}/>
        <br /><br />

        <input type="text" placeholder="Enter a Owner Name" name="ownername" value={restaurant.ownername} onChange={handlechange}/>
        <br /><br />

        <input type="email" placeholder="Enter a Email"  name="email" value={restaurant.email} onChange={handlechange}/>
        <br /><br />

        <input type="password" placeholder="Enter a password" name="password" value={restaurant.password} onChange={handlechange}/>
        <br /><br />

        <input type="text" placeholder="Enter a Address" name="address" value={restaurant.address} onChange={handlechange} />
        <br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
export default RestaurantRegister;
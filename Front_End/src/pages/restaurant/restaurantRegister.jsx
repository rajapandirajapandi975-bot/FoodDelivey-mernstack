import { useState } from 'react'
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function RestaurantRegister() {
      const navigate=useNavigate();
      const [restaurant,setRestaurant]=useState({
        restaurantName:"",
        ownerName:"",
        email:"",
        password:"",
        phone:"",
        address:""
      });

    function handlechange(e) {
    setRestaurant({
        ...restaurant,
        [e.target.name]: e.target.value
    });
}
    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await API.post(
            "/api/restaurants/register", restaurant
        );

        if (response.data.success === true) {
            alert("Restaurant registration successful");
            navigate("/restaurantlogin");
        }

    } catch (error) {
        console.log(error.response.data || error.message);
        alert(error.response.data.message ||"Restaurant registration failed");
    }
  }

  return (
    <div>
      <h2>Restaurant Registration</h2>
    
      <form onSubmit={handleSubmit}>

        <input type="text" placeholder="Enter a Restaurant Name" name="restaurantName" value={restaurant.restaurantName} onChange={handlechange}/>
        <br /><br />

        <input type="text" placeholder="Enter a Owner Name" name="ownerName" value={restaurant.ownerName} onChange={handlechange}/>
        <br /><br />

        <input type="email" placeholder="Enter a Email"  name="email" value={restaurant.email} onChange={handlechange}/>
        <br /><br />

        <input type="password" placeholder="Enter a password" name="password" value={restaurant.password} onChange={handlechange}/>
        <br /><br />

        <input type="tel" placeholder="Enter a Phone number" name="phone" value={restaurant.phone} onChange={handlechange}/>
        <br /><br />

        <input type="text" placeholder="Enter a Address" name="address" value={restaurant.address} onChange={handlechange} />
        <br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
export default RestaurantRegister;
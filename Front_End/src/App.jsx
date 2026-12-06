import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/customer/home";
import Register from "./pages/customer/register";
import Login from "./pages/customer/login";
import Restaurants from "./pages/customer/restaurants";
import RestaurantDetails from "./pages/customer/restaurantDetails";
import FoodDetails from "./pages/customer/foodDetails";
import FlashDeals from "./pages/customer/flashDeals";
import CustomMeal from "./pages/customer/customMeal";
import Preferences from "./pages/customer/preferences";
import Cart from "./pages/customer/cart";
import Checkout from "./pages/customer/checkout";
import MyOrders from "./pages/customer/myOrders";
import Profile from "./pages/customer/profile";
import CustomerDashboard from './pages/customer/customerDashboard'
import Customerlayout from './pages/customer/customerlayout'

import RestaurantRegister from "./pages/restaurant/restaurantRegister"
import RestaurantLogin from "./pages/restaurant/restaurantLogin";
import RestaurantDashboard from './pages/restaurant/restaurantDashboard'
import ManageFood from "./pages/restaurant/manageFood";
import AddFood from "./pages/restaurant/addFood";
import CustomRequests from "./pages/restaurant/customRequests";
import ManageOrders from "./pages/restaurant/manageOrders";
import KitchenCapacity from "./pages/restaurant/kitchenCapacity";
import ManageMeals from "./pages/restaurant/manageMeals";
import Reviews from "./pages/restaurant/reviews";
import RestaurantProfile from "./pages/restaurant/restaurantProfile";

import AdminDashboard from './pages/admin/dashboard'
import AdminCustomerDetails from './pages/admin/customerDetails'
import AdminSettings from './pages/admin/settings'
import AdminFoodDetails from './pages/admin/foodDetails'
import AdminRestaurantDetails from './pages/admin/restaurantDetails'
import AdminOrderDetails from './pages/admin/orderDetails'
import AdminReviews from './pages/admin/reviews'
import Adminlayout from './pages/admin/adminlayout'

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home/>}/>
        <Route path="/register" element={<Register/>}/>    
        <Route path="/login" element={<Login/>}/>    

        <Route path="/restaurantregister" element={<RestaurantRegister />} />
        <Route path="/restaurantlogin" element={<RestaurantLogin />} />
        <Route path="/restaurantdashboard" element={<RestaurantDashboard />} />
        <Route path="/manageFood" element={<ManageFood />} />
        <Route path="/addfood" element={<AddFood />} />
        <Route path="/customrequests" element={<CustomRequests />} />
        <Route path="/managemeals" element={<ManageMeals />} />
        <Route path="/kitchencapacity" element={<KitchenCapacity />} />
        <Route path="/manageorders" element={<ManageOrders />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/restaurantprofile" element={<RestaurantProfile />} />

        <Route path="/admin" element={<Adminlayout/>}>
            <Route path="dashboard" element={<AdminDashboard/>}/>
            <Route path="customerDetails" element={<AdminCustomerDetails/>}/>
            <Route path="settings" element={<AdminSettings/>}/>
            <Route path="foodDetails" element={<AdminFoodDetails/>}/>
            <Route path="restaurantDetails" element={<AdminRestaurantDetails/>}/>
            <Route path="orderDetails" element={<AdminOrderDetails/>}/>
            <Route path="reviews" element={<AdminReviews/>}/>
        </Route>

        <Route path="/customer" element={<Customerlayout/>}>
            <Route path="customerDashboard" element={<CustomerDashboard/>}/>
            <Route path="cart" element={<Cart/>}/>
            <Route path="checkout" element={<Checkout />}/>
            <Route path="customMeal" element={<CustomMeal/>}/>
            <Route path="flashDeals" element={<FlashDeals/>}/>
            <Route path="foodDetails" element={<FoodDetails/>}/>
            <Route path="myOrders" element={<MyOrders/>}/>
            <Route path="preferences" element={<Preferences/>}/>
            <Route path="profile" element={<Profile/>}/>    
            <Route path="restaurantDetails" element={<RestaurantDetails/>}/>    
            <Route path="restaurants" element={<Restaurants/>}/>    
        </Route>

      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App

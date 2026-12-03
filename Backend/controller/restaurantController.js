const Restaurant = require("../models/restaurant");

const getrestaurants=async(req,res)=>{
    try{
        const restaurants=await Restaurant.find().select("-password")
        res.status(200).json({
            success:true,
            message:"Restaurants data fetched",
            data: restaurants
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message : error.message
        })
    }
}

const getrestaurantdata=async(req,res)=>{
    try{
        const restaurantdata=await Restaurant.findById(req.restaurant.id).select("-password")
        res.status(200).json({
            success:true,
            message:"Restaurant data fetched",
            data:customerdata
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:eror.message
        })
    }
}

module.exports={getrestaurants,getrestaurantdata}

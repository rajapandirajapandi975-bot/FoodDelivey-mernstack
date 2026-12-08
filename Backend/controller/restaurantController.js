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
            data:restaurantdata
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const  updaterestaurantprofile=async(req,res,next)=>{
    try{
        const {id,restaurantName,ownerName,email,address}=req.body
        const update={}
        if(id==undefined){
            return res.status(400).json({
                success:false,
                message:"Need id to update"
            })
        }
        if(restaurantName!==undefined) update.restaurantName=restaurantName;
        if(ownerName!==undefined) update.ownerName=ownerName;
        if(email!==undefined) update.email=email;
        if(address!==undefined) update.address=address;

        if(Object.keys(update).length==0){
            return res.status(400).json({
                success:false,
                message:"No valid fields provided for update (or) No new data to update"
            })
        }
        const updatedrestaurant=await Restaurant.findByIdAndUpdate(
            id,
            update,
            {
                new:true,
                runValidators:true
            }
        ).select("-password")
        if(!updatedrestaurant){
            return res.status(404).json({
                success:false,
                message:"Restaurant not found"
            })
        }
        res.status(200).json({
            success:true,
            message:"Restaurant updated successfully",
            data:updatedrestaurant
        })
    }catch(error){
        next(error)
    }
}

module.exports={getrestaurants,getrestaurantdata,updaterestaurantprofile}

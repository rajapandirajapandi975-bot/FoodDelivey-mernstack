const Restaurant = require("../models/restaurant");

const { PutObjectCommand } = require("@aws-sdk/client-s3");
const crypto = require("crypto");
const s3 = require("../config/s3");

const { GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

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

const uploadRestaurantProfilePhoto = async (req, res,next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image"
      });
    }

    const fileExtension = req.file.mimetype.split("/")[1];
    const fileName = `profile-photos/${req.restaurant.id}/${crypto.randomUUID()}.${fileExtension}`;
    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: fileName,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    });

    await s3.send(command);
    const updatedRestaurant = await Restaurant.findByIdAndUpdate(
        req.restaurant.id,
        {
            profilePhotoKey: fileName
        },
        {
            new: true
        }
    );
    if (!updatedRestaurant) {
        return res.status(404).json({
        success: false,
        message: "Restaurant not found"
    });
}
    return res.status(200).json({
      success: true,
      message: "Restaurant Profile photo uploaded successfully",
      imageKey: fileName
    });

  } catch (error) {
    console.error("Profile photo upload error:", error);

   next(error)
  }
};

const getRestaurantProfilePhoto = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.restaurant.id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found"
      });
    }

    if (!restaurant.profilePhotoKey) {
      return res.status(404).json({
        success: false,
        message: "Profile photo not found"
      });
    }

    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: restaurant.profilePhotoKey
    });

    const imageUrl = await getSignedUrl(s3, command, {
      expiresIn: 3600
    });

    return res.status(200).json({
      success: true,
      message: "Restaurant Profile photo retrieved successfully",
      imageUrl
    });

  } catch (error) {
    console.error("Profile photo retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile photo"
    });
  }
};

const getRestaurantsForCustomers=async(req,res,next)=>{
    try{
        const restaurants =await Restaurant.find().select("-password");
        res.status(200).json({
            success:true,
            message:"Restaurants fetched successfully",
            data:restaurants
        })
    }catch(error){
        next(error)
    }
}

module.exports={getrestaurants,
    getrestaurantdata,
    updaterestaurantprofile,
    uploadRestaurantProfilePhoto,
    getRestaurantProfilePhoto,
    getRestaurantsForCustomers
}

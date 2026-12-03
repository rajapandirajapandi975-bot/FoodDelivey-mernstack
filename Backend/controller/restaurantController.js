const Restaurant = require("../models/restaurant");
const bcrypt=require("bcrypt")
const jwt = require("jsonwebtoken");

const registerRestaurant = async (req, res) => {
    try {
        const { restaurantName, ownerName,email, password, phone,address } = req.body;

        if ( !restaurantName || !ownerName || !email || !password || !phone || !address ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }
        const existingRestaurant = await Restaurant.findOne({ email });
        if (existingRestaurant) {
            return res.status(409).json({
                success: false,
                message: "Restaurant account already exists"
            });
        }
        const hashedpassword=await bcrypt.hash(password,10)
        const data = new Restaurant({
            restaurantName,
            ownerName, 
            email, 
            password:hashedpassword, 
            phone, 
            address
        });
        await data.save();
        return res.status(201).json({
            success: true,
            message: "Restaurant registered successfully"
        });

    } catch (error) {
        if(error.message === "Validation error"){
            return res.status(409).json({
                success:false,
                message:"Validation Error"
            })
        }
        if(error.code===11000){
            return res.status(409).json({
                success:false,
                message:"Email already exists"
            })
        }
         return res.status(500).json({
            success: false,
            message: "Restaurant registration failed",
            error: error.message
        });
    }
};

const loginRestaurant = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const restaurant = await Restaurant.findOne({ email });
        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant account not found"
            });
        }
        const validpassword=await bcrypt.compare(password,restaurant.password)
        if(!validpassword){
            return res.status(400).json({
            success: false,
            message: "Password is wrong"
        });
    }
        const token = jwt.sign({
        id: restaurant._id,
        role: "restaurant"
        },process.env.JWT_SECRET,{
        expiresIn: "1d"
        });

        return res.status(200).json({
            success: true,
            message: "Restaurant login successful",
            token:token,
            restaurant:{
                id:restaurant._id,
                restaurantName:restaurant.restaurantName,
                ownerName:restaurant.ownerName,
                email:restaurant.email,
                phone:restaurant.phone,
                address:restaurant.address
            }
        });
    } catch(error) {
         return res.status(500).json({
            success: false,
            message: "Restaurant login failed",
            error: error.message
        });
    }
}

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

module.exports = {registerRestaurant,loginRestaurant,getrestaurants};
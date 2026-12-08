const jwt=require("jsonwebtoken")
const Customer=require("../models/customer")
const Restaurant=require("../models/restaurant")

const authmiddleware=async(req,res,next)=>{
    try{
        const authheader=req.headers.authorization;
        console.log("Authorization Header:", authheader);
        if(!authheader ||!authheader.startsWith("Bearer ")){
            return res.status(400).json({
                success:false,
                message:"Access denied ,Token required"
            })
        }
        const token =authheader.split(" ")[1]
        const decoded=jwt.verify(
            token,process.env.JWT_SECRET
        )
        console.log("Decoded Role:",decoded.role);
        if(decoded.role==="customer" || decoded.role==="admin"){
        const customer=await Customer.findById(decoded.id).select("_id")
        if(!customer){
            return res.status(400).json({
                success:false,
                message:"Custmoer account not found"
            })
        }
        req.customer={
            id: customer._id,
            role:decoded.role
        }
    }else if(decoded.role==="restaurant"){
        const restaurant=await Restaurant.findById(decoded.id).select("_id");
        if(!restaurant){
            return res.status(404).json({
                success:false,
                message:"Restaurant not found"
            })
        }
        req.restaurant={
            id: restaurant._id,
            role: decoded.role
        }
    }else{
        return res.status(403).json({
            success:false,
            message:"Invalid user role"
        })
    }
    next();
    }catch(error){
        if(error.name==="TokenExpiredError" || error.name==="JsonWebTokenError"){
            return res.status(401).json({
                success:false,
                message:"Invalid or Expired Token"
            })
        }
        return res.status(500).json({
            success:false,
            message:"Authentication Failed"
        })
    }
}

module.exports=authmiddleware
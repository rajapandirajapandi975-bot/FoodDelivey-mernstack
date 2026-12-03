const Customer = require("../models/customer");

const getcustomers=async(req,res)=>{
    try{
        const customers=await Customer.find().select("-password")
        res.status(200).json({
            success:true,
            message:"Customers data fetched",
            data: customers
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message : error.message
        })
    }
}

const getcustomerdata=async(req,res)=>{
    try{
        const customerdata=await Customer.findById(req.customer.id).select("-password")
        res.status(200).json({
            success:true,
            message:"customer data fetched",
            data:customerdata
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:eror.message
        })
    }
}

module.exports={getcustomers,getcustomerdata}
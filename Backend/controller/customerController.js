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
            message:error.message
        })
    }
}

const updatecustomerprofile=async(req,res,next)=>{
    try{
        const{id,name,email,address}=req.body
        const update={}
        if(id==undefined){
            return res.status(400).json({
                success:false,
                message:"Need id to update"
            })
        }
        if(name!==undefined) update.name=name;
        if(email!==undefined) update.email=email;
        if(address!==undefined) update.address=address;

        if(Object.keys(update).length==0){
            return res.status(400).json({
                success:false,
                message:"No fields provided for update (or) No new data to update"            
            })
        }
        const updatedcustomer=await Customer.findByIdAndUpdate(
        id,
        update,
        {
            new:true,
            runValidators:true
        }
        ).select("-password")

        if(!updatedcustomer){
            return res.status(404).json({
                success:false,
                message:"Customer not found"
            })
        }
        res.status(200).json({
            success:true,
            message:"Updated Successfully",
            data:updatedcustomer
        })
    }catch(error){
        next(error)
    }
}

module.exports={getcustomers,getcustomerdata,updatecustomerprofile}
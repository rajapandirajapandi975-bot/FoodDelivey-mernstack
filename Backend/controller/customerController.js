const Customer = require("../models/customer");

const { PutObjectCommand } = require("@aws-sdk/client-s3");
const crypto=require("crypto");
const s3=require("../config/s3");

const {GetObjectCommand} =require("@aws-sdk/client-s3");
const {getSignedUrl}=require("@aws-sdk/s3-request-presigner")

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

const uploadCustomerProfilePhoto=async(req,res,next)=>{
    try{
        if(!req.file){
            return res.status(400).json({
                success:false,
                message:"Please upload an image"
            })
        }

        const fileExtension=req.file.mimetype.split("/")[1];
        const fileName=`profile-photos/${req.customer.id}/${crypto.randomUUID()}.${fileExtension}`;

        const command=new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        });

        await s3.send(command);
        const updatedCustomer=await Customer.findByIdAndUpdate(
            req.customer.id,
            {
                profilePhotoKey: fileName
            },
            {
                new : true
            }
        );
        if(!updatedCustomer){
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            })
        }
        return res.status(200).json({
            success:true,
            message: "Customer Profile photo uploaded successfully",
            imageKey: fileName
        })

    }catch(error){
        console.error("Customer Profile photo upload error:",error);
        next(error);
    }
}

const getCustomerProfilePhoto = async (req, res) => {
  try {
    const customer = await Customer.findById(req.customer.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    if (!customer.profilePhotoKey) {
      return res.status(404).json({
        success: false,
        message: "Profile photo not found"
      });
    }

    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: customer.profilePhotoKey
    });

    const imageUrl = await getSignedUrl(s3, command, {
      expiresIn: 3600
    });

    return res.status(200).json({
      success: true,
      message: "Profile photo retrieved successfully",
      imageUrl
    });

  } catch (error) {
    console.error("Customer Profile photo retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile photo"
    });
  }
};

module.exports={getcustomers,getcustomerdata,updatecustomerprofile,uploadCustomerProfilePhoto,getCustomerProfilePhoto}
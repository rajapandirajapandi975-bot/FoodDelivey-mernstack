const Customer = require("../models/customer");
const bcrypt =require("bcrypt");
const jwt=require("jsonwebtoken")

const registerCustomer = async (req, res,next) => {
    try {
        const { name, email, password, phone, address } = req.body;

        if (!name || !email || !password || !phone || !address) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const existingCustomer = await Customer.findOne({ email });
        if (existingCustomer) {
            return res.status(409).json({
                success: false,
                message: "Customer already exists"
            });
        }

        const hashedpassword=await bcrypt.hash(password,10)
        const data =new Customer({
            name,
            email,
            password:hashedpassword,
            phone,
            address
        })
        console.log(data)
        await data.save();
        res.status(200).json({
            success: true,
            message: "Customer registered successfully",
            data:data
        });

    } catch (error) {

        if(error.name==="ValidationError"){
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
        next(error)
    }
};

const loginCustomer = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }
        const customer = await Customer.findOne({ email });
        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        const validpassword=await bcrypt.compare(password,customer.password)
        if(!validpassword){
             return res.status(400).json({
                success:false,
                message : "password is wrong"
             })
        }

        const token=jwt.sign({
        id: customer._id,
        role: customer.role
    },process.env.JWT_SECRET,{
        expiresIn:"1d"
    }
)
        res.status(200).json({
            success: true,
            message: "Customer login successful",
            token:token,
            user:{
                id:customer._id,
                name:customer.name,
                email:customer.email,
                phone:customer.phone,
                address:customer.address,
                role:customer.role
            }
        });
    } catch (error) {
       next(error)
    }
};


module.exports = {registerCustomer,loginCustomer};
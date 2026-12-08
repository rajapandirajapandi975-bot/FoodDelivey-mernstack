const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        trim : true,
        minlength :[3,"Name should be more than 3 characters"],
    },
    email : {
        type : String,
        trim : true,
        lowercase : true,
        required : true,
        unique : true
    },
    password : {
        type : String,
        trim : true,
        required : true,
        minlength : [8,"password must atleast 8 characters" ]
    },
    phone : {
        type : String,
        required : true,
        minlength: [10,"Enter a valid 10-digit phone number"]
    },
    address :{
        type : String,
        trim : true,
        required : true
    },
    role :{
        type : String,
        enum:["customer","admin"],
        default :"customer"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
});

module.exports = mongoose.model("Customer", customerSchema);
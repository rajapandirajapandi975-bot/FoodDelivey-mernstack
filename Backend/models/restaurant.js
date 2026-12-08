const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
    restaurantName : {
        type : String,
        trim : true,
        required : true,
        minlength : [5,"Restaurant Name should be atleast 5 characters "]
    },
    ownerName : {
        type : String,
         trim : true,
        required : true,
        minlength : [3,"Owner Name must have more than 3 characters"]
    },
    email : {
        type : String,
        trim : true,
        required : true,
        unique : true
    },
    password : { 
        type : String,
        trim : true,
        required : true,
        minlength : [8, "Password must have more than 8 characters"]
    },
    phone : { 
        type : String,
        trim : true,
        required : true,
        minlength : [10,"Enter 10 digits"]
    },
    address : { 
        type : String,
        trim : true,
        required : true,
    },
    role:{
        type : String,
        default:"restaurant"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
});

module.exports = mongoose.model("Restaurant", restaurantSchema);
const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
    RestaurantName : String,
    ownerName : String,
    email : String,
    password : String,
    phone : Number,
    address : String
});

module.exports = mongoose.model("Restaurant", restaurantSchema);
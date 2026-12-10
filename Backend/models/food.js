const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({

    foodName: {
        type: String,
        trim: true,
        required: true,
        minlength: [3, "Food name must have at least 3 characters"]
    },

    description: {
        type: String,
        trim: true,
        required: true
    },

    price: {
        type: Number,
        required: true,
        min: [1, "Price must be greater than zero"]
    },

    category: {
        type: String,
        required: true,
        trim: true
    },

    image: {
        type: String,
        default: null
    },

    restaurantId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Restaurant",
        required: true
    },

    availability: {
        type: Boolean,
        default: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Food", foodSchema);
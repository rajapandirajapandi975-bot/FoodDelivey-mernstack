const Food = require("../models/food");

// Add Food
const addFood = async (req, res, next) => {
    try {

        const { foodName, description, price, category } = req.body;

        if (!foodName || !description || !price || !category) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const food = new Food({
            foodName,
            description,
            price,
            category,
            restaurantId: req.restaurant.id
        });

        await food.save();

        res.status(201).json({
            success: true,
            message: "Food added successfully",
            data: food
        });

    } catch (error) {
        next(error);
    }
};


// Get Restaurant Foods
const getRestaurantFoods = async (req, res, next) => {
    try {

        const foods = await Food.find({
            restaurantId: req.restaurant.id
        });

        res.status(200).json({
            success: true,
            message: "Restaurant foods fetched successfully",
            data: foods
        });

    } catch (error) {
        next(error);
    }
};


// Get Foods for Customers
const getFoodsForCustomers = async (req, res, next) => {
    try {

        const { restaurantId } = req.params;

        const foods = await Food.find({
            restaurantId: restaurantId,
            availability: true
        });

        res.status(200).json({
            success: true,
            message: "Foods fetched successfully",
            data: foods
        });

    } catch (error) {
        next(error);
    }
};


// Update Food
const updateFood = async (req, res, next) => {
    try {

        const { id } = req.params;

        const { foodName, description, price, category, availability } = req.body;

        const update = {};

        if (foodName !== undefined) update.foodName = foodName;
        if (description !== undefined) update.description = description;
        if (price !== undefined) update.price = price;
        if (category !== undefined) update.category = category;
        if (availability !== undefined) update.availability = availability;

        if (Object.keys(update).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No fields provided for update"
            });
        }

        const updatedFood = await Food.findOneAndUpdate(
            {
                _id: id,
                restaurantId: req.restaurant.id
            },
            update,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedFood) {
            return res.status(404).json({
                success: false,
                message: "Food not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Food updated successfully",
            data: updatedFood
        });

    } catch (error) {
        next(error);
    }
};


// Delete Food
const deleteFood = async (req, res, next) => {
    try {

        const { id } = req.params;

        const deletedFood = await Food.findOneAndDelete({
            _id: id,
            restaurantId: req.restaurant.id
        });

        if (!deletedFood) {
            return res.status(404).json({
                success: false,
                message: "Food not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Food deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    addFood,
    getRestaurantFoods,
    getFoodsForCustomers,
    updateFood,
    deleteFood
};
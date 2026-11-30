const Restaurant = require("../models/restaurant");

const registerRestaurant = async (req, res) => {
    try {
        const { restaurantName, ownerName,email, password, phone,address } = req.body;

        if ( !restaurantName || !ownerName || !email || !password || !phone || !address ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const existingRestaurant = await Restaurant.findOne({ email });

        if (existingRestaurant) {
            return res.status(409).json({
                success: false,
                message: "Restaurant account already exists"
            });
        }

        const data = new Restaurant({ restaurantName, ownerName, email, password, phone, address });

        await data.save();

        res.status(201).json({
            success: true,
            message: "Restaurant registered successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Restaurant registration failed",
            error: error.message
        });
    }
};

const loginRestaurant = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const restaurant = await Restaurant.findOne({ email });

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant account not found"
            });
        }

        if (restaurant.password !== password) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        res.status(200).json({
            success: true,
            message: "Restaurant login successful"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Restaurant login failed",
            error: error.message
        });
    }
};

module.exports = {
    registerRestaurant,
    loginRestaurant
};
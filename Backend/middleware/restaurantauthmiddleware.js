const jwt = require("jsonwebtoken");
const Restaurant = require("../models/restaurant");

const restaurantAuthMiddleware = async (req, res, next) => {
    try {
        const authheader = req.headers.authorization;
        if (!authheader || !authheader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. Token required"
            });
        }
        const token = authheader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const restaurant = await Restaurant.findById(decoded.id).select("_id");
        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant account not found"
            });
        }
        req.user = {
            id: restaurant._id,
            role: decoded.role
        };
        next();
    } catch (error) {
        console.log("RESTAURANT AUTH ERROR:", error);
        if ( error.name === "TokenExpiredError" || error.name === "JsonWebTokenError" ) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            });
        }
        return res.status(500).json({
            success: false,
            message: "Authentication failed"
        });
    }
};

module.exports = restaurantAuthMiddleware;
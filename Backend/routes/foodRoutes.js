const express = require("express");
const router = express.Router();

const {
    addFood,
    getRestaurantFoods,
    getFoodsForCustomers,
    updateFood,
    deleteFood
} = require("../controller/foodController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");


// Restaurant adds food
router.post("/addfood",
    authmiddleware,
    authorizedrole("restaurant"),
    addFood
);


// Restaurant views its own foods
router.get("/getrestaurantfoods",
    authmiddleware,
    authorizedrole("restaurant"),
    getRestaurantFoods
);


// Customer views available foods of a restaurant
router.get("/getfoods/:restaurantId",
    authmiddleware,
    authorizedrole("customer"),
    getFoodsForCustomers
);


// Restaurant updates its own food
router.patch("/updatefood/:id",
    authmiddleware,
    authorizedrole("restaurant"),
    updateFood
);


// Restaurant deletes its own food
router.delete("/deletefood/:id",
    authmiddleware,
    authorizedrole("restaurant"),
    deleteFood
);


module.exports = router;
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

router.post("/addfood",
    authmiddleware,
    authorizedrole("restaurant"),
    addFood
);

router.get("/getrestaurantfoods",
    authmiddleware,
    authorizedrole("restaurant"),
    getRestaurantFoods
);

router.get("/getfoods/:restaurantId",
    authmiddleware,
    authorizedrole("customer"),
    getFoodsForCustomers
);

router.patch("/updatefood/:id",
    authmiddleware,
    authorizedrole("restaurant"),
    updateFood
);

router.delete("/deletefood/:id",
    authmiddleware,
    authorizedrole("restaurant"),
    deleteFood
);


module.exports = router;
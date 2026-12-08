const express = require("express");
const router = express.Router();

const {getrestaurants,getrestaurantdata, updaterestaurantprofile} = require("../controller/restaurantController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.get("/getrestaurants",
    authmiddleware,
    authorizedrole("admin"),
    getrestaurants)

router.get("/getrestaurantdata",
    authmiddleware,
    authorizedrole("restaurant"),
    getrestaurantdata
)

router.patch("/updaterestaurant",
    authmiddleware,
    authorizedrole("admin"),
    updaterestaurantprofile
)
module.exports = router;
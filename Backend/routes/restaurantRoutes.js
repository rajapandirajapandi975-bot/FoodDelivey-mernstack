const express = require("express");
const router = express.Router();

const {getrestaurants,getrestaurantdata} = require("../controller/restaurantController");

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

module.exports = router;
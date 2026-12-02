const express = require("express");
const router = express.Router();

const {
    registerRestaurant,
    loginRestaurant,
    getrestaurants
} = require("../controller/restaurantController");

router.post("/register", registerRestaurant);
router.post("/login", loginRestaurant);
router.get("/getrestaurants",getrestaurants)

module.exports = router;
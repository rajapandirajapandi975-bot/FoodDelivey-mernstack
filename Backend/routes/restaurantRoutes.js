const express = require("express");
const router = express.Router();

const {
    registerRestaurant,
    loginRestaurant,
    getrestaurants
} = require("../controller/restaurantController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register", registerRestaurant);
router.post("/login", loginRestaurant);
router.get("/getrestaurants",
    authmiddleware,
    authorizedrole("restaurant"),
    getrestaurants)

module.exports = router;
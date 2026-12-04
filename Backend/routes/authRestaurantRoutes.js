const express = require("express");
const router = express.Router();

const {registerRestaurant, loginRestaurant} = require("../controller/authRestaurantController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/restaurantregister", registerRestaurant);
router.post("/restaurantlogin", loginRestaurant);

module.exports = router;
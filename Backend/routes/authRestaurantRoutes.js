const express = require("express");
const router = express.Router();

const {registerRestaurant, loginRestaurant,} = require("../controller/authRestaurantController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register", registerRestaurant);
router.post("/login", loginRestaurant);

module.exports = router;
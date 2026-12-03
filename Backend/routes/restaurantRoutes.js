const express = require("express");
const router = express.Router();

const {getrestaurants} = require("../controller/restaurantController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.get("/getrestaurants",
    authmiddleware,
    authorizedrole("restaurant"),
    getrestaurants)

module.exports = router;
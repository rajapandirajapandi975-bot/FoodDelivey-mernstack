const express = require("express");
const router = express.Router();

const {getcustomers} = require("../controller/customerController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");


router.get("/getcustomers",
    authmiddleware,
    authorizedrole("customer"),
    getcustomers);

module.exports = router;
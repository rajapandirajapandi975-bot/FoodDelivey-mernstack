const express = require("express");
const router = express.Router();

const {getcustomers,getcustomerdata} = require("../controller/customerController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");


router.get("/getcustomers",
    authmiddleware,
    authorizedrole("admin"),
    getcustomers);

router.get("/getcustomerdata",
    authmiddleware,
    getcustomerdata
)

module.exports = router;
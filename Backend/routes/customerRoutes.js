const express = require("express");
const router = express.Router();

const {getcustomers,getcustomerdata, updatecustomerprofile} = require("../controller/customerController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");


router.get("/getcustomers",
    authmiddleware,
    authorizedrole("admin"),
    getcustomers);

router.get("/getcustomerdata",
    authmiddleware,
    authorizedrole("customer"),
    getcustomerdata
)
router.patch("/updatecustomer",
    authmiddleware,
    authorizedrole("admin"),
    updatecustomerprofile
)

module.exports = router;
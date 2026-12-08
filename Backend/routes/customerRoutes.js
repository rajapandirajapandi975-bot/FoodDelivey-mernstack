const express = require("express");
const router = express.Router();

const {getcustomers,getcustomerdata, updatecustomerprofile, uploadCustomerProfilePhoto, getCustomerProfilePhoto} = require("../controller/customerController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload=require("../middleware/uploadmiddleware")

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

router.post("/customerupload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadCustomerProfilePhoto
);

router.get("/getcustomer-profile-photo",
    authmiddleware,
    getCustomerProfilePhoto
)

module.exports = router;
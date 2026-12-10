const express = require("express");
const router = express.Router();

const {getrestaurants,
    getrestaurantdata, 
    updaterestaurantprofile, 
    uploadRestaurantProfilePhoto, 
    getRestaurantProfilePhoto, 
    getRestaurantsForCustomers} = require("../controller/restaurantController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");

router.get("/getrestaurants",
    authmiddleware,
    authorizedrole("admin"),
    getrestaurants)

router.get("/getrestaurantdata",
    authmiddleware,
    authorizedrole("restaurant"),
    getrestaurantdata
)

router.patch("/updaterestaurant",
    authmiddleware,
    authorizedrole("admin"),
    updaterestaurantprofile
)

router.post("/restaurantupload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadRestaurantProfilePhoto
);

router.get("/getrestaurant-profile-photo",
    authmiddleware,
    getRestaurantProfilePhoto
);

router.get("/getrestaurantsforcustomers",
    authmiddleware,
    authorizedrole("customer"),
    getRestaurantsForCustomers
)

module.exports = router;
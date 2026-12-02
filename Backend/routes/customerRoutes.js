const express = require("express");
const router = express.Router();

const {
    registerCustomer,
    loginCustomer,
    getcustomers
} = require("../controller/customerController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register", registerCustomer);
router.post("/login", loginCustomer);
router.get("/getcustomers",
    authmiddleware,
    authorizedrole("customer"),
    getcustomers);

module.exports = router;
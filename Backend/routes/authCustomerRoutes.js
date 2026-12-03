const express = require("express");
const router = express.Router();

const { registerCustomer, loginCustomer,} = require("../controller/authCustomerController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register", registerCustomer);
router.post("/login", loginCustomer);

module.exports = router;
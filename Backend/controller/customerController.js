const Customer = require("../models/customer");
const registerCustomer = async (req, res) => {
    try {
        const { name, email, password, phone, address } = req.body;

        if (!name || !email || !password || !phone || !address) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const existingCustomer = await Customer.findOne({ email });
        if (existingCustomer) {
            return res.status(409).json({
                success: false,
                message: "Customer already exists"
            });
        }

        const data = new Customer({
            name,
            email,
            password,
            phone,
            address
        });

        await data.save();

        res.status(201).json({
            success: true,
            message: "Customer registered successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Customer registration failed",
            error: error.message
        });
    }
};

const loginCustomer = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const customer = await Customer.findOne({ email });

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        if (customer.password !== password) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer login successful"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Login failed",
            error: error.message
        });
    }
};

module.exports = {
    registerCustomer,
    loginCustomer
};
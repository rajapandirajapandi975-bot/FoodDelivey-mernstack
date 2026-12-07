const authorizedrole = (...allowedRoles) => {
    return (req, res, next) => {

        const authenticatedUser = req.customer || req.restaurant;
        if (!authenticatedUser) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }
        
        if (!allowedRoles.includes(authenticatedUser.role)) {
            return res.status(403).json({
                success: false,
                message: "You don't have permission to access this resource"
            });
        }
        next();
    };
};

module.exports = authorizedrole;
 
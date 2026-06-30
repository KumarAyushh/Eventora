
const validate = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: result.error.issues,
            });
        }

        // Replace req.body with the validated/sanitized data
        req.body = result.data;

        next();
    };
};

module.exports = validate;
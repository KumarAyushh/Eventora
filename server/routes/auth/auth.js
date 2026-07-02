const express = require("express");
const {registerUser, verifyOtp, loginUser} = require("../../controllers/authControllers/authController");
const router = express.Router();
const validate = require("../../middleware/validate");
const {registerSchema, otpSchema, loginSchema} = require("../../validations/authValidation");


//Register route
router.post("/register", validate(registerSchema), registerUser);
router.post("/verify-otp", validate(otpSchema), verifyOtp);
router.post("/login", validate(loginSchema), loginUser);

module.exports = router;
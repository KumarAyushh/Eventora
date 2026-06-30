const bcrypt = require("bcryptjs");
const User = require("../../models/User");
const Otp = require("../../models/Otp");
const generateOtp = require("../../services/generateOtp");
const sendOtpEmail = require("../../services/emailService");


//Register user
const registerUser = async(req, res) => {
    try{
        const {name, email, password} = req.body;

        //check if the user already exists
        const existingUser = await User.findOne({email});

        if(existingUser && existingUser.isVerified) {
            return res.status(409).json({
                success: false,
                message: "User already exists",
            })
        }

        //Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        //Generate OTP
        const otp = await generateOtp();

        //Delete any existing OTP for the user before creating a new one
        await Otp.deleteMany({email, action: "account_verification"});

        //Hash the OTP before storing it in the database
        const hashedOtp = await bcrypt.hash(otp, 10);

        //Store the hashed OTP and user details in the database
        await Otp.create({
            email,
            otp: hashedOtp,
            action: "account_verification",
        });

        //Create the user in the database with isVerified set to false
        await User.create({
            name,
            email,
            password: hashedPassword,
            isVerified: false,
        });

        //Send the OTP to the user's email
        await sendOtpEmail(email, otp);

        //Respond with a success message
        res.status(201).json({
            success: true,
            message: "OTP sent successfully. Please verify your email to complete registration."
        });
    } catch(error){
        console.error("registerUser error:", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
    
};


//verify otp
const verifyOtp = async(req, res) => {
    try {
        const {email, otp} = req.body;

        const storedOtp = await Otp.findOne({ email, action: "account_verification" });

        if (!storedOtp) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired OTP",
            });
        }

        const isMatch = await bcrypt.compare(otp, storedOtp.otp);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP",
            });
        }

        
        await Otp.deleteOne({ email, action: "account_verification" });

        const updatedUser = await User.findOneAndUpdate(
            { email },
            { $set: { isVerified: true } },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Email verified successfully",
            user: {
                id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
                isVerified: updatedUser.isVerified,
            },
        });
    } catch (error) {
        console.error("verifyOtp error:", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

module.exports = {registerUser, verifyOtp};
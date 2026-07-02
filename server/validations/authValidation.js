const {z} = require("zod");

const registerSchema = z.object({
    name: z.string().min(3),
    email: z.string().email(),
    password: z.string().min(6),
})

const otpSchema = z.object({
    email: z.string().email(),
    otp: z.string().length(6),
    action: z.enum(["account_verification", "event_booking"]),
})

const loginSchema = z.object({
    email: z.string().email().trim().toLowerCase(),
    password: z.string().min(6),
})

module.exports = {registerSchema, otpSchema, loginSchema};

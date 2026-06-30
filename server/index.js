const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authRoutes = require("./routes/auth/auth");
dotenv.config();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 5000;
const mongoURI = process.env.MONGO_URI;


//Routes
app.use("/api/v1/auth", authRoutes);




//connect to MongoDB
const connectDB = () => {
    mongoose.connect(mongoURI)
        .then(() => {
            console.log("MongoDB connected");
        })
        .catch((err) => {
            console.error(err.message);
            process.exit(1);
        });
};

connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
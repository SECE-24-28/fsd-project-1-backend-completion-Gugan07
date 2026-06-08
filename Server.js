const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const MONGO_URL = process.env.MONGO_URL;

const app = express();
app.use(express.json());
app.use(cors({ origin: '*', methods: ['GET','POST','PUT','DELETE'], allowedHeaders: ['Content-Type'] }));

app.use("/api/user",     require("./Routers/UserRoutes"));
app.use("/api/pets",     require("./Routers/PetRoutes"));
app.use("/api/adoption", require("./Routers/AdoptionRoutes"));
app.use("/api/contact",  require("./Routers/ContactRoutes"));

app.get("/", (req, res) => {
    res.json({ message: "PetSphere API is running" });
});

const PORT = process.env.PORT || 5000;

mongoose.connect(MONGO_URL, {
    serverSelectionTimeoutMS: 60000,
    socketTimeoutMS: 60000,
    connectTimeoutMS: 60000,
    bufferCommands: false,
})
.then(() => {
    console.log("MongoDB connected successfully");
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((err) => {
    console.log("MongoDB connection failed:", err.message);
});

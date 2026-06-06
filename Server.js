const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const MONGO_URL = process.env.MONGO_URL || "mongodb+srv://mrgugan24_db_user:gugan%232007@petadaption.rtcc4u8.mongodb.net/?retryWrites=true&w=majority&appName=petadaption";
console.log("MONGO_URL set:", MONGO_URL ? "YES" : "NO");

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

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`MONGO_URL set: ${process.env.MONGO_URL ? 'YES' : 'NO'}`);
});

mongoose.connect(MONGO_URL, {
    serverSelectionTimeoutMS: 30000,
    socketTimeoutMS: 45000,
})
    .then(() => console.log("MongoDB connected successfully"))
    .catch((err) => console.log("MongoDB connection failed:", err.message));

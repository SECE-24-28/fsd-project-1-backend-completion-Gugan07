const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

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
});

mongoose.connect(process.env.MONGO_URL, {
    serverSelectionTimeoutMS: 30000,
    socketTimeoutMS: 45000,
})
    .then(() => console.log("MongoDB connected successfully"))
    .catch((err) => console.log("MongoDB connection failed:", err.message));

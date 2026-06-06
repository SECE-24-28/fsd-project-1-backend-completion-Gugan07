const mongoose = require("mongoose");

const AdoptionSchema = new mongoose.Schema({
    petId:   { type: mongoose.Schema.Types.ObjectId, ref: "Pet", required: true },
    userId:  { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status:  { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    message: { type: String, default: "" },
}, { timestamps: true });

module.exports = mongoose.model("Adoption", AdoptionSchema);

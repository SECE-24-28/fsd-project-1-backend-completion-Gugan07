const mongoose = require("mongoose");

const PetSchema = new mongoose.Schema({
    petName:     { type: String, required: true },
    species:     { type: String, required: true },
    breed:       { type: String, required: true },
    age:         { type: String, required: true },
    gender:      { type: String, required: true },
    listingType: { type: String, required: true },
    price:       { type: Number, default: 0 },
    location:    { type: String, required: true },
    description: { type: String, required: true },
    imageUrl:    { type: String, default: "" },
    addedBy:     { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

module.exports = mongoose.model("Pet", PetSchema);

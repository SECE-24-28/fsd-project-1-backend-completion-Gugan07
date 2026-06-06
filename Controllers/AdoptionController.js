const Adoption = require("../Models/AdoptionModel");

const CreateAdoption = async (req, res) => {
    try {
        const { petId, userId, message } = req.body;
        const existing = await Adoption.findOne({ petId, userId });
        if (existing) return res.status(400).json({ message: "You already applied for this pet" });
        const adoption = new Adoption({ petId, userId, message });
        const saved = await adoption.save();
        res.status(201).json({ message: "Adoption request submitted", data: saved });
    } catch (error) {
        res.status(500).json({ message: "Error submitting adoption request", error: error.message });
    }
};

const GetAllAdoptions = async (req, res) => {
    try {
        const adoptions = await Adoption.find().populate("petId", "petName species breed imageUrl").populate("userId", "firstname lastname email");
        res.status(200).json({ data: adoptions });
    } catch (error) {
        res.status(500).json({ message: "Error fetching adoptions", error: error.message });
    }
};

const GetAdoptionsByUser = async (req, res) => {
    try {
        const adoptions = await Adoption.find({ userId: req.params.userId }).populate("petId", "petName species breed imageUrl");
        res.status(200).json({ data: adoptions });
    } catch (error) {
        res.status(500).json({ message: "Error fetching adoptions", error: error.message });
    }
};

const UpdateAdoptionStatus = async (req, res) => {
    try {
        const updated = await Adoption.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        if (!updated) return res.status(404).json({ message: "Adoption not found" });
        res.status(200).json({ message: "Adoption status updated", data: updated });
    } catch (error) {
        res.status(500).json({ message: "Error updating adoption", error: error.message });
    }
};

const DeleteAdoption = async (req, res) => {
    try {
        const deleted = await Adoption.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Adoption not found" });
        res.status(200).json({ message: "Adoption request deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting adoption", error: error.message });
    }
};

module.exports = { CreateAdoption, GetAllAdoptions, GetAdoptionsByUser, UpdateAdoptionStatus, DeleteAdoption };

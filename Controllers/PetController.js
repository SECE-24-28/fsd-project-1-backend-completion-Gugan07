const Pet = require("../Models/PetModel");

const CreatePet = async (req, res) => {
    try {
        const pet = new Pet(req.body);
        const saved = await pet.save();
        res.status(201).json({ message: "Pet listed successfully", data: saved });
    } catch (error) {
        res.status(500).json({ message: "Error creating pet listing", error: error.message });
    }
};

const GetAllPets = async (req, res) => {
    try {
        const { species } = req.query;
        const filter = species ? { species } : {};
        const pets = await Pet.find(filter).sort({ createdAt: -1 });
        res.status(200).json({ data: pets });
    } catch (error) {
        res.status(500).json({ message: "Error fetching pets", error: error.message });
    }
};

const GetPetById = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);
        if (!pet) return res.status(404).json({ message: "Pet not found" });
        res.status(200).json({ data: pet });
    } catch (error) {
        res.status(500).json({ message: "Error fetching pet", error: error.message });
    }
};

const UpdatePet = async (req, res) => {
    try {
        const updated = await Pet.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ message: "Pet not found" });
        res.status(200).json({ message: "Pet updated", data: updated });
    } catch (error) {
        res.status(500).json({ message: "Error updating pet", error: error.message });
    }
};

const DeletePet = async (req, res) => {
    try {
        const deleted = await Pet.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Pet not found" });
        res.status(200).json({ message: "Pet deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting pet", error: error.message });
    }
};

module.exports = { CreatePet, GetAllPets, GetPetById, UpdatePet, DeletePet };

const express = require("express");
const router = express.Router();
const { CreatePet, GetAllPets, GetPetById, UpdatePet, DeletePet } = require("../Controllers/PetController");

router.post("/",         CreatePet);
router.get("/",          GetAllPets);
router.get("/:id",       GetPetById);
router.put("/:id",       UpdatePet);
router.delete("/:id",    DeletePet);

module.exports = router;

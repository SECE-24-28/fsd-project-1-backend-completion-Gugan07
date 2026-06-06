const express = require("express");
const router = express.Router();
const { CreateAdoption, GetAllAdoptions, GetAdoptionsByUser, UpdateAdoptionStatus, DeleteAdoption } = require("../Controllers/AdoptionController");

router.post("/",                     CreateAdoption);
router.get("/",                      GetAllAdoptions);
router.get("/user/:userId",          GetAdoptionsByUser);
router.put("/:id",                   UpdateAdoptionStatus);
router.delete("/:id",                DeleteAdoption);

module.exports = router;

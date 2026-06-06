const express = require("express");
const router = express.Router();
const { CreateContact, GetAllContacts, DeleteContact } = require("../Controllers/ContactController");

router.post("/",       CreateContact);
router.get("/",        GetAllContacts);
router.delete("/:id",  DeleteContact);

module.exports = router;

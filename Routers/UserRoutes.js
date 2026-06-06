const express = require("express");
const router = express.Router();
const { SignUpUser, LoginUser, GetAllUsers, UpdateUser, DeleteUser } = require("../Controllers/UserController");

router.post("/signup",       SignUpUser);
router.post("/login",        LoginUser);
router.get("/",              GetAllUsers);
router.put("/:id",           UpdateUser);
router.delete("/:id",        DeleteUser);

module.exports = router;

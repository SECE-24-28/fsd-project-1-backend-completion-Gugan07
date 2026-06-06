const User = require("../Models/UserModel");

const SignUpUser = async (req, res) => {
    try {
        const { firstname, lastname, email, phone, password } = req.body;
        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ message: "Email already registered" });
        const newUser = new User({ firstname, lastname, email, phone, password });
        const saved = await newUser.save();
        res.status(201).json({ message: "User registered successfully", data: saved });
    } catch (error) {
        res.status(500).json({ message: "Error registering user", error: error.message });
    }
};

const LoginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if (!user) return res.status(401).json({ message: "Invalid email or password" });
        res.status(200).json({ message: "Login successful", data: user });
    } catch (error) {
        res.status(500).json({ message: "Error logging in", error: error.message });
    }
};

const GetAllUsers = async (req, res) => {
    try {
        const users = await User.find({}, "-password");
        res.status(200).json({ data: users });
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error: error.message });
    }
};

const UpdateUser = async (req, res) => {
    try {
        const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ message: "User not found" });
        res.status(200).json({ message: "User updated", data: updated });
    } catch (error) {
        res.status(500).json({ message: "Error updating user", error: error.message });
    }
};

const DeleteUser = async (req, res) => {
    try {
        const deleted = await User.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "User not found" });
        res.status(200).json({ message: "User deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting user", error: error.message });
    }
};

module.exports = { SignUpUser, LoginUser, GetAllUsers, UpdateUser, DeleteUser };

const Contact = require("../Models/ContactModel");

const CreateContact = async (req, res) => {
    try {
        const contact = new Contact(req.body);
        const saved = await contact.save();
        res.status(201).json({ message: "Message sent successfully", data: saved });
    } catch (error) {
        res.status(500).json({ message: "Error sending message", error: error.message });
    }
};

const GetAllContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json({ data: contacts });
    } catch (error) {
        res.status(500).json({ message: "Error fetching messages", error: error.message });
    }
};

const DeleteContact = async (req, res) => {
    try {
        const deleted = await Contact.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Message not found" });
        res.status(200).json({ message: "Message deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting message", error: error.message });
    }
};

module.exports = { CreateContact, GetAllContacts, DeleteContact };

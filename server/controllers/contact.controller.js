import asyncHandler from "express-async-handler";
import Contact from "../models/contact.model.js";

export const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
});

export const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone, tag } = req.body;

  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("Please fill all required fields");
  }

  const contact = await Contact.create({
    name,
    email,
    phone,
    tag,
  });

  res.status(201).json(contact);
});

export const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }

  await contact.deleteOne();

  res.json({ message: "Contact removed" });
});


export const toggleFavorite = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }

  contact.favorite = !contact.favorite;
  const updated = await contact.save();

  res.json(updated);
});


// MARK AS VIEWED (add to recent)
export const markAsViewed = asyncHandler(async (req, res) => {
  const updated = await Contact.findByIdAndUpdate(
    req.params.id,
    { lastInteraction: new Date() },
    { new: true }
  );
  if (!updated) {
    return res.status(404).json({ message: "Contact not found" });
  }

  res.json(updated);
});


// GET RECENT CONTACTS
export const getRecentContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find({
    lastInteraction: { $ne: null },
  })
    .sort({ lastInteraction: -1 })
    .limit(20);

  res.json(contacts);
});


// CLEAR HISTORY
export const clearHistory = asyncHandler(async (req, res) => {
  await Contact.updateMany(
    {},
    { $set: { lastInteraction: null } }
  );

  res.json({ message: "History cleared" });
});
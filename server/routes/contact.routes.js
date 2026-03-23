import express from "express";
import { clearHistory, createContact, deleteContact, getContacts, getRecentContacts, markAsViewed, toggleFavorite } from "../controllers/contact.controller.js";

const router = express.Router();

router.route("/",).post( createContact);
router.route("/",).get( getContacts);

// ✅ STATIC ROUTES FIRST
router.route("/recent",).get( getRecentContacts);
router.route("/recent",).delete( clearHistory);

// ✅ DYNAMIC ROUTES AFTER
router.route("/:id/view",).patch( markAsViewed);
router.route("/:id/favorite",).patch( toggleFavorite);
router.route("/:id",).delete( deleteContact);

export default router;
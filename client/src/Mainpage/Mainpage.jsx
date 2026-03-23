import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "../common/Sidebar";
import Dashboard from "../components/Dashboard";
import Favorites from "../components/Favorites";
import RecentHistory from "../components/RecentHistory";

// ✅ Import API functions
import {
  fetchContacts,
  addContact,
  deleteContact,
  toggleFavorite,
  fetchRecentContacts,
  markAsViewed,
  clearHistory
} from "../common/service";

const Mainpage = () => {
  const [contacts, setContacts] = useState([]);
  const [recentContacts, setRecentContacts] = useState([]);

  useEffect(() => {
    const loadRecent = async () => {
      const data = await fetchRecentContacts();
      setRecentContacts(data);
    };

    loadRecent();
  }, []);

  // ✅ Fetch contacts from backend
  useEffect(() => {
    const loadContacts = async () => {
      try {
        const data = await fetchContacts();
        setContacts(data);
      } catch (error) {
        console.error("Error fetching contacts:", error);
      }
    };

    loadContacts();
  }, []);

  // ✅ Add Contact
  const handleAddContact = async (formData) => {
    try {
      const newContact = await addContact(formData);
      setContacts((prev) => [newContact, ...prev]);
    } catch (error) {
      console.error("Error adding contact:", error);
    }
  };

  // ✅ Toggle Favorite
  const handleToggleFavorite = async (id) => {
    try {
      const updatedContact = await toggleFavorite(id);

      setContacts((prev) =>
        prev.map((contact) => (contact._id === id ? updatedContact : contact)),
      );
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  // ✅ Delete Contact
  const handleDeleteContact = async (id) => {
    try {
      await deleteContact(id);

      setContacts((prev) => prev.filter((contact) => contact._id !== id));
    } catch (error) {
      console.error("Error deleting contact:", error);
    }
  };
  // ✅ Mark as Viewed
  const handleMarkViewed = async (id) => {
    try {
      const updated = await markAsViewed(id);

      // ✅ update main contacts instantly
      setContacts((prev) => prev.map((c) => (c._id === id ? updated : c)));

      // ✅ refresh recent list
      const updatedRecent = await fetchRecentContacts();
      setRecentContacts(updatedRecent);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClearHistory = async () => {
    try {
      await clearHistory();

      // clear UI instantly
      setRecentContacts([]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <Routes>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route
            path="dashboard"
            element={
              <Dashboard
                contacts={contacts}
                onAddContact={handleAddContact}
                onToggleFavorite={handleToggleFavorite}
                onDeleteContact={handleDeleteContact}
                onMarkViewed={handleMarkViewed}
              />
            }
          />

          <Route
            path="favorites"
            element={
              <Favorites
                contacts={contacts}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />

          <Route
            path="recent"
            element={
              <RecentHistory
                recentContacts={recentContacts}
                onMarkViewed={handleMarkViewed}
                onClearHistory={handleClearHistory}
              />
            }
          />
        </Routes>
      </div>
    </div>
  );
};

export default Mainpage;

import React, { useState } from "react";
import { Search, Star, Trash2, Upload, Eye } from "lucide-react";
import ContactForm from "../common/ContactForm";
import Avatar from "../common/Avatar";
import jsPDF from "jspdf";
import { autoTable } from "jspdf-autotable";
// Dashboard Component
const Dashboard = ({
  contacts,
  onAddContact,
  onToggleFavorite,
  onDeleteContact,
  onMarkViewed,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("all");
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const filteredContacts = contacts.filter((contact) => {
    const term = searchTerm.toLowerCase();

    if (searchType === "name") {
      return contact.name?.toLowerCase().includes(term);
    }

    if (searchType === "email") {
      return contact.email?.toLowerCase().includes(term);
    }

    return (
      contact.name?.toLowerCase().includes(term) ||
      contact.email?.toLowerCase().includes(term)
    );
  });

  const handleExport = () => {
    const doc = new jsPDF();

    // ✅ Title
    doc.setFontSize(18);
    doc.text("Contact List", 14, 15);

    // ✅ If no contacts
    if (filteredContacts.length === 0) {
      doc.setFontSize(12);
      doc.text("No contacts available", 14, 30);
      doc.save("contacts.pdf");
      return;
    }

    // ✅ Convert data safely
    const tableData = filteredContacts.map((contact) => [
      contact.name || "-",
      contact.email || "-",
      contact.phone || "-",
      contact.tag || "-",
      contact.addedTime || "-",
    ]);

    // ✅ Table
    autoTable(doc, {
      head: [["Name", "Email", "Phone", "Tag", "Added"]],
      body: tableData,
      startY: 20,
      styles: {
        fontSize: 10,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [20, 184, 166],
        textColor: 255,
      },
      alternateRowStyles: {
        fillColor: [240, 240, 240],
      },
      margin: { top: 20 },
    });

    // ✅ Footer (optional nice touch)
    const pageCount = doc.internal.getNumberOfPages();
    doc.setFontSize(10);

    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.text(
        `Page ${i} of ${pageCount}`,
        doc.internal.pageSize.width - 40,
        doc.internal.pageSize.height - 10,
      );
    }

    // ✅ Download
    doc.save("contacts.pdf");
  };

  return (
    <div className="flex-1 bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Contact Manager
            </h1>
            <p className="text-gray-500 mt-1 text-sm md:text-base">
              Manage and organize your personal and professional contacts.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleExport}
              className="px-3 md:px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
            <Avatar name={user?.username} avatar={user?.avatar} />
          </div>
        </div>

        {/* Layout: stacked on mobile/md, side-by-side on lg+ */}
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <ContactForm onAddContact={onAddContact} />
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    All Contacts
                  </h3>
                  <span className="px-2 py-0.5 bg-teal-100 text-teal-700 rounded text-sm font-medium">
                    {contacts.length}
                  </span>
                </div>
                <div className="flex gap-2">
                  <select
                    onChange={(e) => setSearchType(e.target.value)}
                    className="px-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500  "
                  >
                    <option value="all">All</option>
                    <option value="name">Name</option>
                    <option value="email">Email</option>
                  </select>

                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 w-full sm:w-64"
                    />
                  </div>
                </div>
              </div>

              {/* Card view for all screen sizes below xl */}
              <div className="xl:hidden space-y-3">
                {filteredContacts.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    No contacts found. Add your first contact!
                  </div>
                ) : (
                  filteredContacts.map((contact) => (
                    <div
                      key={contact._id}
                      className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50"
                    >
                      <div className="w-10 h-10 rounded-full bg-linear-to-br from-gray-300 to-gray-400 flex items-center justify-center text-white font-semibold text-sm shrink-0">
                        {contact.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <div className="font-medium text-gray-900 text-sm truncate">
                            {contact.name}
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ${
                              contact.tag === "Work"
                                ? "bg-teal-100 text-teal-700"
                                : contact.tag === "Personal"
                                  ? "bg-purple-100 text-purple-700"
                                  : contact.tag === "Freelance"
                                    ? "bg-blue-100 text-blue-700"
                                    : "bg-orange-100 text-orange-700"
                            }`}
                          >
                            {contact.tag}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500">
                          {contact.addedTime}
                        </div>
                        <div className="text-xs text-gray-500 truncate">
                          {contact.email}
                        </div>
                        <div className="text-xs text-gray-500">
                          {contact.phone}
                        </div>
                      </div>
                      <div className="flex flex-col items-center gap-2 shrink-0">
                        <button
                          onClick={() => onMarkViewed(contact._id)}
                          className="text-gray-400 hover:text-teal-600"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => onToggleFavorite(contact._id)}
                          className="text-gray-400 hover:text-yellow-500"
                        >
                          <Star
                            className={`w-4 h-4 ${contact.favorite ? "fill-yellow-500 text-yellow-500" : ""}`}
                          />
                        </button>

                        <button
                          onClick={() => onDeleteContact(contact._id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Full table only on xl+ */}
              <div className="hidden xl:block space-y-1">
                <div className="grid grid-cols-12 gap-4 px-4 py-2 text-xs font-medium text-gray-500 uppercase">
                  <div className="col-span-3">Contact</div>
                  <div className="col-span-3">Email</div>
                  <div className="col-span-3">Phone</div>
                  <div className="col-span-2">Tag</div>
                  <div className="col-span-1">Action</div>
                </div>

                {filteredContacts.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    No contacts found. Add your first contact!
                  </div>
                ) : (
                  filteredContacts.map((contact) => (
                    <div
                      key={contact._id}
                      className="grid grid-cols-12 gap-4 px-4 py-3 hover:bg-gray-50 rounded-lg items-center border-b border-gray-100"
                    >
                      <div className="col-span-3 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-gray-300 to-gray-400 flex items-center justify-center text-white font-semibold text-sm">
                          {contact.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 text-sm">
                            {contact.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {contact.addedTime}
                          </div>
                        </div>
                      </div>
                      <div className="col-span-3 text-sm text-gray-600">
                        {contact.email}
                      </div>
                      <div className="col-span-3 text-sm text-gray-600">
                        {contact.phone}
                      </div>
                      <div className="col-span-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            contact.tag === "Work"
                              ? "bg-teal-100 text-teal-700"
                              : contact.tag === "Personal"
                                ? "bg-purple-100 text-purple-700"
                                : contact.tag === "Freelance"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {contact.tag}
                        </span>
                      </div>
                      <div className="col-span-1 flex items-center gap-2">
                        <button
                          onClick={() => onMarkViewed(contact._id)}
                          className="text-gray-400 hover:text-teal-600"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => onToggleFavorite(contact._id)}
                          className="text-gray-400 hover:text-yellow-500"
                        >
                          <Star
                            className={`w-4 h-4 ${contact.favorite ? "fill-yellow-500 text-yellow-500" : ""}`}
                          />
                        </button>

                        <button
                          onClick={() => onDeleteContact(contact._id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

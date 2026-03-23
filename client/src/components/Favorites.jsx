// Favorites Component
import { Search, Star, Filter } from "lucide-react";
import { useState } from "react";
import Avatar from "../common/Avatar";

const Favorites = ({ contacts, onToggleFavorite }) => {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("all");

  // ✅ NEW FILTER STATES
  const [selectedTag, setSelectedTag] = useState("all");
  const [filterIndex, setFilterIndex] = useState(0);

  // ✅ ONLY THESE TAGS (as you wanted)
  const tags = ["all", "Personal", "Work", "Freelance", "Other"];

  const favoriteContacts = contacts.filter((c) => c.favorite);

  // ✅ FILTER BUTTON LOGIC (cycle)
  const handleFilterClick = () => {
    const nextIndex = (filterIndex + 1) % tags.length;
    setFilterIndex(nextIndex);
    setSelectedTag(tags[nextIndex]);
  };

  // ✅ FINAL FILTER (search + tag)
  const filteredContacts = favoriteContacts.filter((contact) => {
    const term = searchTerm.toLowerCase();

    let matchesSearch = false;

    if (searchType === "name") {
      matchesSearch = contact.name?.toLowerCase().includes(term);
    } else if (searchType === "email") {
      matchesSearch = contact.email?.toLowerCase().includes(term);
    } else {
      matchesSearch =
        contact.name?.toLowerCase().includes(term) ||
        contact.email?.toLowerCase().includes(term);
    }

    const matchesTag =
      selectedTag === "all" || contact.tag === selectedTag;

    return matchesSearch && matchesTag;
  });

  return (
    <div className="flex-1 bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Favorite Contacts
            </h1>
            <p className="text-gray-500 mt-1 text-sm md:text-base">
              Your starred contacts for quick access.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* ✅ SAME BUTTON — JUST ADDED FUNCTION */}
            <button
              onClick={handleFilterClick}
              className="px-3 md:px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">
                Filter ({selectedTag})
              </span>
            </button>

            <Avatar name={user?.username} avatar={user?.avatar} />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold text-gray-900">Starred</h3>
              <span className="px-2 py-0.5 bg-teal-100 text-teal-700 rounded text-sm font-medium">
                {filteredContacts.length}
              </span>
            </div>

            <div className="flex gap-2">
              <select
                onChange={(e) => setSearchType(e.target.value)}
                className="px-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="all">All</option>
                <option value="name">Name</option>
                <option value="email">Email</option>
              </select>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search favorites..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 w-full sm:w-64"
                />
              </div>
            </div>
          </div>

          {/* Card view */}
          <div className="xl:hidden space-y-3">
            {filteredContacts.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No favorite contacts yet. Star contacts to add them here!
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

                      <span className="px-2 py-0.5 rounded-full text-xs font-medium shrink-0">
                        {contact.tag}
                      </span>
                    </div>

                    <div className="text-xs text-gray-500">{contact.role}</div>
                    <div className="text-xs text-gray-500 truncate">
                      {contact.email}
                    </div>
                    <div className="text-xs text-gray-500">
                      {contact.phone}
                    </div>
                  </div>

                  <button
                    onClick={() => onToggleFavorite(contact._id)}
                    className="text-yellow-500 hover:text-gray-400 shrink-0"
                  >
                    <Star className="w-4 h-4 fill-yellow-500" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Table view */}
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
                No favorite contacts yet. Star contacts to add them here!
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
                        {contact.role}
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
                    <span className="px-3 py-1 rounded-full text-xs font-medium">
                      {contact.tag}
                    </span>
                  </div>
                  <div className="col-span-1">
                    <button
                      onClick={() => onToggleFavorite(contact._id)}
                      className="text-yellow-500 hover:text-gray-400"
                    >
                      <Star className="w-4 h-4 fill-yellow-500" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Favorites;
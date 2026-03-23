import { Search, MoreVertical, Eye, Trash2 } from "lucide-react";
import { useState } from "react";
import Avatar from "../common/Avatar";

const RecentHistory = ({ recentContacts, onMarkViewed, onClearHistory }) => {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("all");
  const filteredContacts = recentContacts.filter((contact) => {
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

  return (
    <div className="flex-1 bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Recent History
            </h1>
            <p className="text-gray-500 mt-1 text-sm md:text-base">
              Your recently viewed or contacted people.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClearHistory}
              className="px-3 md:px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">Clear History</span>
            </button>
            <Avatar name={user?.username} avatar={user?.avatar} />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-gray-900">Timeline</h3>
              <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-medium">
                Today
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
                  placeholder="Search history..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 w-full sm:w-64"
                />
              </div>
            </div>
          </div>

          {/* Card view for all screen sizes below xl */}
          <div className="xl:hidden space-y-3">
            {filteredContacts.map((contact) => (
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
                  <div className="font-medium text-gray-900 text-sm">
                    {contact.name}
                  </div>
                  <div className="text-xs text-gray-500">{contact.tag}</div>
                  <div className="text-xs text-gray-500 truncate">
                    {contact.email}
                  </div>
                  <div className="text-xs text-gray-500">{contact.phone}</div>
                  <div className="text-xs text-teal-600 mt-0.5">
                    {contact.lastInteraction}
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <button className="text-gray-400 hover:text-teal-600">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Full table only on xl+ */}
          <div className="hidden xl:block space-y-1">
            <div className="grid grid-cols-12 gap-4 px-4 py-2 text-xs font-medium text-gray-500 uppercase">
              <div className="col-span-3">Contact</div>
              <div className="col-span-3">Email</div>
              <div className="col-span-3">Phone</div>
              <div className="col-span-2">Last Interaction</div>
              <div className="col-span-1">Action</div>
            </div>

            {filteredContacts.map((contact) => (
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
                    <div className="text-xs text-gray-500">{contact.tag}</div>
                  </div>
                </div>
                <div className="col-span-3 text-sm text-gray-600">
                  {contact.email}
                </div>
                <div className="col-span-3 text-sm text-gray-600">
                  {contact.phone}
                </div>
                <div className="col-span-2 text-sm text-gray-500">
                  {new Date(contact.lastInteraction).toLocaleString()}
                </div>
                <div className="col-span-1 flex items-center gap-2">
                  <button
                    onClick={() => onMarkViewed(contact._id)}
                    className="text-gray-400 hover:text-teal-600"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentHistory;

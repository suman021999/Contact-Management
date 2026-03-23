import { Star, Clock, Grid, Settings, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { logout } from "../common/service";

const Sidebar = () => {
  const [showLogout, setShowLogout] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Grid, path: "/dashboard" },
    { id: "favorites", label: "Favorites", icon: Star, path: "/favorites" },
    { id: "recent", label: "Recent", icon: Clock, path: "/recent" },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      {/* ================= DESKTOP SIDEBAR ================= */}
      <div className="hidden md:flex w-52 bg-gray-50 border-r border-gray-200 h-screen flex-col justify-between">
        {/* TOP */}
        <div>
          <div className="p-4 flex items-center gap-2">
            <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold">
              CF
            </div>
            <span className="font-semibold text-gray-900">ContactFlow</span>
          </div>

          <nav className="px-3 py-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) =>
                    `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 ${
                      isActive
                        ? "bg-teal-600 text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* BOTTOM */}
        <div className="p-3">
          {showLogout && (
            <button
              onClick={handleLogout}
              className="w-full mb-2 bg-gray-200 hover:bg-gray-300 text-red-600 font-semibold py-2 rounded-lg flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          )}

          <button
            onClick={() => setShowLogout(!showLogout)}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            <Settings className="w-5 h-5" />
            <span className="font-medium">Settings</span>
          </button>
        </div>
      </div>

      {/* ================= MOBILE BOTTOM NAV ================= */}
      <div className="fixed bottom-0 left-0 right-0 z-999 md:hidden bg-white border-t border-gray-200 shadow-lg">
        {/* MENU ITEMS */}
        <div className="flex justify-around py-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  `flex flex-col items-center text-xs ${
                    isActive ? "text-teal-600" : "text-gray-500"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </NavLink>
            );
          })}

          {/* SETTINGS */}
          <button
            onClick={() => setShowLogout(!showLogout)}
            className="flex flex-col items-center text-xs text-gray-500"
          >
            <Settings className="w-5 h-5" />
            Settings
          </button>
        </div>

        {/* LOGOUT DROPDOWN */}
        {showLogout && (
          <div className="absolute bottom-16 right-4 w-32 z-50">
            <button
              onClick={handleLogout}
              className="w-full bg-white border border-gray-200 shadow-lg hover:bg-gray-100 text-red-600 font-semibold py-2 rounded-lg flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;

import { MdMenu, MdLightMode, MdDarkMode, MdRefresh, MdLogout } from "react-icons/md";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Topbar({ onMenuClick }) {
  const { dark, toggle } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <header className="h-14 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="btn-ghost p-2">
          <MdMenu className="text-xl" />
        </button>
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 hidden sm:block">
          AWS Cloud Monitoring Dashboard
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={toggle} className="btn-ghost p-2" title="Toggle theme">
          {dark ? <MdLightMode className="text-xl" /> : <MdDarkMode className="text-xl" />}
        </button>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800">
          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
            {user?.avatar}
          </div>
          <span className="text-sm font-medium hidden sm:block">{user?.username}</span>
        </div>
        <button onClick={handleLogout} className="btn-ghost p-2" title="Logout">
          <MdLogout className="text-xl" />
        </button>
      </div>
    </header>
  );
}

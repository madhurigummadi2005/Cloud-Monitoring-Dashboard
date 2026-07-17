import { NavLink } from "react-router-dom";
import {
  MdDashboard, MdComputer, MdStorage, MdFunctions,
  MdArticle, MdSettings, MdCloud,
} from "react-icons/md";

const navItems = [
  { to: "/dashboard", icon: MdDashboard, label: "Overview", end: true },
  { to: "/dashboard/ec2", icon: MdComputer, label: "EC2 Instances" },
  { to: "/dashboard/storage", icon: MdStorage, label: "S3 Storage" },
  { to: "/dashboard/lambda", icon: MdFunctions, label: "Lambda" },
  { to: "/dashboard/logs", icon: MdArticle, label: "CloudWatch Logs" },
  { to: "/dashboard/settings", icon: MdSettings, label: "Settings" },
];

export default function Sidebar({ open }) {
  return (
    <aside
      className={`${
        open ? "w-60" : "w-16"
      } bg-gray-900 dark:bg-gray-950 text-white flex flex-col transition-all duration-300 shrink-0`}
    >
      <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-800">
        <MdCloud className="text-blue-400 text-2xl shrink-0" />
        {open && <span className="font-bold text-sm leading-tight">Cloud Monitor</span>}
      </div>
      <nav className="flex-1 py-4 space-y-1 px-2">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`
            }
          >
            <Icon className="text-lg shrink-0" />
            {open && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
      {open && (
        <div className="px-4 py-3 border-t border-gray-800 text-xs text-gray-500">
          AWS Cloud Monitoring v1.0
        </div>
      )}
    </aside>
  );
}

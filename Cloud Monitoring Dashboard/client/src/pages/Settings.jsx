import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import PageHeader from "../components/PageHeader";
import toast from "react-hot-toast";
import { MdSave } from "react-icons/md";

export default function Settings() {
  const { user } = useAuth();
  const { dark, toggle } = useTheme();
  const [region, setRegion] = useState(localStorage.getItem("aws_region") || "us-east-1");
  const [refreshInterval, setRefreshInterval] = useState(
    localStorage.getItem("refresh_interval") || "30"
  );

  const saveSettings = () => {
    localStorage.setItem("aws_region", region);
    localStorage.setItem("refresh_interval", refreshInterval);
    toast.success("Settings saved successfully");
  };

  const regions = [
    "us-east-1", "us-east-2", "us-west-1", "us-west-2",
    "eu-west-1", "eu-central-1", "ap-south-1", "ap-southeast-1",
    "ap-northeast-1", "sa-east-1",
  ];

  return (
    <div>
      <PageHeader title="Settings" subtitle="Configure dashboard preferences" />

      <div className="max-w-2xl space-y-5">
        <div className="card">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Profile</h2>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
              {user?.avatar}
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">{user?.username}</p>
              <p className="text-sm text-gray-500">{user?.role}</p>
            </div>
          </div>
        </div>

        <div className="card space-y-4">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">AWS Configuration</h2>
          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1.5">AWS Region</label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {regions.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1.5">
              Auto-refresh Interval (seconds)
            </label>
            <select
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {["15", "30", "60", "120", "300"].map((v) => (
                <option key={v} value={v}>{v}s</option>
              ))}
            </select>
          </div>
        </div>

        <div className="card">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Appearance</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-700 dark:text-gray-300">Dark Mode</p>
              <p className="text-xs text-gray-500">Toggle between light and dark theme</p>
            </div>
            <button
              onClick={toggle}
              className={`relative w-11 h-6 rounded-full transition-colors ${dark ? "bg-blue-600" : "bg-gray-300"}`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  dark ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        <button onClick={saveSettings} className="btn-primary flex items-center gap-2">
          <MdSave className="text-lg" />
          Save Settings
        </button>
      </div>
    </div>
  );
}

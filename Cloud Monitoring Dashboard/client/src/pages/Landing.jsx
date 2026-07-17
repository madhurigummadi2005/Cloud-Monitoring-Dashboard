import { useNavigate } from "react-router-dom";
import { MdCloud, MdMonitor, MdSpeed, MdSecurity } from "react-icons/md";
import { useAuth } from "../context/AuthContext";

const features = [
  { icon: MdMonitor, title: "Real-time Monitoring", desc: "Live EC2, Lambda, and S3 metrics" },
  { icon: MdSpeed, title: "Performance Insights", desc: "CPU, memory, disk, and network charts" },
  { icon: MdSecurity, title: "CloudWatch Alarms", desc: "Instant alerts on threshold breaches" },
  { icon: MdCloud, title: "Multi-Service", desc: "EC2, S3, Lambda, CloudWatch in one place" },
];

export default function Landing() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 text-white">
      <nav className="flex items-center justify-between px-8 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <MdCloud className="text-blue-400 text-3xl" />
          <span className="font-bold text-lg">Cloud Monitor</span>
        </div>
        <button
          onClick={() => navigate(isAuthenticated ? "/dashboard" : "/login")}
          className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          {isAuthenticated ? "Go to Dashboard" : "Sign In"}
        </button>
      </nav>

      <div className="max-w-7xl mx-auto px-8 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-900/40 border border-blue-700/50 rounded-full px-4 py-1.5 text-sm text-blue-300 mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Real-time AWS Monitoring
        </div>
        <h1 className="text-5xl font-extrabold leading-tight mb-4">
          Cloud Monitoring
          <span className="block text-blue-400">Dashboard</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
          Monitor your AWS infrastructure in real time. Track EC2 instances, Lambda functions,
          S3 storage, and CloudWatch metrics from a single unified dashboard.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => navigate(isAuthenticated ? "/dashboard" : "/login")}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-semibold transition-colors"
          >
            Launch Dashboard
          </button>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="border border-gray-600 hover:border-gray-400 px-8 py-3 rounded-xl font-semibold transition-colors"
          >
            View on GitHub
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
              <Icon className="text-blue-400 text-3xl mb-3" />
              <h3 className="font-semibold mb-1">{title}</h3>
              <p className="text-sm text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

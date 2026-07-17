export default function StatCard({ title, value, subtitle, icon: Icon, gradient, trend }) {
  return (
    <div className={`card relative overflow-hidden ${gradient ? "text-white border-0" : ""}`}
      style={gradient ? { background: gradient } : {}}>
      <div className="flex items-start justify-between">
        <div>
          <p className={`text-xs font-medium uppercase tracking-wide ${gradient ? "text-white/80" : "text-gray-500 dark:text-gray-400"}`}>
            {title}
          </p>
          <p className={`text-3xl font-bold mt-1 ${gradient ? "text-white" : "text-gray-900 dark:text-white"}`}>
            {value ?? "—"}
          </p>
          {subtitle && (
            <p className={`text-xs mt-1 ${gradient ? "text-white/70" : "text-gray-500 dark:text-gray-400"}`}>
              {subtitle}
            </p>
          )}
        </div>
        {Icon && (
          <div className={`p-3 rounded-xl ${gradient ? "bg-white/20" : "bg-blue-50 dark:bg-blue-900/30"}`}>
            <Icon className={`text-2xl ${gradient ? "text-white" : "text-blue-600 dark:text-blue-400"}`} />
          </div>
        )}
      </div>
      {trend !== undefined && (
        <div className={`mt-3 text-xs font-medium ${trend >= 0 ? "text-green-400" : "text-red-400"}`}>
          {trend >= 0 ? "▲" : "▼"} {Math.abs(trend)}% from last hour
        </div>
      )}
    </div>
  );
}

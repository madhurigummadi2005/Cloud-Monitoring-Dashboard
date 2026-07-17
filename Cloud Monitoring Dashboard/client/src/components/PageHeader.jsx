import { MdRefresh } from "react-icons/md";

export default function PageHeader({ title, subtitle, onRefresh, lastUpdated, children }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h1>
        {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>}
        {lastUpdated && (
          <p className="text-xs text-gray-400 mt-0.5">
            Last updated: {new Date(lastUpdated).toLocaleTimeString()}
          </p>
        )}
      </div>
      <div className="flex items-center gap-2">
        {children}
        {onRefresh && (
          <button onClick={onRefresh} className="btn-primary flex items-center gap-2">
            <MdRefresh className="text-lg" />
            Refresh
          </button>
        )}
      </div>
    </div>
  );
}

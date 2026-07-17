import { MdErrorOutline } from "react-icons/md";

export default function ErrorAlert({ message, onRetry }) {
  return (
    <div className="card border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 flex items-start gap-3">
      <MdErrorOutline className="text-red-500 text-xl shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-sm font-medium text-red-700 dark:text-red-400">Failed to load data</p>
        <p className="text-xs text-red-600 dark:text-red-500 mt-0.5">{message}</p>
      </div>
      {onRetry && (
        <button onClick={onRetry} className="text-xs text-red-600 dark:text-red-400 underline shrink-0">
          Retry
        </button>
      )}
    </div>
  );
}

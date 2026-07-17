const STATE_STYLES = {
  running: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  stopped: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  ok: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  ALARM: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  OK: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  INSUFFICIENT_DATA: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
};

export default function StatusBadge({ status }) {
  const style = STATE_STYLES[status] || "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400";
  return (
    <span className={`badge ${style}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 inline-block" />
      {status}
    </span>
  );
}

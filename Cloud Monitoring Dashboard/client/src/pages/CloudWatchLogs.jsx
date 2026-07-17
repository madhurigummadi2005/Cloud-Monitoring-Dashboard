import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { logsApi } from "../services/api";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import SkeletonCard from "../components/SkeletonCard";
import ErrorAlert from "../components/ErrorAlert";
import { MdArticle } from "react-icons/md";
import { useSearch } from "../hooks/useSearch";

export default function CloudWatchLogs() {
  const [selected, setSelected] = useState(null);
  const { data: groups, loading, error, refetch } = useFetch(logsApi.getLogGroups, [], 30000);
  const { query, setQuery, filtered } = useSearch(groups || [], ["name"]);

  const { data: events, loading: eventsLoading } = useFetch(
    () => selected ? logsApi.getLogEvents(selected.name) : Promise.resolve({ data: [] }),
    [selected?.name]
  );

  const formatBytes = (b) => b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${(b / 1024).toFixed(1)} KB`;

  return (
    <div>
      <PageHeader title="CloudWatch Logs" subtitle="Browse log groups and recent events" onRefresh={refetch} />
      {error && <ErrorAlert message={error} onRetry={refetch} />}

      <div className="mb-4 max-w-sm">
        <SearchBar value={query} onChange={setQuery} placeholder="Search log groups..." />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-1 space-y-2">
          {loading
            ? Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} rows={3} />)
            : filtered?.map((group) => (
                <button
                  key={group.name}
                  onClick={() => setSelected(group)}
                  className={`w-full text-left card hover:border-blue-400 transition-colors ${
                    selected?.name === group.name ? "border-blue-500 ring-1 ring-blue-500" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-50 dark:bg-green-900/30 rounded-lg shrink-0">
                      <MdArticle className="text-green-600 dark:text-green-400 text-xl" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{group.name}</p>
                      <p className="text-xs text-gray-500">
                        Retention: {group.retentionDays} days
                      </p>
                      <p className="text-xs text-gray-400">
                        Size: {formatBytes(group.storedBytes || 0)}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
          {!loading && filtered?.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-8">No log groups found</p>
          )}
        </div>

        <div className="lg:col-span-2">
          {selected ? (
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                Recent Events — {selected.name}
              </h3>
              {eventsLoading ? (
                <div className="space-y-2">
                  {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-12 w-full" />)}
                </div>
              ) : events?.length ? (
                <div className="space-y-2 max-h-[600px] overflow-y-auto font-mono">
                  {events.map((event, i) => (
                    <div key={i} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-blue-500 shrink-0">
                          {new Date(event.timestamp).toLocaleString()}
                        </span>
                        <span className="text-xs text-gray-400 truncate">{event.logStreamName}</span>
                      </div>
                      <p className="text-xs text-gray-700 dark:text-gray-300 break-all">{event.message}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 text-center py-12">No recent log events</p>
              )}
            </div>
          ) : (
            <div className="card flex items-center justify-center h-64">
              <p className="text-gray-400 text-sm">Select a log group to view events</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { useSearch } from "../hooks/useSearch";
import { storageApi } from "../services/api";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import SkeletonCard from "../components/SkeletonCard";
import ErrorAlert from "../components/ErrorAlert";
import LineChart from "../charts/LineChart";
import { MdStorage } from "react-icons/md";

const formatBytes = (bytes) => {
  if (!bytes) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

export default function StorageMonitoring() {
  const [selected, setSelected] = useState(null);
  const { data: buckets, loading, error, refetch } = useFetch(storageApi.getBuckets, [], 30000);
  const { query, setQuery, filtered } = useSearch(buckets || [], ["name", "region"]);

  const { data: metrics, loading: metricsLoading } = useFetch(
    () => selected ? storageApi.getBucketMetrics(selected.name) : Promise.resolve({ data: { storage: [], objects: [] } }),
    [selected?.name]
  );

  return (
    <div>
      <PageHeader title="S3 Storage" subtitle="Monitor S3 bucket metrics" onRefresh={refetch} />
      {error && <ErrorAlert message={error} onRetry={refetch} />}

      <div className="mb-4 max-w-sm">
        <SearchBar value={query} onChange={setQuery} placeholder="Search buckets..." />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-1 space-y-2">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} rows={3} />)
            : filtered?.map((bucket) => (
                <button
                  key={bucket.name}
                  onClick={() => setSelected(bucket)}
                  className={`w-full text-left card hover:border-blue-400 transition-colors ${
                    selected?.name === bucket.name ? "border-blue-500 ring-1 ring-blue-500" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg">
                      <MdStorage className="text-cyan-600 dark:text-cyan-400 text-xl" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{bucket.name}</p>
                      <p className="text-xs text-gray-500">{bucket.region}</p>
                      <p className="text-xs text-gray-400">
                        Created: {new Date(bucket.creationDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
          {!loading && filtered?.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-8">No buckets found</p>
          )}
        </div>

        <div className="lg:col-span-2 space-y-5">
          {selected ? (
            <>
              <div className="card">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  {selected.name}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["Bucket Name", selected.name],
                    ["Region", selected.region],
                    ["Created", new Date(selected.creationDate).toLocaleDateString()],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                      <p className="text-xs text-gray-500">{k}</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white mt-0.5 truncate">{v}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                  Storage Size (bytes)
                </h3>
                {metricsLoading ? (
                  <div className="skeleton h-48 w-full" />
                ) : (
                  <LineChart datapoints={metrics?.storage || []} color="#06b6d4" yLabel="Bytes" height={200} />
                )}
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                  Object Count
                </h3>
                {metricsLoading ? (
                  <div className="skeleton h-48 w-full" />
                ) : (
                  <LineChart datapoints={metrics?.objects || []} color="#8b5cf6" yLabel="Objects" height={200} />
                )}
              </div>
            </>
          ) : (
            <div className="card flex items-center justify-center h-64">
              <p className="text-gray-400 text-sm">Select a bucket to view metrics</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

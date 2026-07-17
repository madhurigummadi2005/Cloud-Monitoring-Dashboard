import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { useSearch } from "../hooks/useSearch";
import { lambdaApi } from "../services/api";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import SkeletonCard from "../components/SkeletonCard";
import ErrorAlert from "../components/ErrorAlert";
import BarChart from "../charts/BarChart";
import LineChart from "../charts/LineChart";
import { MdFunctions } from "react-icons/md";

const formatBytes = (b) => b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${(b / 1024).toFixed(1)} KB`;

export default function LambdaMonitoring() {
  const [selected, setSelected] = useState(null);
  const { data: functions, loading, error, refetch } = useFetch(lambdaApi.getFunctions, [], 30000);
  const { query, setQuery, filtered } = useSearch(functions || [], ["name", "runtime"]);

  const { data: metrics, loading: metricsLoading } = useFetch(
    () => selected ? lambdaApi.getFunctionMetrics(selected.name) : Promise.resolve({ data: { invocations: [], errors: [], duration: [] } }),
    [selected?.name]
  );

  return (
    <div>
      <PageHeader title="Lambda Functions" subtitle="Monitor serverless function metrics" onRefresh={refetch} />
      {error && <ErrorAlert message={error} onRetry={refetch} />}

      <div className="mb-4 max-w-sm">
        <SearchBar value={query} onChange={setQuery} placeholder="Search functions..." />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-1 space-y-2">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} rows={3} />)
            : filtered?.map((fn) => (
                <button
                  key={fn.name}
                  onClick={() => setSelected(fn)}
                  className={`w-full text-left card hover:border-blue-400 transition-colors ${
                    selected?.name === fn.name ? "border-blue-500 ring-1 ring-blue-500" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                      <MdFunctions className="text-purple-600 dark:text-purple-400 text-xl" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{fn.name}</p>
                      <p className="text-xs text-gray-500">{fn.runtime}</p>
                      <p className="text-xs text-gray-400">{fn.memory} MB · {fn.timeout}s timeout</p>
                    </div>
                  </div>
                </button>
              ))}
          {!loading && filtered?.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-8">No functions found</p>
          )}
        </div>

        <div className="lg:col-span-2 space-y-5">
          {selected ? (
            <>
              <div className="card">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">{selected.name}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    ["Runtime", selected.runtime],
                    ["Memory", `${selected.memory} MB`],
                    ["Timeout", `${selected.timeout}s`],
                    ["Code Size", formatBytes(selected.codeSize)],
                    ["Last Modified", new Date(selected.lastModified).toLocaleDateString()],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                      <p className="text-xs text-gray-500">{k}</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white mt-0.5">{v}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Invocations (24h)</h3>
                {metricsLoading ? <div className="skeleton h-48 w-full" /> : (
                  <BarChart datapoints={metrics?.invocations || []} color="#8b5cf6" yLabel="Count" height={200} />
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="card">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Errors (24h)</h3>
                  {metricsLoading ? <div className="skeleton h-40 w-full" /> : (
                    <BarChart datapoints={metrics?.errors || []} color="#ef4444" yLabel="Count" height={160} />
                  )}
                </div>
                <div className="card">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Duration (24h)</h3>
                  {metricsLoading ? <div className="skeleton h-40 w-full" /> : (
                    <LineChart datapoints={metrics?.duration || []} color="#f59e0b" yLabel="ms" height={160} />
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="card flex items-center justify-center h-64">
              <p className="text-gray-400 text-sm">Select a function to view metrics</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

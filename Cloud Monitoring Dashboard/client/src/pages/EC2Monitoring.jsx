import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { useSearch } from "../hooks/useSearch";
import { ec2Api, cloudwatchApi, networkApi } from "../services/api";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import StatusBadge from "../components/StatusBadge";
import SkeletonCard from "../components/SkeletonCard";
import ErrorAlert from "../components/ErrorAlert";
import LineChart from "../charts/LineChart";
import MultiLineChart from "../charts/MultiLineChart";

export default function EC2Monitoring() {
  const [selected, setSelected] = useState(null);
  const { data: instances, loading, error, refetch } = useFetch(ec2Api.getInstances, [], 30000);
  const { query, setQuery, filtered } = useSearch(instances || [], ["name", "id", "type", "state"]);

  const { data: cpuData, loading: cpuLoading } = useFetch(
    () => selected ? cloudwatchApi.getCpu(selected.id) : Promise.resolve({ data: [] }),
    [selected?.id]
  );
  const { data: networkData, loading: netLoading } = useFetch(
    () => selected ? networkApi.getNetworkData(selected.id) : Promise.resolve({ data: { networkIn: [], networkOut: [] } }),
    [selected?.id]
  );

  return (
    <div>
      <PageHeader title="EC2 Instances" subtitle="Monitor your EC2 fleet" onRefresh={refetch} />
      {error && <ErrorAlert message={error} onRetry={refetch} />}

      <div className="mb-4 max-w-sm">
        <SearchBar value={query} onChange={setQuery} placeholder="Search instances..." />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-1 space-y-2">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} rows={3} />)
            : filtered?.map((inst) => (
                <button
                  key={inst.id}
                  onClick={() => setSelected(inst)}
                  className={`w-full text-left card hover:border-blue-400 transition-colors ${
                    selected?.id === inst.id ? "border-blue-500 ring-1 ring-blue-500" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{inst.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{inst.id}</p>
                      <p className="text-xs text-gray-400">{inst.type} · {inst.az}</p>
                    </div>
                    <StatusBadge status={inst.state} />
                  </div>
                  {inst.publicIp && (
                    <p className="text-xs text-gray-400 mt-2">IP: {inst.publicIp}</p>
                  )}
                </button>
              ))}
          {!loading && filtered?.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-8">No instances found</p>
          )}
        </div>

        <div className="lg:col-span-2 space-y-5">
          {selected ? (
            <>
              <div className="card">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {selected.name} — Details
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">
                  {[
                    ["Instance ID", selected.id],
                    ["Type", selected.type],
                    ["State", selected.state],
                    ["AZ", selected.az],
                    ["Platform", selected.platform],
                    ["Launch Time", new Date(selected.launchTime).toLocaleDateString()],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                      <p className="text-xs text-gray-500">{k}</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white mt-0.5">{v}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                  CPU Utilization (24h)
                </h3>
                {cpuLoading ? (
                  <div className="skeleton h-48 w-full" />
                ) : (
                  <LineChart datapoints={cpuData || []} color="#3b82f6" yLabel="%" height={200} />
                )}
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                  Network Traffic (24h)
                </h3>
                {netLoading ? (
                  <div className="skeleton h-48 w-full" />
                ) : (
                  <MultiLineChart
                    series={[
                      { label: "Network In", datapoints: networkData?.networkIn || [], color: "#10b981" },
                      { label: "Network Out", datapoints: networkData?.networkOut || [], color: "#f59e0b" },
                    ]}
                    height={220}
                  />
                )}
              </div>
            </>
          ) : (
            <div className="card flex items-center justify-center h-64">
              <p className="text-gray-400 text-sm">Select an instance to view metrics</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

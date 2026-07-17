import { MdComputer, MdPlayArrow, MdStop, MdNotifications, MdFunctions, MdStorage } from "react-icons/md";
import { useFetch } from "../hooks/useFetch";
import { dashboardApi, cloudwatchApi, ec2Api } from "../services/api";
import StatCard from "../components/StatCard";
import SkeletonCard from "../components/SkeletonCard";
import ErrorAlert from "../components/ErrorAlert";
import PageHeader from "../components/PageHeader";
import LineChart from "../charts/LineChart";
import StatusBadge from "../components/StatusBadge";

const REFRESH_MS = 30000;

export default function Dashboard() {
  const { data: summary, loading: sumLoading, error: sumError, refetch } = useFetch(
    dashboardApi.getSummary, [], REFRESH_MS
  );
  const { data: alarms, loading: alarmsLoading } = useFetch(cloudwatchApi.getAlarms, [], REFRESH_MS);
  const { data: instances, loading: ec2Loading } = useFetch(ec2Api.getInstances, [], REFRESH_MS);

  const cards = summary
    ? [
        { title: "Total EC2 Instances", value: summary.ec2.total, icon: MdComputer, gradient: "linear-gradient(135deg,#1d4ed8,#3b82f6)" },
        { title: "Running Instances", value: summary.ec2.running, icon: MdPlayArrow, gradient: "linear-gradient(135deg,#065f46,#10b981)" },
        { title: "Stopped Instances", value: summary.ec2.stopped, icon: MdStop, gradient: "linear-gradient(135deg,#991b1b,#ef4444)" },
        { title: "CloudWatch Alarms", value: summary.alarms.alarm, icon: MdNotifications, gradient: "linear-gradient(135deg,#92400e,#f59e0b)" },
        { title: "Lambda Functions", value: summary.lambda.total, icon: MdFunctions, gradient: "linear-gradient(135deg,#5b21b6,#8b5cf6)" },
        { title: "S3 Buckets", value: summary.s3.total, icon: MdStorage, gradient: "linear-gradient(135deg,#0e7490,#06b6d4)" },
      ]
    : [];

  return (
    <div>
      <PageHeader
        title="Dashboard Overview"
        subtitle="Real-time AWS infrastructure monitoring"
        onRefresh={refetch}
        lastUpdated={summary?.lastUpdated}
      />

      {sumError && <ErrorAlert message={sumError} onRetry={refetch} />}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {sumLoading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : cards.map((c) => <StatCard key={c.title} {...c} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <div className="card">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
            CloudWatch Alarms
          </h2>
          {alarmsLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, i) => <div key={i} className="skeleton h-10 w-full" />)}
            </div>
          ) : alarms?.length ? (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {alarms.map((alarm) => (
                <div key={alarm.name} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-xs">{alarm.name}</p>
                    <p className="text-xs text-gray-500">{alarm.metric}</p>
                  </div>
                  <StatusBadge status={alarm.state} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 text-center py-8">No alarms configured</p>
          )}
        </div>

        <div className="card">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
            EC2 Instance Status
          </h2>
          {ec2Loading ? (
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, i) => <div key={i} className="skeleton h-10 w-full" />)}
            </div>
          ) : instances?.length ? (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {instances.slice(0, 8).map((inst) => (
                <div key={inst.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{inst.name}</p>
                    <p className="text-xs text-gray-500">{inst.type} · {inst.az}</p>
                  </div>
                  <StatusBadge status={inst.state} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 text-center py-8">No EC2 instances found</p>
          )}
        </div>
      </div>

      <div className="card">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
          Infrastructure Summary
        </h2>
        <p className="text-xs text-gray-400 mb-4">Auto-refreshes every 30 seconds</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Alarms OK", value: summary?.alarms.ok ?? "—", color: "text-green-500" },
            { label: "Alarms ALARM", value: summary?.alarms.alarm ?? "—", color: "text-red-500" },
            { label: "Pending Instances", value: summary?.ec2.pending ?? "—", color: "text-yellow-500" },
            { label: "Insufficient Data", value: summary?.alarms.insufficient ?? "—", color: "text-gray-500" },
          ].map((item) => (
            <div key={item.label} className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
              <p className="text-xs text-gray-500 mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

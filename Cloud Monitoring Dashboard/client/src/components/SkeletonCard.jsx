export default function SkeletonCard({ rows = 3 }) {
  return (
    <div className="card space-y-3">
      <div className="skeleton h-4 w-1/3" />
      <div className="skeleton h-8 w-1/2" />
      {Array.from({ length: rows - 2 }).map((_, i) => (
        <div key={i} className="skeleton h-3 w-full" />
      ))}
    </div>
  );
}

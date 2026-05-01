import type { ReportStats as Stats } from "../api/recipes";

interface Props {
  stats: Stats;
}

export default function ReportStats({ stats }: Props) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Report Statistics</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Recipes" value={stats.total_recipes} />
        <StatCard label="Avg Prep Time" value={`${stats.avg_prep_time} min`} />
        <StatCard label="Avg Cook Time" value={`${stats.avg_cook_time} min`} />
        <StatCard label="Avg Servings" value={stats.avg_servings} />
      </div>

      {stats.cuisine_breakdown.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Recipes by Cuisine</h3>
          <div className="flex flex-wrap gap-2">
            {stats.cuisine_breakdown.map((cb) => (
              <span
                key={cb.cuisine_name}
                className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-700 text-sm rounded-full"
              >
                {cb.cuisine_name}
                <span className="font-bold">{cb.count}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 text-center">
      <p className="text-2xl font-bold text-indigo-600">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}

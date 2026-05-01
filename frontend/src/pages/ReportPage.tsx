import { useState } from "react";
import type { ReportResponse } from "../api/recipes";
import { fetchReport } from "../api/recipes";
import ReportFilters from "../components/ReportFilters";
import ReportStats from "../components/ReportStats";
import type { Recipe } from "../api/recipes";

export default function ReportPage() {
  const [report, setReport] = useState<ReportResponse | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSearch(params: Record<string, string | number>) {
    setLoading(true);
    try {
      setReport(await fetchReport(params));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Recipe Report</h1>

      <ReportFilters onSearch={handleSearch} />

      {loading && <p className="text-gray-500 text-center py-8">Loading report...</p>}

      {report && !loading && (
        <>
          <ReportStats stats={report.stats} />

          <div className="bg-white rounded-lg shadow overflow-x-auto">
            {report.recipes.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No recipes match the selected filters.
              </p>
            ) : (
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    {["Title", "Cuisine", "Prep (min)", "Cook (min)", "Servings", "Difficulty", "Date Added"].map(
                      (h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                        >
                          {h}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {report.recipes.map((r: Recipe) => (
                    <tr key={r.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">{r.title}</td>
                      <td className="px-4 py-3 text-gray-700">{r.cuisine_name}</td>
                      <td className="px-4 py-3 text-gray-700">{r.prep_time}</td>
                      <td className="px-4 py-3 text-gray-700">{r.cook_time}</td>
                      <td className="px-4 py-3 text-gray-700">{r.servings}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                            r.difficulty === "Easy"
                              ? "bg-green-100 text-green-800"
                              : r.difficulty === "Medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {r.difficulty}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{r.date_added}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
}

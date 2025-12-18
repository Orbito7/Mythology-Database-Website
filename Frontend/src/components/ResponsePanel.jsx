import { useState } from "react";

export default function ResponsePanel({ error, result }) {
  const [showJSON, setShowJSON] = useState(false);

  // Determine result type
  const isArray = Array.isArray(result) && result.length > 0;
  const isObject =
    result &&
    typeof result === "object" &&
    !Array.isArray(result) &&
    Object.keys(result).length > 0;
  const isMessage = typeof result === "string";

  return (
    <section className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-4">
      <h2 className="text-lg font-medium">Response</h2>

      {/* Error */}
      {error && (
        <div className="rounded-md bg-rose-500/10 border border-rose-500/50 px-3 py-2 text-sm text-rose-200">
          {error}
        </div>
      )}

      {/* No result */}
      {!error && !result && (
        <div className="rounded-md bg-slate-800/60 border border-slate-700 px-3 py-2 text-sm text-slate-300">
          No result yet.
        </div>
      )}

      {/* Array → Table */}
      {isArray && (
        <TableResult rows={result} />
      )}

      {/* Object → Key/Value cards (INSERT / DELETE / UPDATE) */}
      {isObject && !isArray && (
        <div className="bg-slate-800/60 border border-slate-700 rounded-lg p-4 space-y-2 text-sm">
          {Object.entries(result).map(([key, value]) => (
            <div key={key} className="flex gap-4">
              <span className="font-semibold text-slate-200 w-24">{key}:</span>
              <span className="text-slate-300">{String(value)}</span>
            </div>
          ))}
        </div>
      )}

      {/* Plain message string */}
      {isMessage && (
        <div className="rounded-md bg-slate-800/60 border border-slate-700 px-3 py-2 text-sm text-slate-300">
          {result}
        </div>
      )}

      {/* Toggle Raw JSON */}
      {result && (
        <div className="flex justify-end">
          <button
            className="text-xs text-blue-300 hover:text-blue-400 underline"
            onClick={() => setShowJSON(!showJSON)}
          >
            {showJSON ? "Hide Raw JSON" : "Show Raw JSON"}
          </button>
        </div>
      )}

      {/* Raw JSON viewer */}
      {showJSON && (
        <pre className="mt-2 max-h-80 overflow-auto rounded-md bg-slate-950 px-3 py-2 text-xs text-slate-100 border border-slate-800">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </section>
  );
}

/* Table renderer for array results */
function TableResult({ rows }) {
  if (!rows || rows.length === 0) return null;

  const columns = Object.keys(rows[0]);

  return (
    <div className="overflow-x-auto rounded-md border border-slate-800">
      <table className="min-w-full text-sm text-slate-200">
        <thead className="bg-slate-800/80">
          <tr>
            {columns.map((col) => (
              <th key={col} className="px-3 py-2 text-left font-semibold border-b border-slate-700">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-slate-900" : "bg-slate-950"}>
              {columns.map((col) => (
                <td key={col} className="px-3 py-2 border-b border-slate-800">
                  {String(row[col])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

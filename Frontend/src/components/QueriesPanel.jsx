// Frontend/src/components/QueriesPanel.jsx
import { useState } from "react";

export default function QueriesPanel({
  loading,
  onSelectionAll,
  onProjection,
  onJoin,
  onGroupBy,
  onHaving,
  onNestedAgg,
  onDivision,
}) {
  const [joinCulture, setJoinCulture] = useState("");
  const [joinCharacter, setJoinCharacter] = useState("");
  const [minMyths, setMinMyths] = useState("1");

  function handleJoin() {
    onJoin({ cultureName: joinCulture, characterName: joinCharacter });
  }

  function handleHaving() {
    const val = minMyths || "1";
    onHaving(val);
  }

  return (
    <section className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-4">
      <h2 className="text-lg font-medium">Queries</h2>

      <div className="flex flex-wrap gap-2 text-xs">
        <button
          onClick={onSelectionAll}
          className="rounded-md bg-slate-700 px-3 py-1 hover:bg-slate-600 disabled:opacity-60"
          disabled={loading}
        >
          Selection – All Themes
        </button>

        <button
          onClick={onProjection}
          className="rounded-md bg-slate-700 px-3 py-1 hover:bg-slate-600 disabled:opacity-60"
          disabled={loading}
        >
          Projection – Creatures
        </button>

        <button
          onClick={onGroupBy}
          className="rounded-md bg-slate-700 px-3 py-1 hover:bg-slate-600 disabled:opacity-60"
          disabled={loading}
        >
          Group By – Myth Count
        </button>

        <button
          onClick={onNestedAgg}
          className="rounded-md bg-slate-700 px-3 py-1 hover:bg-slate-600 disabled:opacity-60"
          disabled={loading}
        >
          Nested Aggregation
        </button>

        <button
          onClick={onDivision}
          className="rounded-md bg-slate-700 px-3 py-1 hover:bg-slate-600 disabled:opacity-60"
          disabled={loading}
        >
          Division – Cultures covering all themes
        </button>
      </div>

      {/* Join + Having controls */}
      <div className="grid gap-3 md:grid-cols-2 text-sm">
        <div className="space-y-2">
          <p className="text-slate-300 text-xs">
            Join Myths & Characters (at least one field required)
          </p>
          <div className="flex gap-2">
            <input
              placeholder="cultureName (e.g. Greek)"
              className="flex-1 rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs focus:outline-none focus:ring focus:ring-sky-500/60"
              value={joinCulture}
              onChange={(e) => setJoinCulture(e.target.value)}
            />
            <input
              placeholder="characterName (e.g. Zeus)"
              className="flex-1 rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs focus:outline-none focus:ring focus:ring-sky-500/60"
              value={joinCharacter}
              onChange={(e) => setJoinCharacter(e.target.value)}
            />
          </div>
          <button
            onClick={handleJoin}
            className="mt-1 rounded-md bg-slate-700 px-3 py-1 text-xs hover:bg-slate-600 disabled:opacity-60"
            disabled={loading}
          >
            Run Join
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-slate-300 text-xs">
            Having – Cultures with ≥ N myths
          </p>
          <div className="flex gap-2 items-center">
            <input
              type="number"
              min="1"
              className="w-24 rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs focus:outline-none focus:ring focus:ring-emerald-500/60"
              value={minMyths}
              onChange={(e) => setMinMyths(e.target.value)}
            />
            <button
              onClick={handleHaving}
              className="rounded-md bg-slate-700 px-3 py-1 text-xs hover:bg-slate-600 disabled:opacity-60"
              disabled={loading}
            >
              Run Having
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

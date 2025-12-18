import { useState } from "react";
import ResponsePanel from "./components/ResponsePanel";

// Helper to call backend API
async function apiRequest(path, options = {}) {
  const res = await fetch(path, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const msg = data?.error || `Request failed with status ${res.status}`;
    throw new Error(msg);
  }

  return data;
}

export default function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // ---- Insert deity form ----
  const [deityForm, setDeityForm] = useState({
    characterName: "",
    cultureName: "",
    locationName: "",
    epithet: "",
    rank: "",
  });

  // ---- Update character form ----
  const [updateForm, setUpdateForm] = useState({
    cultureName: "",
    characterName: "",
    locationName: "",
    epithet: "",
  });

  // ---- Delete myth form ----
  const [deleteForm, setDeleteForm] = useState({
    mythName: "",
    cultureName: "",
  });

  // ---- Theme selection filters ----
  const [themeFilter, setThemeFilter] = useState({
    cultureName: "",
    category: "",
  });

  // ---- Extra query inputs ----
  const [joinCulture, setJoinCulture] = useState("");
  const [joinCharacter, setJoinCharacter] = useState("");
  const [minMyths, setMinMyths] = useState("1");

  function startRequest(label) {
    setLoading(true);
    setError("");
    setResult({ _info: `Running ${label}...` });
  }

  function finishRequest(data) {
    setLoading(false);
    setResult(data);
  }

  function failRequest(err) {
    setLoading(false);
    setError(err.message || String(err));
  }

  // ---------- Handlers for forms ----------

  async function handleInsertDeity(e) {
    e.preventDefault();
    startRequest("Insert Deity");
    try {
      const data = await apiRequest("/api/insert", {
        method: "POST",
        body: JSON.stringify(deityForm),
      });
      finishRequest(data);
    } catch (err) {
      failRequest(err);
    }
  }

  async function handleUpdateCharacter(e) {
    e.preventDefault();
    startRequest("Update Character");
    try {
      const data = await apiRequest("/api/update", {
        method: "PUT",
        body: JSON.stringify(updateForm),
      });
      finishRequest(data);
    } catch (err) {
      failRequest(err);
    }
  }

  async function handleDeleteMyth(e) {
    e.preventDefault();
    startRequest("Delete Myth");
    try {
      const data = await apiRequest("/api/delete", {
        method: "DELETE",
        body: JSON.stringify(deleteForm),
      });
      finishRequest(data);
    } catch (err) {
      failRequest(err);
    }
  }

  // ---------- Handlers for query buttons ----------

  async function runSelectionAll() {
    startRequest("Select Themes (all)");
    try {
      const data = await apiRequest("/api/selection", { method: "GET" });
      finishRequest(data);
    } catch (err) {
      failRequest(err);
    }
  }

  async function runSelectionFiltered() {
    startRequest("Select Themes (with filters)");

    // Build filters array from inputs
    const filters = [];
    const trimmedCulture = themeFilter.cultureName.trim();
    const trimmedCategory = themeFilter.category.trim();

    if (!trimmedCulture && !trimmedCategory) {
      // if nothing provided, just reuse the "all" handler
      return runSelectionAll();
    }

    if (trimmedCulture) {
      filters.push({
        column: "cultureName",
        op: "=",
        value: trimmedCulture,
        join: trimmedCategory ? "AND" : undefined,
      });
    }

    if (trimmedCategory) {
      filters.push({
        column: "category",
        op: "=",
        value: trimmedCategory,
      });
    }

    try {
      const data = await apiRequest("/api/selection", {
        method: "POST",
        body: JSON.stringify({ filters }),
      });
      finishRequest(data);
    } catch (err) {
      failRequest(err);
    }
  }

  async function runProjection() {
    startRequest("Project Creatures");
    try {
      const data = await apiRequest("/api/projection", { method: "GET" });
      finishRequest(data);
    } catch (err) {
      failRequest(err);
    }
  }

  async function runJoin() {
    if (!joinCulture && !joinCharacter) {
      setError("Provide at least a cultureName or characterName for join.");
      return;
    }

    const params = new URLSearchParams();
    if (joinCulture) params.set("cultureName", joinCulture);
    if (joinCharacter) params.set("characterName", joinCharacter);

    startRequest("Join Myths + Characters");
    try {
      const data = await apiRequest(`/api/join?${params.toString()}`, {
        method: "GET",
      });
      finishRequest(data);
    } catch (err) {
      failRequest(err);
    }
  }

  async function runGroupBy() {
    startRequest("Group By Myths");
    try {
      const data = await apiRequest("/api/groupby", { method: "GET" });
      finishRequest(data);
    } catch (err) {
      failRequest(err);
    }
  }

  async function runHaving() {
    const val = minMyths || "1";
    startRequest(`Having Cultures (minMyths = ${val})`);
    try {
      const data = await apiRequest(`/api/having?minMyths=${val}`, {
        method: "GET",
      });
      finishRequest(data);
    } catch (err) {
      failRequest(err);
    }
  }

  async function runNestedAgg() {
    startRequest("Nested Aggregation");
    try {
      const data = await apiRequest("/api/nestedagg", { method: "GET" });
      finishRequest(data);
    } catch (err) {
      failRequest(err);
    }
  }

  async function runDivision() {
    startRequest("Division Query");
    try {
      const data = await apiRequest("/api/division", { method: "GET" });
      finishRequest(data);
    } catch (err) {
      failRequest(err);
    }
  }

  // ---------- UI ----------

  return (
    <div className="min-h-screen flex flex-col items-center p-6">
      <div className="w-full max-w-6xl space-y-6">
        {/* Header */}
        <header className="flex flex-col gap-2 border-b border-slate-800 pb-4 mb-2">
          <h1 className="text-2xl font-semibold">
            Mythology DB – Team 104 Demo
          </h1>
          <p className="text-sm text-slate-400">
            Simple UI to exercise our CPSC 304 queries (insert, update, delete,
            selection, projection, join, group by, having, nested agg, division)
          </p>
        </header>

        {/* Forms row */}
        <div className="grid gap-4 md:grid-cols-3">
          {/* Insert Deity */}
          <section className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
            <h2 className="text-lg font-medium">Insert Deity</h2>
            <form onSubmit={handleInsertDeity} className="space-y-2 text-sm">
              {[
                "characterName",
                "cultureName",
                "locationName",
                "epithet",
                "rank",
              ].map((field) => (
                <div key={field} className="space-y-1">
                  <label className="block text-slate-300 capitalize">
                    {field}
                  </label>
                  <input
                    className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-sm focus:outline-none focus:ring focus:ring-sky-500/60"
                    value={deityForm[field]}
                    onChange={(e) =>
                      setDeityForm((prev) => ({
                        ...prev,
                        [field]: e.target.value,
                      }))
                    }
                  />
                </div>
              ))}
              <button
                type="submit"
                className="mt-2 w-full rounded-md bg-sky-500 px-3 py-1.5 text-sm font-medium text-slate-950 hover:bg-sky-400 disabled:opacity-60"
                disabled={loading}
              >
                {loading ? "Working..." : "Insert Deity"}
              </button>
            </form>
          </section>

          {/* Update Character */}
          <section className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
            <h2 className="text-lg font-medium">Update Character</h2>
            <form
              onSubmit={handleUpdateCharacter}
              className="space-y-2 text-sm"
            >
              {["cultureName", "characterName", "locationName", "epithet"].map(
                (field) => (
                  <div key={field} className="space-y-1">
                    <label className="block text-slate-300 capitalize">
                      {field}
                    </label>
                    <input
                      className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-sm focus:outline-none focus:ring focus:ring-emerald-500/60"
                      value={updateForm[field]}
                      onChange={(e) =>
                        setUpdateForm((prev) => ({
                          ...prev,
                          [field]: e.target.value,
                        }))
                      }
                    />
                  </div>
                )
              )}
              <button
                type="submit"
                className="mt-2 w-full rounded-md bg-emerald-500 px-3 py-1.5 text-sm font-medium text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
                disabled={loading}
              >
                {loading ? "Working..." : "Update Character"}
              </button>
            </form>
          </section>

          {/* Delete Myth */}
          <section className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
            <h2 className="text-lg font-medium">Delete Myth</h2>
            <form onSubmit={handleDeleteMyth} className="space-y-2 text-sm">
              {["mythName", "cultureName"].map((field) => (
                <div key={field} className="space-y-1">
                  <label className="block text-slate-300 capitalize">
                    {field}
                  </label>
                  <input
                    className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-sm focus:outline-none focus:ring focus:ring-rose-500/60"
                    value={deleteForm[field]}
                    onChange={(e) =>
                      setDeleteForm((prev) => ({
                        ...prev,
                        [field]: e.target.value,
                      }))
                    }
                  />
                </div>
              ))}
              <button
                type="submit"
                className="mt-2 w-full rounded-md bg-rose-500 px-3 py-1.5 text-sm font-medium text-slate-950 hover:bg-rose-400 disabled:opacity-60"
                disabled={loading}
              >
                {loading ? "Working..." : "Delete Myth"}
              </button>
            </form>
          </section>
        </div>

        {/* Query buttons */}
        <section className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-4">
          <h2 className="text-lg font-medium">Queries</h2>

          <div className="flex flex-wrap gap-2 text-xs">
            <button
              onClick={runSelectionAll}
              className="rounded-md bg-slate-700 px-3 py-1 hover:bg-slate-600 disabled:opacity-60"
              disabled={loading}
            >
              Selection – All Themes
            </button>

            <button
              onClick={runProjection}
              className="rounded-md bg-slate-700 px-3 py-1 hover:bg-slate-600 disabled:opacity-60"
              disabled={loading}
            >
              Projection – Creatures
            </button>

            <button
              onClick={runGroupBy}
              className="rounded-md bg-slate-700 px-3 py-1 hover:bg-slate-600 disabled:opacity-60"
              disabled={loading}
            >
              Group By – Myth Count
            </button>

            <button
              onClick={runNestedAgg}
              className="rounded-md bg-slate-700 px-3 py-1 hover:bg-slate-600 disabled:opacity-60"
              disabled={loading}
            >
              Nested Aggregation
            </button>

            <button
              onClick={runDivision}
              className="rounded-md bg-slate-700 px-3 py-1 hover:bg-slate-600 disabled:opacity-60"
              disabled={loading}
            >
              Division – Cultures covering all themes
            </button>
          </div>

          {/* Selection filters for Theme */}
          <div className="mt-2 space-y-1 text-xs">
            <p className="text-slate-300">
              Selection – Themes (optional filters)
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <input
                placeholder="cultureName (e.g. Greek)"
                className="flex-1 min-w-[160px] rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs focus:outline-none focus:ring focus:ring-sky-500/60"
                value={themeFilter.cultureName}
                onChange={(e) =>
                  setThemeFilter((prev) => ({
                    ...prev,
                    cultureName: e.target.value,
                  }))
                }
              />
              <input
                placeholder="category (e.g. Emotion)"
                className="flex-1 min-w-[160px] rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs focus:outline-none focus:ring focus:ring-sky-500/60"
                value={themeFilter.category}
                onChange={(e) =>
                  setThemeFilter((prev) => ({
                    ...prev,
                    category: e.target.value,
                  }))
                }
              />
              <button
                onClick={runSelectionFiltered}
                className="rounded-md bg-slate-700 px-3 py-1 text-xs hover:bg-slate-600 disabled:opacity-60"
                disabled={loading}
              >
                Run Selection with Filters
              </button>
            </div>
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
                onClick={runJoin}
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
                  onClick={runHaving}
                  className="rounded-md bg-slate-700 px-3 py-1 text-xs hover:bg-slate-600 disabled:opacity-60"
                  disabled={loading}
                >
                  Run Having
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Result / Error display */}
        <ResponsePanel error={error} result={result} />
      </div>
    </div>
  );
}

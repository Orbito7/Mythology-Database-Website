// Frontend/src/components/forms/InsertDeityForm.jsx
import { useState } from "react";

export default function InsertDeityForm({ loading, onSubmit }) {
  const [form, setForm] = useState({
    characterName: "",
    cultureName: "",
    locationName: "",
    epithet: "",
    rank: "",
  });

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <section className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
      <h2 className="text-lg font-medium">Insert Deity</h2>
      <form onSubmit={handleSubmit} className="space-y-2 text-sm">
        {[
          "characterName",
          "cultureName",
          "locationName",
          "epithet",
          "rank",
        ].map((field) => (
          <div key={field} className="space-y-1">
            <label className="block text-slate-300 capitalize">{field}</label>
            <input
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-sm focus:outline-none focus:ring focus:ring-sky-500/60"
              value={form[field]}
              onChange={(e) => handleChange(field, e.target.value)}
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
  );
}

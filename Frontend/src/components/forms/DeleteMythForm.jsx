// Frontend/src/components/forms/DeleteMythForm.jsx
import { useState } from "react";

export default function DeleteMythForm({ loading, onSubmit }) {
  const [form, setForm] = useState({
    mythName: "",
    cultureName: "",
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
      <h2 className="text-lg font-medium">Delete Myth</h2>
      <form onSubmit={handleSubmit} className="space-y-2 text-sm">
        {["mythName", "cultureName"].map((field) => (
          <div key={field} className="space-y-1">
            <label className="block text-slate-300 capitalize">{field}</label>
            <input
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-sm focus:outline-none focus:ring focus:ring-rose-500/60"
              value={form[field]}
              onChange={(e) => handleChange(field, e.target.value)}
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
  );
}

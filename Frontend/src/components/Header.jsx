// Frontend/src/components/Header.jsx
export default function Header() {
  return (
    <header className="flex flex-col gap-2 border-b border-slate-800 pb-4 mb-2">
      <h1 className="text-2xl font-semibold">Mythology DB – Team 104 Demo</h1>
      <p className="text-sm text-slate-400">
        Simple UI to exercise our CPSC 304 queries (insert, update, delete,
        selection, projection, join, group by, having, nested agg, division)
      </p>
    </header>
  );
}

// Frontend/src/pages/DashboardPage.jsx
import InsertDeityForm from "../components/forms/InsertDeityForm.jsx";
import UpdateCharacterForm from "../components/forms/UpdateCharacterForm.jsx";
import DeleteMythForm from "../components/forms/DeleteMythForm.jsx";
import QueriesPanel from "../components/QueriesPanel.jsx";
import ResponsePanel from "../components/ResponsePanel.jsx";
import Header from "../components/Header.jsx";

export default function DashboardPage({
  loading,
  error,
  result,
  onInsertDeity,
  onUpdateCharacter,
  onDeleteMyth,
  onSelectionAll,
  onProjection,
  onJoin,
  onGroupBy,
  onHaving,
  onNestedAgg,
  onDivision,
}) {
  return (
    <div className="min-h-screen flex flex-col items-center p-6">
      <div className="w-full max-w-6xl space-y-6">
        <Header />

        {/* Forms row */}
        <div className="grid gap-4 md:grid-cols-3">
          <InsertDeityForm loading={loading} onSubmit={onInsertDeity} />
          <UpdateCharacterForm loading={loading} onSubmit={onUpdateCharacter} />
          <DeleteMythForm loading={loading} onSubmit={onDeleteMyth} />
        </div>

        <QueriesPanel
          loading={loading}
          onSelectionAll={onSelectionAll}
          onProjection={onProjection}
          onJoin={onJoin}
          onGroupBy={onGroupBy}
          onHaving={onHaving}
          onNestedAgg={onNestedAgg}
          onDivision={onDivision}
        />

        <ResponsePanel error={error} result={result} />
      </div>
    </div>
  );
}

export const STATUSES = ["Applied", "Online Assessment", "Interview", "Selected", "Rejected"];

export default function SearchFilter({ search, setSearch, statusFilter, setStatusFilter }) {
  return (
    <div className="toolbar">
      <input
        type="text"
        placeholder="Search by company or job title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="All">All statuses</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
    </div>
  );
}
const ITEMS = ["Applied", "Online Assessment", "Interview", "Selected", "Rejected"];

export default function StatsDashboard({ stats }) {
  if (!stats) return null;
  return (
    <div className="stats">
      <div className="stat-card total">
        <span className="stat-number">{stats.total}</span>
        <span className="stat-label">Total</span>
      </div>
      {ITEMS.map((s) => (
        <div key={s} className="stat-card">
          <span className="stat-number">{stats[s]}</span>
          <span className="stat-label">{s}</span>
        </div>
      ))}
    </div>
  );
}
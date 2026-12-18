import { STATUSES } from "./SearchFilter";

export default function JobList({ jobs, loading, onEdit, onDelete, onStatusChange }) {
  if (loading) return <p className="state-msg">Loading applications...</p>;
  if (jobs.length === 0)
    return <p className="state-msg">No applications found. Click "Add Application" to create one.</p>;

  return (
    <div className="job-list">
      {jobs.map((job) => (
        <div key={job._id} className="job-card">
          <div className="job-head">
            <div>
              <h3>{job.jobTitle}</h3>
              <p className="company">{job.company}</p>
            </div>
            <span className={`badge ${job.status.replace(/\s/g, "-").toLowerCase()}`}>{job.status}</span>
          </div>
          <p className="meta">
            {job.location} · {job.jobType} · Applied {new Date(job.applicationDate).toLocaleDateString()}
          </p>
          {job.jobDescription && <p className="text">{job.jobDescription}</p>}
          {job.notes && <p className="text notes">Notes: {job.notes}</p>}
          {job.jobUrl && (
            <a href={job.jobUrl} target="_blank" rel="noreferrer">View posting</a>
          )}
          <div className="job-actions">
            <select value={job.status} onChange={(e) => onStatusChange(job, e.target.value)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button className="btn secondary" onClick={() => onEdit(job)}>Edit</button>
            <button className="btn danger" onClick={() => onDelete(job)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
import { useCallback, useEffect, useState } from "react";
import StatsDashboard from "./components/StatsDashboard";
import SearchFilter from "./components/SearchFilter";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import { getJobs, getStats, createJob, updateJob, deleteJob, getErrorMessage } from "./api/jobsApi";
import "./App.css";

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const showNotice = (type, text) => {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 4000);
  };

  const loadStats = useCallback(async () => {
    try {
      setStats(await getStats());
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }, []);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      setJobs(await getJobs({ search, status: statusFilter }));
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const t = setTimeout(loadJobs, 300);
    return () => clearTimeout(t);
  }, [loadJobs]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const refresh = () => {
    loadJobs();
    loadStats();
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingJob(null);
  };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      if (editingJob) {
        await updateJob(editingJob._id, data);
        showNotice("success", "Application updated successfully");
      } else {
        await createJob(data);
        showNotice("success", "Application added successfully");
      }
      closeForm();
      refresh();
    } catch (err) {
      showNotice("error", getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (job) => {
    if (!window.confirm(`Delete application for ${job.company}?`)) return;
    try {
      await deleteJob(job._id);
      showNotice("success", "Application deleted");
      refresh();
    } catch (err) {
      showNotice("error", getErrorMessage(err));
    }
  };

  const handleStatusChange = async (job, status) => {
    try {
      await updateJob(job._id, { status });
      showNotice("success", `Status changed to ${status}`);
      refresh();
    } catch (err) {
      showNotice("error", getErrorMessage(err));
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Job Application Tracker</h1>
        <button
          className="btn primary"
          onClick={() => {
            setEditingJob(null);
            setShowForm(true);
          }}
        >
          + Add Application
        </button>
      </header>

      {notice && <div className={`notice ${notice.type}`}>{notice.text}</div>}
      {error && <div className="notice error">{error}</div>}

      <StatsDashboard stats={stats} />

      {showForm && (
        <JobForm
          key={editingJob ? editingJob._id : "new"}
          initialData={editingJob}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          submitting={submitting}
        />
      )}

      <SearchFilter
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />

      <JobList
        jobs={jobs}
        loading={loading}
        onEdit={(job) => {
          setEditingJob(job);
          setShowForm(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}
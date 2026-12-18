import { useState } from "react";
import { STATUSES } from "./SearchFilter";

const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract"];

const emptyForm = {
  company: "",
  jobTitle: "",
  jobDescription: "",
  applicationDate: new Date().toISOString().slice(0, 10),
  location: "",
  jobType: "Full-time",
  status: "Applied",
  jobUrl: "",
  notes: "",
};

export default function JobForm({ initialData, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState(
    initialData
          ? { ...emptyForm, ...initialData, applicationDate: initialData.applicationDate ? String(initialData.applicationDate).slice(0, 10) : "" }
      : emptyForm
  );
  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
};
  const validate = () => {
    const e = {};
    if (!form.company.trim()) e.company = "Company name is required";
    if (!form.jobTitle.trim()) e.jobTitle = "Job title is required";
    if (!form.location.trim()) e.location = "Location is required";
    if (!form.applicationDate) e.applicationDate = "Application date is required";
    if (form.jobUrl.trim() && !/^https?:\/\/.+/i.test(form.jobUrl.trim()))
      e.jobUrl = "URL must start with http:// or https://";
    return e;
  };

    const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      onSubmit({
        ...form,
        company: form.company.trim(),
        jobTitle: form.jobTitle.trim(),
        location: form.location.trim(),
        jobUrl: form.jobUrl.trim(),
      });
    }
  };

  return (
    <form className="job-form" onSubmit={handleSubmit} noValidate>
      <h2>{initialData ? "Edit Application" : "Add Application"}</h2>
      <div className="form-grid">
        <label>
          Company *
          <input name="company" value={form.company} onChange={handleChange} />
          {errors.company && <span className="field-error">{errors.company}</span>}
        </label>
        <label>
          Job Title *
          <input name="jobTitle" value={form.jobTitle} onChange={handleChange} />
          {errors.jobTitle && <span className="field-error">{errors.jobTitle}</span>}
        </label>
        <label>
          Location *
          <input name="location" value={form.location} onChange={handleChange} />
          {errors.location && <span className="field-error">{errors.location}</span>}
        </label>
        <label>
          Application Date *
          <input type="date" name="applicationDate" value={form.applicationDate} onChange={handleChange} />
          {errors.applicationDate && <span className="field-error">{errors.applicationDate}</span>}
        </label>
        <label>
          Job Type *
          <select name="jobType" value={form.jobType} onChange={handleChange}>
            {JOB_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="full">
          Job Posting URL
          <input name="jobUrl" value={form.jobUrl} onChange={handleChange} placeholder="https://..." />
          {errors.jobUrl && <span className="field-error">{errors.jobUrl}</span>}
        </label>
        <label className="full">
          Job Description
          <textarea name="jobDescription" rows="3" value={form.jobDescription} onChange={handleChange} />
        </label>
        <label className="full">
          Notes
          <textarea name="notes" rows="2" value={form.notes} onChange={handleChange} />
        </label>
      </div>
      <div className="form-actions">
        <button type="button" className="btn secondary" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn primary" disabled={submitting}>
          {submitting ? "Saving..." : initialData ? "Update" : "Add Application"}
        </button>
      </div>
    </form>
  );
}
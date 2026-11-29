
import { useState } from "react";

export default function ProjectForm({ addProject, onClose }) {
  const [projectName, setProjectName] = useState("");
  const [clientName, setClientName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!projectName.trim()) {
      return;
    }

    addProject(projectName.trim(), clientName.trim());

    setProjectName("");
    setClientName("");
    onClose();
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <span className="form-eyebrow">PROJECT MANAGEMENT</span>
          <h2>Create new project</h2>
          <p>Add a new printing job to your workspace.</p>
        </div>

        <button
          type="button"
          className="form-close"
          onClick={onClose}
          aria-label="Close project form"
        >
          ×
        </button>
      </div>

      <div className="form-field">
        <label htmlFor="projectName">Project name</label>
        <input
          type="text"
          id="projectName"
          placeholder="e.g. Business cards printing"
          value={projectName}
          onChange={(event) => setProjectName(event.target.value)}
          required
          autoFocus
        />
      </div>

      <div className="form-field">
        <label htmlFor="clientName">Client name</label>
        <input
          id="clientName"
          type="text"
          placeholder="Enter client name"
          value={clientName}
          onChange={(event) => setClientName(event.target.value)}
        />
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="form-cancel"
          onClick={onClose}
        >
          Cancel
        </button>

        <button type="submit" className="form-submit">
          Create project
        </button>
      </div>
    </form>
  );
}

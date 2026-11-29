
import StatCard from "./StatCard";
import { useState } from "react";

export default function Dashboard({
  projects,
  deleteProject,
  completeProject,
  editProject,
  activeProjects,
  completedProjects,
  pendingQuotes,
  approvedQuoteValue
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  function handleEdit(project) {
    const newName = window.prompt(
      "Enter the new project name:",
      project.name
    );

    if (newName && newName.trim()) {
      editProject(project._id, newName.trim());
    }
  }

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  return (
    <main className="dashboard">

      <section className="dashboard-heading">
        <div>
          <span className="dashboard-eyebrow">PRINTFLOW WORKSPACE</span>
          <h1>Business overview</h1>
          <p>Here's what's happening with your printing business.</p>
        </div>

        <div className="dashboard-date">
          <span>YOUR BUSINESS</span>
          <strong>At a glance</strong>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard
          label="Active projects"
          value={activeProjects}
        />

        <StatCard
          label="Completed projects"
          value={completedProjects}
        />

        <StatCard
          label="Pending quotes"
          value={pendingQuotes}
        />

        <StatCard
          label="Approved quote value"
          value={formatCurrency(approvedQuoteValue)}
        />
      </section>

      <section className="projects-section">

        <div className="projects-header">
          <div>
            <span className="section-eyebrow">WORK MANAGEMENT</span>
            <h2>Recent projects</h2>
            <p>Manage and keep track of your printing jobs.</p>
          </div>

          <span className="project-count">
            {projects.length} {projects.length === 1 ? "project" : "projects"}
          </span>
        </div>

        <div className="project-controls">
          <input
            className="project-search"
            type="search"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter projects by status"
          >
            <option value="All">All projects</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {projects.length === 0 ? (
          <div className="project-empty-state">
            <h3>No projects yet</h3>
            <p>Your printing jobs will appear here when you create your first project.</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="project-empty-state">
            <h3>No matching projects</h3>
            <p>Try another search term or change the status filter.</p>
          </div>
        ) : (
          <div className="projects-table-wrapper">
            <table className="projects-table">
              <thead>
                <tr>
                  <th>PROJECT</th>
                  <th>CLIENT</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredProjects.map((project) => (
                  <tr key={project._id}>
                    <td className="project-name-cell">
                      {project.name}
                    </td>

                    <td className="project-client-cell">
                      {project.client || "No client assigned"}
                    </td>

                    <td>
                      <span
                        className={`project-status ${
                          project.status === "Completed"
                            ? "completed"
                            : "active-status"
                        }`}
                      >
                        {project.status}
                      </span>
                    </td>

                    <td>
                      <div className="project-actions">
                        {project.status === "Active" && (
                          <button
                            className="action-complete"
                            onClick={() => completeProject(project._id)}
                          >
                            Complete
                          </button>
                        )}

                        <button
                          className="action-edit"
                          onClick={() => handleEdit(project)}
                        >
                          Edit
                        </button>

                        <button
                          className="action-delete"
                          onClick={() => deleteProject(project._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </section>
    </main>
  );
}

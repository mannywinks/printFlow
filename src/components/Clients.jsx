
import { useState } from "react"

export default function Clients({ clients, addClient, deleteClient, editClient }) {
  const [clientName, setClientName] = useState("")
  const [clientEmail, setClientEmail] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  function handleSubmit(event) {
    event.preventDefault()

    if (!clientName.trim() || !clientEmail.trim()) return

    addClient(clientName.trim(), clientEmail.trim())

    setClientName("")
    setClientEmail("")
  }

  function handleEdit(client) {
    const newName = window.prompt(
      "Enter the new client name:",
      client.name
    )

    if (newName && newName.trim()) {
      editClient(client._id, newName.trim())
    }
  }

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <main className="dashboard">
      <div className="dashboard-heading">
        <div>
          <span className="dashboard-eyebrow">RELATIONSHIP MANAGEMENT</span>
          <h1>Clients</h1>
          <p>Manage your client records and relationships.</p>
        </div>

        <div className="client-total">
          <span>Total clients</span>
          <strong>{clients.length}</strong>
        </div>
      </div>

      <section className="client-form-section">
        <div className="client-section-heading">
          <div>
            <h2>Add a new client</h2>
            <p>Save a client's contact information.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="client-form">
          <div className="form-field">
            <label htmlFor="clientName">Client name</label>
            <input
              id="clientName"
              type="text"
              placeholder="e.g. John Smith"
              value={clientName}
              onChange={event => setClientName(event.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="clientEmail">Email address</label>
            <input
              id="clientEmail"
              type="email"
              placeholder="e.g. john@email.com"
              value={clientEmail}
              onChange={event => setClientEmail(event.target.value)}
              required
            />
          </div>

          <button type="submit" className="client-submit">
            + Add client
          </button>
        </form>
      </section>

      <section className="clients-section">
        <div className="clients-header">
          <div>
            <span className="section-eyebrow">YOUR CONTACTS</span>
            <h2>All clients</h2>
          </div>

          <span className="project-count">
            {filteredClients.length} clients
          </span>
        </div>

        <div className="client-search-wrapper">
          <input
            type="search"
            className="project-search"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={event => setSearchTerm(event.target.value)}
          />
        </div>

        {clients.length === 0 ? (
          <div className="project-empty-state">
            <h3>No clients yet</h3>
            <p>Add your first client using the form above.</p>
          </div>
        ) : filteredClients.length === 0 ? (
          <div className="project-empty-state">
            <h3>No matching clients</h3>
            <p>Try searching with another name or email.</p>
          </div>
        ) : (
          <div className="projects-table-wrapper">
            <table className="projects-table">
              <thead>
                <tr>
                  <th>CLIENT</th>
                  <th>EMAIL ADDRESS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredClients.map(client => (
                  <tr key={client._id}>
                    <td>
                      <div className="client-name-cell">
                        <span className="client-avatar">
                          {client.name?.charAt(0).toUpperCase()}
                        </span>
                        <strong>{client.name}</strong>
                      </div>
                    </td>

                    <td className="client-email-cell">
                      {client.email}
                    </td>

                    <td>
                      <div className="project-actions">
                        <button
                          className="action-edit"
                          onClick={() => handleEdit(client)}
                        >
                          Edit
                        </button>

                        <button
                          className="action-delete"
                          onClick={() => deleteClient(client._id)}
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
  )
}

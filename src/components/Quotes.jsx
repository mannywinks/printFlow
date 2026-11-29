
import { useState } from "react"

export default function Quotes({
  quotes,
  addQuote,
  deleteQuote,
  updateQuoteStatus,
  editQuote
}) {
  const [clientName, setClientName] = useState("")
  const [amount, setAmount] = useState("")
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  const formatCurrency = value =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0
    }).format(Number(value) || 0)

  const pendingQuotes = quotes.filter(
    quote => quote.status === "Pending"
  ).length

  const approvedQuotes = quotes.filter(
    quote => quote.status === "Approved"
  ).length

  const approvedValue = quotes
    .filter(quote => quote.status === "Approved")
    .reduce((total, quote) => total + (Number(quote.amount) || 0), 0)

  function handleSubmit(event) {
    event.preventDefault()

    if (!clientName.trim()) {
      setError("Please enter a client name.")
      return
    }

    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid amount.")
      return
    }

    addQuote(clientName.trim(), amount)

    setClientName("")
    setAmount("")
    setError("")
  }

  function handleEdit(quote) {
    const newClient = window.prompt(
      "Enter client name:",
      quote.client
    )

    if (newClient === null || !newClient.trim()) return

    const newAmount = window.prompt(
      "Enter quote amount:",
      quote.amount
    )

    if (newAmount === null || Number(newAmount) <= 0) return

    editQuote(quote._id, newClient.trim(), newAmount)
  }

  function handleDelete(quoteId) {
    const shouldDelete = window.confirm(
      "Are you sure you want to delete this quote?"
    )

    if (shouldDelete) {
      deleteQuote(quoteId)
    }
  }

  const filteredQuotes = quotes.filter(quote =>
    quote.client.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <main className="dashboard">
      <div className="dashboard-heading">
        <div>
          <span className="dashboard-eyebrow">SALES MANAGEMENT</span>
          <h1>Quotes</h1>
          <p>Create, track and manage customer quotations.</p>
        </div>

        <div className="client-total">
          <span>Total quotes</span>
          <strong>{quotes.length}</strong>
        </div>
      </div>

      <section className="stats-grid quote-stats">
        <article className="stat-card">
          <p>Total quotes</p>
          <h2>{quotes.length}</h2>
          <span>All customer quotations</span>
        </article>

        <article className="stat-card">
          <p>Pending quotes</p>
          <h2>{pendingQuotes}</h2>
          <span>Awaiting customer response</span>
        </article>

        <article className="stat-card">
          <p>Approved quotes</p>
          <h2>{approvedQuotes}</h2>
          <span>Accepted by customers</span>
        </article>

        <article className="stat-card">
          <p>Approved value</p>
          <h2 className="quote-value">
            {formatCurrency(approvedValue)}
          </h2>
          <span>Total value of approved quotes</span>
        </article>
      </section>

      <section className="client-form-section">
        <div className="client-section-heading">
          <h2>Create a new quote</h2>
          <p>Enter the customer and quotation amount.</p>
        </div>

        {error && <p className="form-error">{error}</p>}

        <form onSubmit={handleSubmit} className="client-form">
          <div className="form-field">
            <label htmlFor="quoteClient">Client name</label>
            <input
              id="quoteClient"
              type="text"
              placeholder="Enter client name"
              value={clientName}
              onChange={event => setClientName(event.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="quoteAmount">Quote amount (₦)</label>
            <input
              id="quoteAmount"
              type="number"
              placeholder="e.g. 50000"
              value={amount}
              onChange={event => setAmount(event.target.value)}
              min="1"
              step="1"
              required
            />
          </div>

          <button type="submit" className="client-submit">
            + Create quote
          </button>
        </form>
      </section>

      <section className="clients-section">
        <div className="clients-header">
          <div>
            <span className="section-eyebrow">QUOTATION RECORDS</span>
            <h2>All quotes</h2>
          </div>

          <span className="project-count">
            {filteredQuotes.length} quotes
          </span>
        </div>

        <div className="client-search-wrapper">
          <input
            type="search"
            className="project-search"
            placeholder="Search by client name..."
            value={searchTerm}
            onChange={event => setSearchTerm(event.target.value)}
          />
        </div>

        {quotes.length === 0 ? (
          <div className="project-empty-state">
            <h3>No quotes yet</h3>
            <p>Create your first customer quote using the form above.</p>
          </div>
        ) : filteredQuotes.length === 0 ? (
          <div className="project-empty-state">
            <h3>No matching quotes</h3>
            <p>Try searching with another client name.</p>
          </div>
        ) : (
          <div className="projects-table-wrapper">
            <table className="projects-table">
              <thead>
                <tr>
                  <th>CLIENT</th>
                  <th>AMOUNT</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredQuotes.map(quote => (
                  <tr key={quote._id}>
                    <td>
                      <div className="client-name-cell">
                        <span className="client-avatar">
                          {quote.client?.charAt(0).toUpperCase()}
                        </span>
                        <strong>{quote.client}</strong>
                      </div>
                    </td>

                    <td className="quote-amount-cell">
                      {formatCurrency(quote.amount)}
                    </td>

                    <td>
                      <select
                        className={`quote-status-select ${quote.status.toLowerCase()}-quote-status`}
                        value={quote.status}
                        onChange={event =>
                          updateQuoteStatus(quote._id, event.target.value)
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>

                    <td>
                      <div className="project-actions">
                        <button
                          className="action-edit"
                          onClick={() => handleEdit(quote)}
                        >
                          Edit
                        </button>

                        <button
                          className="action-delete"
                          onClick={() => handleDelete(quote._id)}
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

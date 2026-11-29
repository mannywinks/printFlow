
import { useState } from "react"

export default function Settings({ settings, setSettings }) {
  const [formData, setFormData] = useState({
    businessName: settings.businessName || "",
    email: settings.email || ""
  })

  const [message, setMessage] = useState("")

  function handleChange(event) {
    const { name, value } = event.target

    setFormData(previousData => ({
      ...previousData,
      [name]: value
    }))

    setMessage("")
  }

  function handleSubmit(event) {
    event.preventDefault()

    setSettings(formData)
    setMessage("Settings saved successfully.")
  }

  return (
    <main className="dashboard">
      <div className="dashboard-heading">
        <div>
          <span className="dashboard-eyebrow">WORKSPACE PREFERENCES</span>
          <h1>Settings</h1>
          <p>Manage your business information and workspace details.</p>
        </div>
      </div>

      <div className="settings-layout">
        <section className="settings-card">
          <div className="settings-header">
            <div className="settings-icon">⚙</div>
            <div>
              <h2>Business information</h2>
              <p>Update the details associated with your printing business.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="settings-field">
              <label htmlFor="businessName">Business name</label>
              <input
                id="businessName"
                name="businessName"
                type="text"
                placeholder="e.g. PrintFlow Studio"
                value={formData.businessName}
                onChange={handleChange}
                required
              />
              <small>This is the name of your business workspace.</small>
            </div>

            <div className="settings-field">
              <label htmlFor="businessEmail">Business email address</label>
              <input
                id="businessEmail"
                name="email"
                type="email"
                placeholder="business@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <small>Use an email address customers can reach you on.</small>
            </div>

            <div className="settings-actions">
              <button type="submit" className="settings-save">
                Save changes
              </button>

              {message && (
                <p className="success-message">{message}</p>
              )}
            </div>
          </form>
        </section>

        <aside className="settings-info-card">
          <span className="settings-info-icon">✦</span>
          <h3>Your workspace</h3>
          <p>
            Keep your business information up to date so PrintFlow
            reflects the identity of your printing business.
          </p>
          <div className="settings-info-divider"></div>
          <span className="settings-info-label">CURRENT BUSINESS</span>
          <strong>{formData.businessName || "Your business name"}</strong>
        </aside>
      </div>
    </main>
  )
}

import React from 'react'

/**
 * Branded logo for the admin login screen — replaces Payload's
 * default graphic. The AS monogram matches the site header badge.
 * Styles live in app/(payload)/admin/custom.css (.pf-logo*).
 */
export function AdminLogo() {
  return (
    <div className="pf-logo">
      <span className="pf-logo-badge">AS</span>
      <span className="pf-logo-text">
        <span className="pf-logo-name">
          Ahmad Sajid<span className="pf-logo-stop">.</span>
        </span>
        <span className="pf-logo-sub">Portfolio Admin</span>
      </span>
    </div>
  )
}

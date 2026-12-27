const BillingDrawer = ({ open = false, onClose }) => {
  if (!open) return null

  return (
    <aside className="billing-drawer" aria-label="Billing">
      <button type="button" onClick={onClose}>Close</button>
      <h2>Billing</h2>
      <p>Manage your plan and credits here.</p>
    </aside>
  )
}

export default BillingDrawer

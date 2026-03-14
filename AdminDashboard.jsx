export default function AdminDashboard() {
  return (
    <section className="page">
      <div className="container">
        <div className="page-header">
          <p className="eyebrow">Management Portal</p>
          <h1>Admin Dashboard</h1>
          <p>
            This area is for restaurant managers to monitor operations and
            review important business data.
          </p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h2>Reservations</h2>
            <p>View upcoming bookings, customer names, and reservation times.</p>
          </div>

          <div className="dashboard-card">
            <h2>Customers</h2>
            <p>Search customer records and view reservation history.</p>
          </div>

          <div className="dashboard-card">
            <h2>Employees</h2>
            <p>Manage employee records, roles, and contact details.</p>
          </div>

          <div className="dashboard-card">
            <h2>Inventory Shipments</h2>
            <p>Track incoming stock shipments and current inventory items.</p>
          </div>

          <div className="dashboard-card">
            <h2>Sales Reports</h2>
            <p>Review sales activity and sales tax summary information.</p>
          </div>

          <div className="dashboard-card">
            <h2>Restaurant Settings</h2>
            <p>Update hours of operation, phone number, and business details.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
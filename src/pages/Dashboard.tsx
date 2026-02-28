import { Link } from 'react-router-dom';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <main className="dashboard-page">
      <section className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="dashboard-description">
          Overview of key metrics and quick access to application features
        </p>
      </section>

      <section className="summary-cards">
        <div className="summary-card">
          <h3>Total Records</h3>
          <p className="metric-value">10</p>
          <p className="metric-label">Data entries in table</p>
        </div>

        <div className="summary-card">
          <h3>Active Users</h3>
          <p className="metric-value">7</p>
          <p className="metric-label">Currently active</p>
        </div>

        <div className="summary-card">
          <h3>Departments</h3>
          <p className="metric-value">5</p>
          <p className="metric-label">Unique departments</p>
        </div>

        <div className="summary-card">
          <h3>Avg Performance</h3>
          <p className="metric-value">85%</p>
          <p className="metric-label">Overall rating</p>
        </div>
      </section>

      <section className="quick-access">
        <h2>Quick Access</h2>
        <div className="quick-access-links">
          <Link to="/table" className="quick-access-card">
            <h3>View Data Table</h3>
            <p>Browse and interact with the complete data table</p>
          </Link>

          <Link to="/table#form" className="quick-access-card">
            <h3>Submit Form</h3>
            <p>Fill out and submit the interactive form</p>
          </Link>
        </div>
      </section>

      <section className="performance-indicators">
        <h2>Performance Indicators</h2>
        <div className="performance-grid">
          <div className="performance-card">
            <h4>First Contentful Paint</h4>
            <p className="performance-value">1.2s</p>
            <span className="performance-status good">Good</span>
          </div>

          <div className="performance-card">
            <h4>Largest Contentful Paint</h4>
            <p className="performance-value">2.1s</p>
            <span className="performance-status good">Good</span>
          </div>

          <div className="performance-card">
            <h4>Time to Interactive</h4>
            <p className="performance-value">3.0s</p>
            <span className="performance-status good">Good</span>
          </div>

          <div className="performance-card">
            <h4>Cumulative Layout Shift</h4>
            <p className="performance-value">0.05</p>
            <span className="performance-status good">Good</span>
          </div>
        </div>
        <p className="performance-note">
          Note: Performance metrics are placeholder values. Run Lighthouse audits for actual measurements.
        </p>
      </section>
    </main>
  );
}

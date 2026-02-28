import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <main className="home-page">
      <section className="welcome-section">
        <h1>Welcome to React Vite Performance App</h1>
        <p className="description">
          A modern React application built with Vite that demonstrates best practices 
          in component architecture, performance optimization, and comprehensive testing. 
          This application showcases data visualization, form handling, and integrated 
          performance monitoring tools.
        </p>
      </section>

      <section className="features-section">
        <h2>Features</h2>
        <ul>
          <li>Interactive data table with semantic HTML and accessibility support</li>
          <li>Form interface with validation and user feedback</li>
          <li>Performance monitoring with React Profiler integration</li>
          <li>Lighthouse CI for automated performance audits</li>
          <li>Code splitting and lazy loading for optimal performance</li>
        </ul>
      </section>

      <section className="navigation-section">
        <h2>Explore the Application</h2>
        <div className="page-links">
          <div className="page-link-card">
            <h3>
              <Link to="/dashboard">Dashboard</Link>
            </h3>
            <p>View summary information and performance indicators</p>
          </div>
          <div className="page-link-card">
            <h3>
              <Link to="/table">Data Table</Link>
            </h3>
            <p>Explore interactive data table and form components</p>
          </div>
        </div>
      </section>
    </main>
  );
}

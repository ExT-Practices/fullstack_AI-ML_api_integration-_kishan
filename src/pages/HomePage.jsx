import { Link } from 'react-router-dom';
import { API_BASE_URL, RESOURCES } from '../config/resources';
import './HomePage.css';

/**
 * Landing page listing all 6 JSONPlaceholder routes so users can jump to any resource.
 */
function HomePage() {
  return (
    <section className="home-container">
      <header className="home-hero">
        <h1>JSONPlaceholder API Explorer</h1>
        <p>
          Select any of the 6 routes below to browse, search, filter, and open
          individual items from <code>{API_BASE_URL}</code>.
        </p>
      </header>

      <div className="home-grid">
        {RESOURCES.map((resource) => (
          <Link
            key={resource.key}
            to={resource.path}
            className="home-route-card"
          >
            <div className="home-card-top">
              <span className="home-route-path">{resource.path}</span>
              <span className="home-route-count">{resource.countLabel}</span>
            </div>
            <h2>{resource.label}</h2>
            <p>{resource.description}</p>
            <span className="home-card-cta">Open {resource.label} →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default HomePage;

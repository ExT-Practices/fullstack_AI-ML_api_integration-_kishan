import { NavLink } from 'react-router-dom';
import { RESOURCES } from '../config/resources';
import './Navbar.css';

/**
 * Top navigation bar linking to Home and all 6 JSONPlaceholder routes.
 */
function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand" end>
          API Explorer
        </NavLink>
        <nav className="navbar-links" aria-label="Primary navigation">
          <NavLink
            to="/"  end className={({ isActive }) =>isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Home
          </NavLink>
          {RESOURCES.map((resource) => (
            <NavLink
              key={resource.key}
              to={resource.path}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {resource.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

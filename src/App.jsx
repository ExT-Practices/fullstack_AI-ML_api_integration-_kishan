import { Fragment } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import { RESOURCES } from './config/resources';
import HomePage from './pages/HomePage';
import ResourceDetailPage from './pages/ResourceDetailPage';
import ResourceListPage from './pages/ResourceListPage';

function NotFoundPage() {
  return (
    <section className="not-found">
      <h1>Page Not Found</h1>
      <p>That route does not exist.</p>
      <Link to="/">Go back to Home</Link>
    </section>
  );
}

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {RESOURCES.map((resource) => (
            <Fragment key={resource.key}>
              <Route
                path={resource.path}
                element={<ResourceListPage resourceKey={resource.key} />}
              />
              <Route
                path={`${resource.path}/:id`}
                element={<ResourceDetailPage resourceKey={resource.key} />}
              />
            </Fragment>
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

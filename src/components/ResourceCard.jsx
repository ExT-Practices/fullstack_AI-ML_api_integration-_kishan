import { Link } from 'react-router-dom';
import PhotoPreview from './PhotoPreview';

const CARD_RENDERERS = {
  posts: (item) => (
    <>
      <div className="card-meta">
        <span className="card-id">Post #{item.id}</span>
        <span className="card-tag">User {item.userId}</span>
      </div>
      <h2 className="card-title">{item.title}</h2>
      <p className="card-body">{item.body}</p>
    </>
  ),
  comments: (item) => (
    <>
      <div className="card-meta">
        <span className="card-id">Comment #{item.id}</span>
        <span className="card-tag">Post {item.postId}</span>
      </div>
      <h2 className="card-title">{item.name}</h2>
      <p className="card-subtitle">{item.email}</p>
      <p className="card-body">{item.body}</p>
    </>
  ),
  albums: (item) => (
    <>
      <div className="card-meta">
        <span className="card-id">Album #{item.id}</span>
        <span className="card-tag">User {item.userId}</span>
      </div>
      <h2 className="card-title">{item.title}</h2>
    </>
  ),
  photos: (item) => (
    <>
      <PhotoPreview
        src={item.thumbnailUrl}
        alt={item.title}
        className="card-photo"
      />
      <div className="card-meta">
        <span className="card-id">Photo #{item.id}</span>
        <span className="card-tag">Album {item.albumId}</span>
      </div>
      <h2 className="card-title">{item.title}</h2>
    </>
  ),
  todos: (item) => (
    <>
      <div className="card-meta">
        <span className="card-id">Todo #{item.id}</span>
        <span className={item.completed ? 'badge badge-done' : 'badge badge-pending'}>
          {item.completed ? 'Completed' : 'Pending'}
        </span>
      </div>
      <h2 className="card-title">{item.title}</h2>
      <p className="card-subtitle">User {item.userId}</p>
    </>
  ),
  users: (item) => (
    <>
      <div className="card-meta">
        <span className="card-id">User #{item.id}</span>
        <span className="card-tag">@{item.username}</span>
      </div>
      <h2 className="card-title">{item.name}</h2>
      <p className="card-subtitle">{item.email}</p>
      <p className="card-body">
        {item.company?.name} • {item.address?.city}
      </p>
    </>
  ),
};

/**
 * Clickable resource summary card linking to the single-item detail route.
 */
function ResourceCard({ resourceKey, item }) {
  const renderContent = CARD_RENDERERS[resourceKey];

  return (
    <Link to={`/${resourceKey}/${item.id}`} className="resource-card">
      {renderContent ? renderContent(item) : null}
      <span className="card-link-hint">View details →</span>
    </Link>
  );
}

export default ResourceCard;

import { Link, useParams } from 'react-router-dom';
import PhotoPreview from '../components/PhotoPreview';
import { API_BASE_URL, RESOURCE_MAP } from '../config/resources';
import { useFetch } from '../hooks/useFetch';
import './ResourceDetailPage.css';

/**
 * Renders related items (such as a post's comments or an album's photos) with links to their detail pages.
 */
function RelatedList({ title, url, itemPathPrefix, renderLabel }) {
  const { data, loading, error } = useFetch(url);
  const items = Array.isArray(data) ? data : [];

  return (
    <section className="detail-related">
      <h2>
        {title} {!loading && !error ? `(${items.length})` : ''}
      </h2>
      {loading && <p className="detail-muted">Loading related items...</p>}
      {error && <p className="detail-error">{error}</p>}
      {!loading && !error && items.length > 0 && (
        <ul className="related-list">
          {items.map((item) => (
            <li key={item.id}>
              <Link to={`${itemPathPrefix}/${item.id}`} className="related-link">
                {renderLabel(item)}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

const DETAIL_RENDERERS = {
  posts: (item) => (
    <>
      <div className="detail-meta">
        <span className="detail-badge">Post #{item.id}</span>
        <Link to={`/users/${item.userId}`} className="detail-parent-link">
          Author: User {item.userId} →
        </Link>
      </div>
      <h1 className="detail-title">{item.title}</h1>
      <p className="detail-body">{item.body}</p>
      <RelatedList
        title="Comments on this Post"
        url={`${API_BASE_URL}/posts/${item.id}/comments`}
        itemPathPrefix="/comments"
        renderLabel={(comment) => `#${comment.id} — ${comment.name} (${comment.email})`}
      />
    </>
  ),
  comments: (item) => (
    <>
      <div className="detail-meta">
        <span className="detail-badge">Comment #{item.id}</span>
        <Link to={`/posts/${item.postId}`} className="detail-parent-link">
          View Post #{item.postId} →
        </Link>
      </div>
      <h1 className="detail-title">{item.name}</h1>
      <p className="detail-subtitle">{item.email}</p>
      <p className="detail-body">{item.body}</p>
    </>
  ),
  albums: (item) => (
    <>
      <div className="detail-meta">
        <span className="detail-badge">Album #{item.id}</span>
        <Link to={`/users/${item.userId}`} className="detail-parent-link">
          Owner: User {item.userId} →
        </Link>
      </div>
      <h1 className="detail-title">{item.title}</h1>
      <RelatedList
        title="Photos in this Album"
        url={`${API_BASE_URL}/albums/${item.id}/photos`}
        itemPathPrefix="/photos"
        renderLabel={(photo) => `#${photo.id} — ${photo.title}`}
      />
    </>
  ),
  photos: (item) => (
    <>
      <div className="detail-meta">
        <span className="detail-badge">Photo #{item.id}</span>
        <Link to={`/albums/${item.albumId}`} className="detail-parent-link">
          View Album #{item.albumId} →
        </Link>
      </div>
      <h1 className="detail-title">{item.title}</h1>
      <div className="detail-photo-wrap">
        <PhotoPreview src={item.url} alt={item.title} className="detail-photo" />
      </div>
      <dl className="detail-fields">
        <div>
          <dt>Image URL</dt>
          <dd>
            <a href={item.url} target="_blank" rel="noreferrer">
              {item.url}
            </a>
          </dd>
        </div>
        <div>
          <dt>Thumbnail URL</dt>
          <dd>
            <a href={item.thumbnailUrl} target="_blank" rel="noreferrer">
              {item.thumbnailUrl}
            </a>
          </dd>
        </div>
      </dl>
    </>
  ),
  todos: (item) => (
    <>
      <div className="detail-meta">
        <span className="detail-badge">Todo #{item.id}</span>
        <Link to={`/users/${item.userId}`} className="detail-parent-link">
          Assigned to: User {item.userId} →
        </Link>
      </div>
      <h1 className="detail-title">{item.title}</h1>
      <p className="detail-status-line">
        Status:{' '}
        <span className={item.completed ? 'badge badge-done' : 'badge badge-pending'}>
          {item.completed ? 'Completed' : 'Pending'}
        </span>
      </p>
    </>
  ),
  users: (item) => (
    <>
      <div className="detail-meta">
        <span className="detail-badge">User #{item.id}</span>
        <span className="detail-username">@{item.username}</span>
      </div>
      <h1 className="detail-title">{item.name}</h1>
      <dl className="detail-fields">
        <div>
          <dt>Email</dt>
          <dd>{item.email}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{item.phone}</dd>
        </div>
        <div>
          <dt>Website</dt>
          <dd>{item.website}</dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd>
            {item.address
              ? `${item.address.suite}, ${item.address.street}, ${item.address.city} (${item.address.zipcode})`
              : 'N/A'}
          </dd>
        </div>
        <div>
          <dt>Company</dt>
          <dd>
            {item.company
              ? `${item.company.name} — "${item.company.catchPhrase}"`
              : 'N/A'}
          </dd>
        </div>
      </dl>
      <RelatedList
        title="Posts by this User"
        url={`${API_BASE_URL}/users/${item.id}/posts`}
        itemPathPrefix="/posts"
        renderLabel={(post) => `#${post.id} — ${post.title}`}
      />
      <RelatedList
        title="Albums by this User"
        url={`${API_BASE_URL}/users/${item.id}/albums`}
        itemPathPrefix="/albums"
        renderLabel={(album) => `#${album.id} — ${album.title}`}
      />
      <RelatedList
        title="Todos for this User"
        url={`${API_BASE_URL}/users/${item.id}/todos`}
        itemPathPrefix="/todos"
        renderLabel={(todo) =>
          `#${todo.id} — ${todo.title} [${todo.completed ? 'Completed' : 'Pending'}]`
        }
      />
    </>
  ),
};

/**
 * Displays a single resource item fetched from `/{resourceKey}/{id}`.
 */
function ResourceDetailPage({ resourceKey }) {
  const { id } = useParams();
  const resource = RESOURCE_MAP[resourceKey];
  const endpointUrl =
    resource && id ? `${API_BASE_URL}${resource.path}/${id}` : null;

  const { data: item, loading, error } = useFetch(endpointUrl);

  if (!resource) {
    return (
      <section className="detail-container">
        <p className="detail-error">Unknown resource type.</p>
        <Link to="/" className="detail-back-link">
          ← Back to Home
        </Link>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="detail-container">
        <p className="detail-muted">
          Loading {resource.singularLabel.toLowerCase()} #{id}...
        </p>
      </section>
    );
  }

  if (error || !item || !item.id) {
    return (
      <section className="detail-container">
        <Link to={resource.path} className="detail-back-link">
          ← Back to {resource.label}
        </Link>
        <p className="detail-error">
          {error || `${resource.singularLabel} #${id} was not found.`}
        </p>
      </section>
    );
  }

  const renderDetail = DETAIL_RENDERERS[resource.key];

  return (
    <section className="detail-container">
      <div className="detail-nav">
        <Link to={resource.path} className="detail-back-link">
          ← Back to {resource.label}
        </Link>
        <span className="detail-endpoint">{endpointUrl}</span>
      </div>

      <article className="detail-card">
        {renderDetail ? renderDetail(item) : null}
      </article>
    </section>
  );
}

export default ResourceDetailPage;

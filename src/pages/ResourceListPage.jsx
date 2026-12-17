import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ResourceCard from '../components/ResourceCard';
import { API_BASE_URL, RESOURCE_MAP } from '../config/resources';
import { useFetch } from '../hooks/useFetch';
import './ResourceListPage.css';

/**
 * Displays any of the 6 JSONPlaceholder collection routes with search, filters, sorting, and pagination.
 */
function ResourceListPage({ resourceKey }) {
  const resource = RESOURCE_MAP[resourceKey];
  const { data, loading, error } = useFetch(
    resource ? `${API_BASE_URL}${resource.path}` : null
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [filterValues, setFilterValues] = useState({});
  const [sortBy, setSortBy] = useState('id-asc');
  const [page, setPage] = useState(1);

  useEffect(() => {
    setSearchQuery('');
    setFilterValues({});  
    setSortBy('id-asc');
    setPage(1);
  }, [resourceKey]);

  const items = Array.isArray(data) ? data : [];

  const filterOptions = useMemo(() => {
    if (!resource) {
      return {};
    }

    const result = {};
    for (const filter of resource.filters) {
      if (filter.staticOptions) {
        result[filter.id] = filter.staticOptions;
        continue;
      }

      const unique = Array.from(
        new Set(items.map((item) => filter.getValue(item)).filter(Boolean))
      );

      unique.sort((a, b) =>
        filter.numeric ? Number(a) - Number(b) : a.localeCompare(b)
      );

      result[filter.id] = unique.map((value) => ({
        value,
        label: filter.prefix ? `${filter.prefix} ${value}` : value,
      }));
    }

    return result;
  }, [items, resource]);

  const filteredItems = useMemo(() => {
    if (!resource) {
      return [];
    }

    const normalizedQuery = searchQuery.trim().toLowerCase();

    const matches = items.filter((item) => {
      for (const filter of resource.filters) {
        const selected = filterValues[filter.id] || 'all';
        if (selected !== 'all' && filter.getValue(item) !== selected) {
          return false;
        }
      }

      if (!normalizedQuery) {
        return true;
      }

      return resource
        .getSearchableText(item)
        .some((field) => field && field.toLowerCase().includes(normalizedQuery));
    });

    const sortField = resource.sortField;
    return [...matches].sort((a, b) => {
      switch (sortBy) {
        case 'id-desc':
          return b.id - a.id;
        case 'alpha-asc':
          return (a[sortField] || '').localeCompare(b[sortField] || '');
        case 'alpha-desc':
          return (b[sortField] || '').localeCompare(a[sortField] || '');
        case 'id-asc':
        default:
          return a.id - b.id;
      }
    });
  }, [items, resource, searchQuery, filterValues, sortBy]);

  if (!resource) {
    return (
      <section className="resource-container">
        <p className="resource-status resource-error">Unknown resource route.</p>
      </section>
    );
  }

  const pageSize = resource.pageSize || 100;
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const visibleItems = filteredItems.slice(startIndex, startIndex + pageSize);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    sortBy !== 'id-asc' ||
    Object.values(filterValues).some((val) => val && val !== 'all');

  const handleFilterChange = (filterId, value) => {
    setFilterValues((prev) => ({ ...prev, [filterId]: value }));
    setPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilterValues({});
    setSortBy('id-asc');
    setPage(1);
  };

  if (loading) {
    return (
      <section className="resource-container">
        <p className="resource-status">Loading {resource.label.toLowerCase()}...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="resource-container">
        <p className="resource-status resource-error">{error}</p>
      </section>
    );
  }

  return (
    <section className="resource-container">
      <div className="resource-breadcrumb">
        <Link to="/">← Back to Home</Link>
      </div>

      <header className="resource-header">
        <div>
          <h1>{resource.label}</h1>
          <p className="resource-endpoint">{`${API_BASE_URL}${resource.path}`}</p>
        </div>
        <span className="resource-count">
          {filteredItems.length === items.length
            ? `${items.length} ${resource.label.toLowerCase()}`
            : `${filteredItems.length} of ${items.length}`}
        </span>
      </header>

      <div className="resource-controls">
        <input
          type="search"
          className="resource-search"
          placeholder={resource.searchPlaceholder}
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setPage(1);
          }}
          aria-label={`Search ${resource.label.toLowerCase()}`}
        />

        {resource.filters.map((filter) => (
          <select
            key={filter.id}
            className="resource-select"
            value={filterValues[filter.id] || 'all'}
            onChange={(e) => handleFilterChange(filter.id, e.target.value)}
            aria-label={filter.allLabel}
          >
            <option value="all">{filter.allLabel}</option>
            {(filterOptions[filter.id] || []).map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ))}

        <select
          className="resource-select"
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            setPage(1);
          }}
          aria-label={`Sort ${resource.label.toLowerCase()}`}
        >
          <option value="id-asc">ID: Low to High</option>
          <option value="id-desc">ID: High to Low</option>
          <option value="alpha-asc">{resource.sortFieldLabel}: A to Z</option>
          <option value="alpha-desc">{resource.sortFieldLabel}: Z to A</option>
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            className="resource-reset-btn"
            onClick={handleResetFilters}
          >
            Reset
          </button>
        )}
      </div>

      {filteredItems.length === 0 ? (
        <div className="resource-empty">
          <p className="resource-status">
            No {resource.label.toLowerCase()} match your search or filter.
          </p>
          <button
            type="button"
            className="resource-reset-btn"
            onClick={handleResetFilters}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <div className="resource-grid">
            {visibleItems.map((item) => (
              <ResourceCard
                key={item.id}
                resourceKey={resource.key}
                item={item}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                type="button"
                className="pagination-btn"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </button>
              <span className="pagination-info">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                className="pagination-btn"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default ResourceListPage;

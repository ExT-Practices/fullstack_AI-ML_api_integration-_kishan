export const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Metadata and query/filter configuration for all 6 JSONPlaceholder resources.
 */
export const RESOURCES = [
  {
    key: 'posts',
    label: 'Posts',
    singularLabel: 'Post',
    countLabel: '100 posts',
    description: 'Browse articles with user IDs, titles, bodies, and post comments.',
    path: '/posts',
    searchPlaceholder: 'Search posts by title, body, or ID...',
    sortField: 'title',
    sortFieldLabel: 'Title',
    pageSize: 100,
    getSearchableText: (item) => [item.title, item.body, String(item.id)],
    filters: [
      {
        id: 'userId',
        allLabel: 'All Users',
        prefix: 'User',
        numeric: true,
        getValue: (item) => String(item.userId),
      },
    ],
  },
  {
    key: 'comments',
    label: 'Comments',
    singularLabel: 'Comment',
    countLabel: '500 comments',
    description: 'Explore user comments linked to posts with names and emails.',
    path: '/comments',
    searchPlaceholder: 'Search comments by name, email, body, or ID...',
    sortField: 'name',
    sortFieldLabel: 'Name',
    pageSize: 50,
    getSearchableText: (item) => [item.name, item.email, item.body, String(item.id)],
    filters: [
      {
        id: 'postId',
        allLabel: 'All Posts',
        prefix: 'Post',
        numeric: true,
        getValue: (item) => String(item.postId),
      },
    ],
  },
  {
    key: 'albums',
    label: 'Albums',
    singularLabel: 'Album',
    countLabel: '100 albums',
    description: 'View photo albums grouped by user with album photo previews.',
    path: '/albums',
    searchPlaceholder: 'Search albums by title or ID...',
    sortField: 'title',
    sortFieldLabel: 'Title',
    pageSize: 100,
    getSearchableText: (item) => [item.title, String(item.id)],
    filters: [
      {
        id: 'userId',
        allLabel: 'All Users',
        prefix: 'User',
        numeric: true,
        getValue: (item) => String(item.userId),
      },
    ],
  },
  {
    key: 'photos',
    label: 'Photos',
    singularLabel: 'Photo',
    countLabel: '5000 photos',
    description: 'Paginated gallery of 5,000 photos organized by album.',
    path: '/photos',
    searchPlaceholder: 'Search photos by title or ID...',
    sortField: 'title',
    sortFieldLabel: 'Title',
    pageSize: 48,
    getSearchableText: (item) => [item.title, String(item.id)],
    filters: [
      {
        id: 'albumId',
        allLabel: 'All Albums',
        prefix: 'Album',
        numeric: true,
        getValue: (item) => String(item.albumId),
      },
    ],
  },
  {
    key: 'todos',
    label: 'Todos',
    singularLabel: 'Todo',
    countLabel: '200 todos',
    description: 'Track tasks with completion status and user filtering.',
    path: '/todos',
    searchPlaceholder: 'Search todos by title or ID...',
    sortField: 'title',
    sortFieldLabel: 'Title',
    pageSize: 100,
    getSearchableText: (item) => [item.title, String(item.id)],
    filters: [
      {
        id: 'status',
        allLabel: 'All Status',
        staticOptions: [
          { value: 'completed', label: 'Completed' },
          { value: 'pending', label: 'Pending' },
        ],
        getValue: (item) => (item.completed ? 'completed' : 'pending'),
      },
      {
        id: 'userId',
        allLabel: 'All Users',
        prefix: 'User',
        numeric: true,
        getValue: (item) => String(item.userId),
      },
    ],
  },
  {
    key: 'users',
    label: 'Users',
    singularLabel: 'User',
    countLabel: '10 users',
    description: 'Inspect user profiles, contact details, addresses, and companies.',
    path: '/users',
    searchPlaceholder: 'Search users by name, username, email, or ID...',
    sortField: 'name',
    sortFieldLabel: 'Name',
    pageSize: 50,
    getSearchableText: (item) => [
      item.name,
      item.username,
      item.email,
      item.company?.name || '',
      String(item.id),
    ],
    filters: [
      {
        id: 'city',
        allLabel: 'All Cities',
        numeric: false,
        getValue: (item) => item.address?.city || '',
      },
    ],
  },
];

export const RESOURCE_MAP = Object.fromEntries(
  RESOURCES.map((resource) => [resource.key, resource])
);

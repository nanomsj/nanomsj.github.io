const posts = require('./blogPosts');

const categories = [
  ...new Set(['All', 'Presentations', ...posts.map((post) => post.category || 'Notes')]),
];

const archivePath = (category) =>
  category === 'All' ? '/blog/' : `/blog/category/${encodeURIComponent(category.toLowerCase())}/`;

module.exports = { categories, archivePath };

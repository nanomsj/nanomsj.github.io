const path = require('path');
const fs = require('fs');
const unified = require('unified');
const remarkParse = require('remark-parse');
const posts = require('./src/mock/blogPosts');
const { categories, archivePath } = require('./src/mock/blogCategories');

// Parse only at build time. Keep the article out of the homepage bundle.
function readArticle(file) {
  const source = fs.readFileSync(path.join(__dirname, 'src/content', file), 'utf8');
  const { children } = unified().use(remarkParse, { breaks: true, position: false }).parse(source);
  const anchors = new Map();
  function collectLinks(node) {
    if (node.type === 'link' && node.url.startsWith('#')) {
      anchors.set(node.children[0].value, node.url.slice(1));
    }
    if (node.children) node.children.forEach(collectLinks);
  }
  children.forEach(collectLinks);
  const blocks = children.map((node) => {
    if (node.type !== 'heading') return node;
    const title = node.children[0].value;
    if (!anchors.has(title)) return node;
    const id = anchors.get(title);
    anchors.delete(title);
    return { ...node, id };
  });
  if (anchors.size)
    throw new Error(`Missing headings in ${file}: ${[...anchors.keys()].join(', ')}`);
  return blocks;
}

exports.createPages = ({ actions }) => {
  categories
    .filter((category) => category !== 'All')
    .forEach((category) => {
      actions.createPage({
        path: archivePath(category),
        component: path.resolve('./src/pages/blog.js'),
        context: { category },
      });
    });

  posts.forEach((post) => {
    if (post.pdf) return;
    actions.createPage({
      path: `/blog/${post.slug}/`,
      component: path.resolve('./src/templates/blog-post.jsx'),
      context: post.markdown ? { post, article: readArticle(post.markdown) } : { post },
    });
  });
};

import React from 'react';
import { Helmet } from 'react-helmet';
import PropTypes from 'prop-types';
import AcademicLayout from '../components/AcademicLayout';
import PostComments from '../components/Blog/PostComments';
import BlogLink from '../components/Blog/BlogLink';
import MarkdownBody from '../components/Blog/MarkdownBody';

const BlogPost = ({ pageContext: { post, article }, location }) => (
  <AcademicLayout isBlog>
    <main className="blog-column blog-page">
      <Helmet>
        <title>{`${post.title} · Shijia Min`}</title>
      </Helmet>
      <BlogLink className="timeline__link" to="/blog/" isBack returnTo={location.state?.blogReturn}>
        {location.state?.blogReturn?.url.startsWith('/blog/') === false ? '← Home' : '← All posts'}
      </BlogLink>
      <article className="blog-article" lang={post.lang}>
        <h1>{post.title}</h1>
        <time className="timeline__period" dateTime={post.date}>
          {post.byline || post.date}
        </time>
        {article ? (
          <MarkdownBody nodes={article} />
        ) : (
          <p className="blog-body">{post.body.join('\n\n')}</p>
        )}
        {post.image && <img className="blog-photo" src={post.image} alt={post.imageAlt} />}
        {post.acknowledgment && <p className="blog-acknowledgment">{post.acknowledgment}</p>}
      </article>
      <PostComments path={`/blog/${post.slug}/`} />
    </main>
  </AcademicLayout>
);

BlogPost.propTypes = {
  pageContext: PropTypes.shape({
    post: PropTypes.shape({
      slug: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      body: PropTypes.arrayOf(PropTypes.string),
      byline: PropTypes.string,
      lang: PropTypes.string,
      image: PropTypes.string,
      imageAlt: PropTypes.string,
      acknowledgment: PropTypes.string,
    }).isRequired,
  }).isRequired,
};

export default BlogPost;

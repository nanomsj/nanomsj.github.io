import React from 'react';
import { Helmet } from 'react-helmet';
import AcademicLayout from '../components/AcademicLayout';
import BlogLink from '../components/Blog/BlogLink';
import { Blog } from '../templates/academic';

const BlogPage = ({ location, pageContext }) => (
  <AcademicLayout isBlog>
    <main className="blog-column blog-page">
      <Helmet>
        <title>Blog · Shijia Min</title>
      </Helmet>
      <BlogLink className="timeline__link" to="/#blog" isBack returnTo={location.state?.blogReturn}>
        ← Home
      </BlogLink>
      <Blog archive category={pageContext.category} />
    </main>
  </AcademicLayout>
);

export default BlogPage;

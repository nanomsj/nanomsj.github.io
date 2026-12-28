import React, { useRef, useState } from 'react';
import { navigate } from 'gatsby';
import AcademicLayout from '../components/AcademicLayout';
import AboutImg from '../components/Image/AboutImg';
import BlogLink from '../components/Blog/BlogLink';
import { animateList, rememberList } from '../components/Blog/motion';
import { networkIcons, WechatIcon } from '../components/Contact/Contact';
import {
  aboutData,
  contactData,
  educationData,
  experienceData,
  footerData,
  headData,
  projectsData,
} from '../mock/data';
import posts from '../mock/blogPosts';
import { categories, archivePath } from '../mock/blogCategories';
import clinical from '../images/clinical-trial.png';
import volatility from '../images/volatility.png';

const figures = {
  'clinical-trial.png': { src: clinical, width: 1159, height: 884 },
  'volatility.png': { src: volatility, width: 699, height: 581 },
};
const icons = {
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  file: <path d="M14 2H5v20h14V7z M14 2v6h5M9 12h6M9 16h6" />,
  github: (
    <path
      stroke="none"
      fill="currentColor"
      d="M12 .7a11.6 11.6 0 0 0-3.67 22.61c.58.1.79-.25.79-.56v-2.16c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.29-1.7-1.29-1.7-1.05-.71.08-.7.08-.7 1.16.08 1.78 1.19 1.78 1.19 1.04 1.77 2.72 1.26 3.39.96.1-.75.4-1.26.73-1.55-2.58-.29-5.29-1.29-5.29-5.73 0-1.27.46-2.3 1.2-3.12-.12-.29-.52-1.48.12-3.08 0 0 .98-.31 3.19 1.19a11.1 11.1 0 0 1 5.8 0c2.21-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.79.12 3.08.74.82 1.2 1.85 1.2 3.12 0 4.45-2.72 5.43-5.3 5.72.42.36.78 1.06.78 2.14v3.2c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"
    />
  ),
  external: <path d="M5 19 19 5M6 5h13v13" />,
};

const Icon = ({ name }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    width={name === 'external' ? 14 : 19}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.8"
  >
    {icons[name]}
  </svg>
);

function Profile() {
  const github = footerData.networks.find(({ name }) => name === 'github');
  return (
    <section id="about" aria-label="About">
      <div className="about-wrapper__image">
        <AboutImg alt="Shijia Min" />
      </div>
      <div className="bio">
        <h1>{headData.title}</h1>
        <p>{aboutData.paragraphOne}</p>
        <p>{aboutData.paragraphTwo}</p>
        <p>{aboutData.paragraphThree}</p>
        <div className="profile-links">
          <a href={`mailto:${contactData.email}`}>
            <Icon name="mail" />
            Email
          </a>
          <a href={github.url}>
            <Icon name="github" />
            GitHub
          </a>
          <a href={aboutData.resume} target="_blank" rel="noreferrer">
            <Icon name="file" />
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      {projectsData.map(({ title, img, info, info2, pdf }) => (
        <article key={title} className="project">
          <div className="project-figure">
            <img {...figures[img]} alt={title} />
          </div>
          <div>
            <h3>{title}</h3>
            <p>
              {info} {info2}
            </p>
            <div className="resources">
              {pdf && (
                <a href={pdf} target="_blank" rel="noreferrer">
                  <Icon name="file" />
                  View Paper
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

function Background() {
  return (
    <>
      <section id="education">
        <h2>Education</h2>
        {educationData.map(({ school, schoolUrl, period, degrees, department, coursework }) => (
          <article key={school}>
            <div className="entry">
              <h3>
                <a href={schoolUrl}>{school}</a>
              </h3>
              <span>{period}</span>
            </div>
            {degrees ? (
              degrees.map(({ field, prefix, school: faculty, url }) => (
                <p key={field}>
                  {prefix} in {field} · <a href={url}>{faculty}</a>
                </p>
              ))
            ) : (
              <p>{department}</p>
            )}
            {coursework && (
              <a className="more" href={coursework}>
                Course Materials <Icon name="external" />
              </a>
            )}
          </article>
        ))}
      </section>
      <Projects />
      <section id="experience">
        <h2>Experience</h2>
        {experienceData.map(({ company, role, period, details }) => (
          <article key={company}>
            <div className="entry">
              <h3>{role}</h3>
              <span>{period}</span>
            </div>
            <p>
              <strong>{company}</strong>
            </p>
            <p>
              {details.map((item) =>
                typeof item === 'string' ? (
                  ` ${item}`
                ) : (
                  <a key={item.url} href={item.url}>
                    {item.text} <Icon name="external" />
                  </a>
                ),
              )}
            </p>
          </article>
        ))}
      </section>
    </>
  );
}

const homeLimit = 6;

export function Blog({ archive = false, category: archiveCategory = 'All' }) {
  const [homeFilter, setHomeFilter] = useState('All');
  const list = useRef(null);
  const filter = archive ? archiveCategory : homeFilter;
  function selectCategory(label) {
    if (filter === label) return;
    const path = archive ? archivePath(label) : window.location.pathname;
    rememberList(list.current, path, label);
    if (archive) {
      navigate(path, { state: { blogReturn: window.history.state?.blogReturn } });
    } else {
      setHomeFilter(label);
    }
  }

  const entries = posts.filter((post) => filter === 'All' || (post.category || 'Notes') === filter);
  const visible = archive ? entries : entries.slice(0, homeLimit);
  return (
    <section id="blog">
      {archive ? <h1>Blog</h1> : <h2>Blog</h2>}
      <div className="filters" role="group" aria-label="Filter posts">
        {categories.map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={filter === label}
            onClick={() => selectCategory(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        aria-live="polite"
        ref={(node) => {
          list.current = node;
          if (node) animateList(node, filter);
        }}
      >
        {entries.length === 0 && <p className="empty">No slides available yet.</p>}
        {visible.map(({ slug, category, title, date, pdf }) => (
          <div key={slug} className="post" data-slug={slug}>
            <span>{category || 'Notes'}</span>
            {pdf ? (
              <a href={pdf} type="application/pdf" target="_blank" rel="noopener noreferrer">
                {title}
              </a>
            ) : (
              <BlogLink to={`/blog/${slug}/`}>{title}</BlogLink>
            )}
            <time dateTime={date}>{date}</time>
          </div>
        ))}
      </div>
      {!archive && (
        <BlogLink
          className="more"
          to={archivePath(filter)}
          aria-label={filter === 'All' ? 'All posts' : `All posts in ${filter}`}
        >
          All →
        </BlogLink>
      )}
    </section>
  );
}

const networkLabels = { github: 'GitHub', steam: 'Steam', bilibili: 'Bilibili' };

function SocialNetworks() {
  return (
    <section id="contact">
      <h2>Social Networks</h2>
      <div className="contact-layout">
        <div>
          <p>{contactData.cta}</p>
          <div className="contact-links">
            {footerData.networks.map(({ name, url }) => {
              const Logo = networkIcons[name];
              return (
                <a href={url} key={name} target="_blank" rel="noopener noreferrer">
                  {Logo && <Logo />}
                  {networkLabels[name] || name}
                </a>
              );
            })}
          </div>
        </div>
        <div className="contact-details">
          <a href={`mailto:${contactData.email}`}>
            <Icon name="mail" />
            {contactData.email}
          </a>
          <span>
            <WechatIcon />
            WeChat: {contactData.wechat}
          </span>
        </div>
      </div>
    </section>
  );
}

export default function AcademicHome() {
  return (
    <AcademicLayout>
      <main>
        <Profile />
        <Background />
        <Blog />
        <SocialNetworks />
      </main>
    </AcademicLayout>
  );
}

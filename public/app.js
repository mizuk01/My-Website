import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const h = React.createElement;
const GITHUB = 'https://github.com/mizuk01';
const projects = [
  {
    id: 'ai',
    title: 'AI Presentation Review',
    type: 'AI · Python',
    image: 'Braw.png',
    summary: 'A multi perspective review tool that brings structure to presentation feedback.',
    details: 'Separate review prompts focus on storytelling, clarity, and visual design, then bring their feedback together in one useful summary.'
  },
  {
    id: 'village',
    title: 'The Village App',
    type: 'Community · Web design',
    image: 'PayDay.png',
    summary: 'A neighborhood concept for sharing local services, events, and community updates.',
    details: 'The prototype explores simple ways for neighbors to find resources and stay connected.'
  }
];

function Header({ page, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pages = [['home', 'Home'], ['projects', 'Projects'], ['about', 'About'], ['contact', 'Contact']];
  return h('header', { className: 'site-header' },
    h('a', { className: 'wordmark', href: '#home', onClick: () => navigate('home'), 'aria-label': "Kristhian's home" },
      h('span', { className: 'wordmark-mark' }, 'K'), h('span', null, 'Kristhian'), h('span', { className: 'wordmark-period' }, '.')),
    h('button', { className: 'menu-toggle', type: 'button', 'aria-expanded': menuOpen, 'aria-label': menuOpen ? 'Close menu' : 'Open menu', onClick: () => setMenuOpen(!menuOpen) }, menuOpen ? 'Close' : 'Menu'),
    h('nav', { className: menuOpen ? 'nav-open' : '', 'aria-label': 'Main navigation' },
      ...pages.map(([id, label]) => h('a', { key: id, href: `#${id}`, className: page === id ? 'active' : '', 'aria-current': page === id ? 'page' : undefined, onClick: () => { navigate(id); setMenuOpen(false); } }, label)),
      h('a', { className: 'nav-social', href: GITHUB, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub ↗'))
  );
}

function Home({ navigate }) {
  return h('main', { id: 'home' },
    h('section', { className: 'hero reveal' },
      h('div', { className: 'hero-copy' },
        h('p', { className: 'eyebrow' }, h('span', { className: 'status-dot' }), ' Software developer · Purdue Fort Wayne'),
        h('h1', null, 'Thoughtful software,', h('br'), h('span', null, 'made with curiosity.')),
        h('p', { className: 'hero-intro' }, "I'm Kristhian. I enjoy building useful things with code, exploring new ideas, and making technology easier to use."),
        h('div', { className: 'hero-actions' },
          h('a', { className: 'button button-primary', href: '#projects', onClick: () => navigate('projects') }, 'Explore my work ', h('span', null, '↗')),
          h('a', { className: 'text-link', href: '#about', onClick: () => navigate('about') }, 'A little about me'))),
      h('div', { className: 'hero-art', 'aria-label': 'Abstract illustration' },
        h('div', { className: 'art-orbit orbit-one' }), h('div', { className: 'art-orbit orbit-two' }),
        h('div', { className: 'art-core' }, h('span', null, 'K'), h('i', null)),
        h('span', { className: 'art-label label-top' }, 'IDEAS → REALITY'), h('span', { className: 'art-label label-bottom' }, 'BUILD · LEARN · REPEAT'))),
    h('section', { className: 'home-work section-shell reveal' },
      h('div', { className: 'section-heading' }, h('div', null, h('p', { className: 'eyebrow' }, 'A few things I’ve made'), h('h2', null, 'Selected work')), h('a', { className: 'text-link', href: '#projects', onClick: () => navigate('projects') }, 'All projects ↗')),
      h('div', { className: 'project-grid' }, ...projects.map(project => h(ProjectCard, { key: project.id, project, navigate }))))
  );
}

function ProjectCard({ project, navigate }) {
  const [open, setOpen] = useState(false);
  return h('article', { className: 'project-card' },
    h('button', { className: 'project-visual', type: 'button', onClick: () => setOpen(!open), 'aria-expanded': open, 'aria-label': `${open ? 'Hide' : 'Show'} details for ${project.title}` },
      project.image && h('img', { src: `./assets/images/${project.image}`, alt: '', loading: 'lazy', onError: event => { event.currentTarget.hidden = true; } }),
      h('span', { className: 'visual-arrow' }, open ? '−' : '↗')),
    h('div', { className: 'project-info' }, h('p', { className: 'project-type' }, project.type), h('h3', null, project.title), h('p', { className: 'project-summary' }, project.summary),
      open && h('p', { className: 'project-details' }, project.details),
      h('button', { className: 'detail-link', type: 'button', onClick: () => setOpen(!open), 'aria-expanded': open }, open ? 'Less about this' : 'More about this', h('span', null, open ? '↑' : '↓')))
  );
}

function Projects({ navigate }) {
  const [query, setQuery] = useState('');
  const visible = projects.filter(project => `${project.title} ${project.type} ${project.summary}`.toLowerCase().includes(query.toLowerCase()));
  return h('main', { className: 'page-shell', id: 'projects' },
    h('section', { className: 'page-intro reveal' }, h('p', { className: 'eyebrow' }, 'Things I’ve been working on'), h('h1', null, 'Selected projects'), h('p', null, 'A small collection of experiments and ideas brought to life with code.'),
      h('label', { className: 'search-wrap' }, h('span', null, '⌕'), h('input', { type: 'search', placeholder: 'Find a project…', value: query, onChange: event => setQuery(event.target.value), 'aria-label': 'Find a project' }))),
    visible.length ? h('div', { className: 'project-grid reveal' }, ...visible.map(project => h(ProjectCard, { key: project.id, project, navigate }))) : h('p', { className: 'empty-state' }, 'No projects match that search.'));
}

function About() {
  return h('main', { className: 'page-shell', id: 'about' },
    h('section', { className: 'about-layout reveal' },
      h('div', { className: 'about-art' }, h('img', { src: './assets/images/CS.png', alt: 'Creative computer science artwork', loading: 'lazy', onError: event => { event.currentTarget.hidden = true; } }), h('span', null, 'A curious mind, always building')),
      h('div', { className: 'about-copy' }, h('p', { className: 'eyebrow' }, 'A little about me'), h('h1', null, 'Curious by nature. Builder by choice.'),
        h('p', null, 'I’m a computer science student who likes bringing ideas to life through software. I’m drawn to problems that call for both careful thinking and creative solutions.'),
        h('p', null, 'Lately, I’ve been exploring AI, data, and full stack development. I enjoy learning new tools, working with others, and making projects that feel useful.'),
        h('div', { className: 'interest-list' }, h('span', null, 'Python & Java'), h('span', null, 'AI & data'), h('span', null, 'Web development')),
        h('a', { className: 'text-link', href: GITHUB, target: '_blank', rel: 'noopener noreferrer' }, 'Find me on GitHub ↗'))));
}

const EMPTY_FORM = { name: '', email: '', topic: 'project', message: '' };
function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const submit = async event => {
    event.preventDefault(); setError(''); setSending(true);
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!response.ok) throw new Error((await response.json()).error || 'Your message could not be sent. Please try again.');
      setForm(EMPTY_FORM); setSent(true);
    } catch (issue) { setError(issue.message); }
    finally { setSending(false); }
  };
  const update = event => setForm({ ...form, [event.target.name]: event.target.value });
  return h('main', { className: 'page-shell contact-shell', id: 'contact' },
    h('section', { className: 'contact-layout reveal' },
      h('div', { className: 'contact-copy' }, h('p', { className: 'eyebrow' }, 'Have something in mind?'), h('h1', null, 'Let’s make something useful.'), h('p', null, 'Have a project idea, a question, or just want to say hello? I’d love to hear from you.'), h('a', { className: 'contact-social', href: GITHUB, target: '_blank', rel: 'noopener noreferrer' }, 'Or find me on GitHub ↗')),
      h('div', { className: 'contact-form-card' }, sent ? h('div', { className: 'success-message', role: 'status' }, h('span', null, '✓'), h('h2', null, 'Message sent'), h('p', null, 'Thanks for reaching out. I’ll be in touch.'), h('button', { className: 'text-link', onClick: () => setSent(false) }, 'Send another message')) : h('form', { onSubmit: submit },
        h('div', { className: 'form-row' }, h('label', null, 'Your name', h('input', { name: 'name', autoComplete: 'name', value: form.name, onChange: update, minLength: 2, required: true, placeholder: 'Name' })), h('label', null, 'Email address', h('input', { name: 'email', type: 'email', autoComplete: 'email', value: form.email, onChange: update, required: true, placeholder: 'you@example.com' }))),
        h('label', null, 'What’s this about?', h('select', { name: 'topic', value: form.topic, onChange: update }, h('option', { value: 'project' }, 'A project'), h('option', { value: 'collaboration' }, 'Collaboration'), h('option', { value: 'other' }, 'Something else'))),
        h('label', null, 'Your message', h('textarea', { name: 'message', value: form.message, onChange: update, minLength: 10, maxLength: 500, rows: 5, required: true, placeholder: 'Tell me a little about it…' })),
        error && h('p', { className: 'field-error', role: 'alert' }, error),
        h('button', { className: 'button button-primary submit-button', type: 'submit', disabled: sending }, sending ? 'Sending…' : 'Send message', h('span', null, '↗'))))));
}

function App() {
  const validPages = ['home', 'projects', 'about', 'contact'];
  const readPage = () => validPages.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  const [page, setPage] = useState(readPage);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onHash = () => setPage(readPage());
    const onScroll = () => { const max = document.documentElement.scrollHeight - innerHeight; setProgress(max > 0 ? scrollY / max * 100 : 0); };
    addEventListener('hashchange', onHash); addEventListener('scroll', onScroll, { passive: true }); onScroll();
    return () => { removeEventListener('hashchange', onHash); removeEventListener('scroll', onScroll); };
  }, []);
  useEffect(() => {
    document.title = page === 'home' ? "Kristhian — Software developer" : `${page[0].toUpperCase()}${page.slice(1)} — Kristhian`;
    scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { nodes.forEach(node => node.classList.add('is-visible')); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [page]);
  const pages = { home: Home, projects: Projects, about: About, contact: Contact };
  const Page = pages[page];
  return h(React.Fragment, null,
    h('div', { className: 'scroll-progress', style: { transform: `scaleX(${progress / 100})` } }),
    h(Header, { page, navigate: setPage }),
    h(Page, { navigate: setPage }),
    h('footer', { className: 'site-footer' }, h('a', { className: 'wordmark', href: '#home', onClick: () => setPage('home') }, h('span', { className: 'wordmark-mark' }, 'K'), h('span', null, 'Kristhian'), h('span', { className: 'wordmark-period' }, '.')), h('p', null, 'Built with curiosity · © 2026 Kristhian'), h('a', { className: 'footer-link', href: GITHUB, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub ↗')),
    scrollY > 500 && h('button', { className: 'back-to-top', type: 'button', onClick: () => scrollTo({ top: 0, behavior: 'smooth' }), 'aria-label': 'Back to top' }, '↑'));
}

createRoot(document.getElementById('root')).render(h(App));

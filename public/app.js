import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const h = React.createElement;
const GITHUB = 'https://github.com/mizuk01';
const letterSpans = (text, className) => [...text].map((letter, index) => h('span', { key: `${className}-${index}`, className }, letter));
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
  const pages = [['home', 'Home'], ['projects', 'Projects'], ['about', 'About'], ['contact', 'Contact'], ['github', 'GitHub']];
  return h('header', { className: 'site-header' },
    h('a', { className: 'wordmark', href: '#home', onClick: () => navigate('home'), 'aria-label': "Kristhian's home" },
      h('span', { className: 'wordmark-mark' }, 'K'), h('span', { className: 'wordmark-name' }, ...letterSpans('Kristhian', 'nav-letter')), h('span', { className: 'wordmark-period' }, '.')),
    h('button', { className: 'menu-toggle', type: 'button', 'aria-expanded': menuOpen, 'aria-label': menuOpen ? 'Close menu' : 'Open menu', onClick: () => setMenuOpen(!menuOpen) }, menuOpen ? 'Close' : 'Menu'),
    h('nav', { className: menuOpen ? 'nav-open' : '', 'aria-label': 'Main navigation' },
      ...pages.map(([id, label]) => h('a', { key: id, href: `#${id}`, className: page === id ? 'active' : '', 'aria-current': page === id ? 'page' : undefined, onClick: () => { navigate(id); setMenuOpen(false); } }, ...letterSpans(label, 'nav-letter'))),
    ),
  );
}

function Home({ navigate }) {
  const roles = ['Software Developer', 'Computer Science Student', 'AI Researcher', 'Dota Player'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) {
      setRoleText(roles[0]);
      return;
    }

    const target = roles[roleIndex];
    const isDotaPlayer = target === 'Dota Player';
    let delay;
    if (!isDeleting && roleText === target) {
      delay = 1400;
    } else if (isDeleting && roleText === '') {
      delay = 350;
    } else {
      delay = isDeleting ? (isDotaPlayer ? 10:45) : (isDotaPlayer ? 25:90);
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && roleText === target) {
        setIsDeleting(true);
      } else if (isDeleting && roleText === '') {
        setRoleIndex(index => (index + 1) % roles.length);
        setIsDeleting(false);
      } else if (isDeleting) {
        setRoleText(text => text.slice(0, -1));
      } else {
        setRoleText(target.slice(0, roleText.length + 1));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [roleIndex, roleText, isDeleting]);
  return h('section', { id: 'home' },
    h('section', { className: 'hero reveal' },
      h('div', { className: 'hero-copy' },
        h('h1', null, h('span', { className: 'hero-name-text' }, ...letterSpans('Kristhian', 'hero-name-letter')), h('span', null, '.')),
        h('p', { className: 'hero-intro' },
          h('span', { className: 'hero-role' }, roleText)),
        h('div', { className: 'hero-actions' },
          h('a', { className: 'button button-primary', href: '#projects', onClick: () => navigate('projects') }, 'Projects '),
          h('a', { className: 'text-link', href: '#about', onClick: () => navigate('about') }, 'About'))),
      h('div', { className: 'hero-art', 'aria-label': 'Abstract illustration' },
        h('div', { className: 'art-orbit orbit-one' }), h('div', { className: 'art-orbit orbit-two' }),
        h('div', { className: 'art-core' }, h('span', null, 'K'), h('i', null)),
        h('span', { className: 'art-label label-top' }, 'IDEAS → REALITY'), h('span', { className: 'art-label label-bottom' }, 'BUILD · LEARN · REPEAT'))),
    h('section', { className: 'home-work section-shell reveal' },
      h('div', { className: 'section-heading' }, h('div', null, h('h2', null, 'Selected work')), h('a', { className: 'text-link', href: '#projects', onClick: () => navigate('projects') }, 'All projects')),
      h('div', { className: 'project-grid' }, ...projects.map(project => h(ProjectCard, { key: project.id, project, navigate }))))
  );
}

function ProjectCard({ project, navigate }) {
  const [open, setOpen] = useState(false);
  return h('article', { className: 'project-card' },
    h('button', { className: 'project-visual', type: 'button', onClick: () => setOpen(!open), 'aria-expanded': open, 'aria-label': `${open ? 'Hide' : 'Show'} details for ${project.title}` },
      project.image && h('img', { src: `./assets/images/${project.image}`, alt: '', loading: 'lazy', onError: event => { event.currentTarget.hidden = true; } }),
      h('span', { className: 'visual-arrow' }, open ? '−' : '+')),
    h('div', { className: 'project-info' }, h('p', { className: 'project-type' }, project.type), h('h3', null, project.title), h('p', { className: 'project-summary' }, project.summary),
      open && h('p', { className: 'project-details' }, project.details),
      h('button', { className: 'detail-link', type: 'button', onClick: () => setOpen(!open), 'aria-expanded': open }, open ? 'Less about this' : 'More about this', h('span', null, open ? '↑' : '↓')))
  );
}

function Projects({ navigate }) {
  const [query, setQuery] = useState('');
  const visible = projects.filter(project => `${project.title} ${project.type} ${project.summary}`.toLowerCase().includes(query.toLowerCase()));
  return h('section', { className: 'page-shell', id: 'projects' },
    h('section', { className: 'page-intro reveal' }, h('h1', null, 'Selected projects'), 
      h('label', { className: 'search-wrap' }, h('span', null, '⌕'), h('input', { type: 'search', placeholder: 'Find a project…', value: query, onChange: event => setQuery(event.target.value), 'aria-label': 'Find a project' }))),
    visible.length ? h('div', { className: 'project-grid reveal' }, ...visible.map(project => h(ProjectCard, { key: project.id, project, navigate }))) : h('p', { className: 'empty-state' }, 'No projects match that search.'));
}

function About() {
  return h('section', { className: 'page-shell', id: 'about' },
    h('section', { className: 'about-layout reveal' },
      h('div', { className: 'about-art' }, h('img', { src: './assets/images/CS.png', alt: 'Creative computer science artwork', loading: 'lazy', onError: event => { event.currentTarget.hidden = true; } }), h('span', null, 'A curious mind, always building')),
      h('div', { className: 'about-copy' }, h('h1', null, 'Computer science student.'),
        h('p', null, 'I build software and explore AI, data, and web development.'),
        
        h('div', { className: 'interest-list' }, h('span', null, 'Python & Java'), h('span', null, 'AI & data'), h('span', null, 'Web development')),
        h('a', { className: 'text-link', href: GITHUB, target: '_blank', rel: 'noopener noreferrer' }, 'Find me on GitHub'))));
}

const EMPTY_FORM = { name: '', email: '', topic: 'project', customTopic: '', message: '' };
function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const submit = async event => {
    event.preventDefault(); setError(''); setSending(true);
    try {
      const payload = { ...form, topic: form.topic === 'other' ? `Other: ${form.customTopic.trim()}` : form.topic };
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error((await response.json()).error || 'Your message could not be sent. Please try again.');
      setForm(EMPTY_FORM); setSent(true);
    } catch (issue) { setError(issue.message); }
    finally { setSending(false); }
  };
  const update = event => setForm({ ...form, [event.target.name]: event.target.value });
  return h('section', { className: 'page-shell contact-shell', id: 'contact' },
    h('section', { className: 'contact-layout reveal' },
      h('div', { className: 'contact-copy' }, h('h1', null, 'Contact me')),
      h('div', { className: 'contact-form-card' }, sent ? h('div', { className: 'success-message', role: 'status' }, h('span', null, '✓'), h('h2', null, 'Message sent'), h('p', null, 'Thanks for reaching out. I’ll be in touch.'), h('button', { className: 'text-link', onClick: () => setSent(false) }, 'Send another message')) : h('form', { onSubmit: submit },
        h('div', { className: 'form-row' }, h('label', null, 'Name', h('input', { name: 'name', autoComplete: 'name', value: form.name, onChange: update, minLength: 2, required: true, placeholder: 'Your name' })), h('label', null, 'Email address', h('input', { name: 'email', type: 'email', autoComplete: 'email', value: form.email, onChange: update, required: true, placeholder: 'you@example.com' }))),
        h('label', null, 'What’s this about?', h('select', { name: 'topic', value: form.topic, onChange: update }, h('option', { value: 'project' }, 'A project'), h('option', { value: 'collaboration' }, 'Collaboration'), h('option', { value: 'other' }, 'Something else'))),
        form.topic === 'other' && h('label', null, 'What would you like to talk about?', h('input', { name: 'customTopic', value: form.customTopic, onChange: update, maxLength: 70, required: true, placeholder: 'Add your topic' })),
        h('label', null, 'Your message', h('textarea', { name: 'message', value: form.message, onChange: update, minLength: 10, maxLength: 500, rows: 5, required: true, placeholder: 'Tell me a little about it…' })),
        error && h('p', { className: 'field-error', role: 'alert' }, error),
        h('button', { className: 'button button-primary submit-button', type: 'submit', disabled: sending }, sending ? 'Sending…' : 'Send message', )))));
}

function GitHub() {
  return h('section', { className: 'github-section reveal', id: 'github' },
    h('h2', null, 'GitHub'),
    h('a', { className: 'button button-primary', href: GITHUB, target: '_blank', rel: 'noopener noreferrer' }, 'Profile ', ));
}

function App() {
  const validPages = ['home', 'projects', 'about', 'contact', 'github'];
  const readPage = () => validPages.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  const [page, setPage] = useState(readPage);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onHash = () => setPage(readPage());
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max * 100 : 0);
      const marker = innerHeight * 0.35;
      let current = 'home';
      for (const id of validPages) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) current = id;
      }
      setPage(current);
    };
    addEventListener('hashchange', onHash); addEventListener('scroll', onScroll, { passive: true }); onScroll();
    return () => { removeEventListener('hashchange', onHash); removeEventListener('scroll', onScroll); };
  }, []);
  useEffect(() => {
    document.title = 'Kristhian — Software developer';
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { nodes.forEach(node => node.classList.add('is-visible')); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return h(React.Fragment, null,
    h('div', { className: 'scroll-progress', style: { transform: `scaleX(${progress / 100})` } }),
    h(Header, { page, navigate: setPage }),
    h('aside', { className: 'side-nav', 'aria-label': 'Section shortcuts' },
      ...[['home', 'Home'], ['projects', 'Projects'], ['about', 'About'], ['contact', 'Contact'], ['github', 'GitHub']].map(([id, label]) => h('a', { key: id, href: `#${id}`, className: page === id ? 'active' : '', 'aria-current': page === id ? 'location' : undefined, 'aria-label': label, title: label }, h('span', null, label)))),
    h('main', null,
      h(Home, { navigate: setPage }),
      h(Projects, { navigate: setPage }),
      h(About),
      h(Contact),
      h(GitHub)),
    h('footer', { className: 'site-footer' }, h('a', { className: 'wordmark', href: '#home' }, h('span', { className: 'wordmark-mark' }, 'K'), h('span', { className: 'wordmark-name' }, ...letterSpans('Kristhian', 'nav-letter')), h('span', { className: 'wordmark-period' }, '.')), h('p', null, '© 2026 Kristhian'), h('a', { className: 'footer-link', href: GITHUB, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub')),
    scrollY > 500 && h('a', { className: 'back-to-top', href: '#home', 'aria-label': 'Back to top' }, '↑'));
}
createRoot(document.getElementById('root')).render(h(App));

import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const h = React.createElement;
const GITHUB = 'https://github.com/mizuk01';
//setting up projects
const PROJECTS = [
  {
    id: 'ai',
    title: 'Multi-Persona AI Judging Pipeline',
    tools: 'Python, ChatGPT personas',
    status: 'Complete',
    image: 'Braw.png',
    summary: 'A Python application built for an AI Summer Camp capstone, where separate AI judge personas score student presentations and generate a ranked leaderboard.',
    details: 'Designed to evaluate eight student presentations with separate creativity, content, and design judges to help reduce inconsistent scoring.'
  },
  {
    id: 'village',
    title: 'The Village App',
    tools: 'HTML/CSS (prototype)',
    status: 'In progress',
    image: 'PayDay.png',
    summary: 'A neighborhood community app where people post services, products, events and local issues.',
    details: 'The HTML/CSS prototype and formal project proposal help neighbors connect and share community resources.'
  },
  {
    id: 'tbd1',
    title: 'TBD',
    tools: 'TBD',
    status: 'TBD',
    summary: 'Future project.'
  },
  {
    id: 'tbd2',
    title: 'TBD',
    tools: 'TBD',
    status: 'TBD',
    summary: 'Future project.'
  }
];

function useStoredState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored === null ? initialValue : JSON.parse(stored);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      //storage may be blocked in private browsing.
    }
  }, [key, value]);

  return [value, setValue];
}

function Header({ page, navigate, dark, setDark }) {
  const pages = [
    ['home', 'Home'],
    ['projects', 'Projects'],
    ['about', 'About Me'],
    ['contact', 'Contact'],
    ['api', 'API Explorer'],
    ['files', 'Files']
  ];

  return h(
    'header',
    null,
    h('h1', null, "Kristhian's Portfolio"),
    h('p', null, 'Programming, statistics, and AI in education'),
    h(
      'nav',
      { 'aria-label': 'Main navigation' },
      h(
        'ul',
        null,
        ...pages.map(([id, label]) =>
          h(
            'li',
            { key: id },
            h(
              'a',
              {
                href: `#${id}`,
                'aria-current': page === id ? 'page' : undefined,
                onClick: () => navigate(id)
              },
              label
            )
          )
        )
      )
    ),
    h(
      'button',
      {
        type: 'button',
        className: 'theme-toggle',
        onClick: () => setDark(previous => !previous),
        'aria-pressed': dark
      },
      dark ? 'Light mode' : 'Dark mode'
    )
  );
}

function Footer() {
  return h(
    'footer',
    null,
    h(
      'p',
      null,
      'See my code on ',
      h(
        'a',
        {
          href: GITHUB,
          target: '_blank',
          rel: 'noopener noreferrer'
        },
        'GitHub'
      ),
      '.'
    ),
    h('p', null, '© 2026 Kristhian. All rights reserved :P.')
  );
}

function Home({ navigate }) {
  const hour = new Date().getHours();
  let greeting = 'Good evening';

  if (hour < 12) {
    greeting = 'Good morning';
  } else if (hour < 18) {
    greeting = 'Good afternoon';
  }

  const focusAreas = [
    'Programming in C++, Python, and Java',
    'Statistics and data-driven problem solving',
    'AI tools for educational settings',
    'Full-stack web applications'
  ];

  return h(
    'main',
    null,
    h(
      'section',
      null,
      h('h2', null, 'Welcome'),
      h('p', null, `${greeting}, and thanks for stopping by.`),
      h(
        'p',
        null,
        "Hi, I'm Kristhian. I build software and help others build it too. This site collects projects, tools, and experiments, from C++ fundamentals to AI-assisted judging systems for a high school summer camp."
      ),
      h('img', {
        src: './assets/images/terra.png',
        alt: 'Terra artwork',
        onError: hideMissingImage
      })
    ),
    h(
      'section',
      null,
      h('h2', null, 'What I Focus On'),
      h(
        'ul',
        null,
        ...focusAreas.map(area =>
          h('li', { key: area }, area)
        )
      )
    ),
    h(
      'section',
      null,
      h('h2', null, 'Featured Project'),
      h(
        'article',
        null,
        h('h3', null, 'Multi-Persona AI Judging Pipeline'),
        h('img', {
          src: './assets/images/RL.png',
          alt: 'AI judging pipeline artwork',
          onError: hideMissingImage
        }),
        h(
          'p',
          null,
          'Separate AI personas evaluate creativity, content, and design, then produce a ranked leaderboard.'
        ),
        h(
          'a',
          {
            href: '#projects',
            onClick: () => navigate('projects')
          },
          'View projects'
        )
      )
    )
  );
}

function About() {
  const achievements = [
    'Finished the IB Diploma Programme in Computer Science, Global Politics, and Visual Arts',
    'Researched LSTM neural networks for predicting stock prices',
    'Built an Android prototype as a Software Engineering Intern at Smarttech Vietnam',
    'Helped build an AI Resume Analyzer with a small team',
    "Started a Master's in Computer Science at Purdue University Fort Wayne while finishing my Bachelor's"
  ];

  return h(
    'main',
    null,
    h(
      'section',
      null,
      h('h2', null, 'My Story'),
      h('img', {
        src: './assets/images/CS.png',
        alt: 'Computer science artwork',
        onError: hideMissingImage
      }),
      h(
        'p',
        null,
        'I spend much of my time programming, exploring software ideas, and figuring out how AI can help in the classroom.'
      ),
      h(
        'p',
        null,
        'One of my favorite projects was an AI Summer Camp, helping high school students develop their ideas into capstone presentations. I enjoy projects that mix technical and creative work.'
      )
    ),
    h(
      'section',
      null,
      h('h2', null, 'Achievements'),
      h(
        'ol',
        null,
        ...achievements.map(item =>
          h('li', { key: item }, item)
        )
      )
    )
  );
}

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);

  return h(
    'article',
    { className: 'project-card' },
    h('h3', null, project.title),
    project.image && h('img', {
      src: `./assets/images/${project.image}`,
      alt: `${project.title} illustration`,
      onError: hideMissingImage
    }),
    h('p', null, project.summary),
    project.details && h(
      'button',
      {
        type: 'button',
        onClick: () => setOpen(previous => !previous),
        'aria-expanded': open
      },
      open ? 'Hide Details' : 'View Details'
    ),
    open && h(
      'p',
      { className: 'project-details' },
      project.details
    )
  );
}

function ProjectTable({ projects }) {
  const [sort, setSort] = useState({
    key: 'title',
    ascending: true
  });

  const columns = [
    ['title', 'Project'],
    ['tools', 'Language / Tools'],
    ['status', 'Status']
  ];

  const sorted = [...projects].sort((a, b) => {
    const first = a[sort.key] || '';
    const second = b[sort.key] || '';
    const direction = sort.ascending ? 1 : -1;
    return first.localeCompare(second) * direction;
  });

  const changeSort = key => {
    setSort(previous => ({
      key,
      ascending: previous.key === key ? !previous.ascending : true
    }));
  };

  return h(
    'section',
    null,
    h('h2', null, 'Projects Summary'),
    h(
      'table',
      null,
      h(
        'thead',
        null,
        h(
          'tr',
          null,
          ...columns.map(([key, label]) =>
            h(
              'th',
              {
                key,
                scope: 'col',
                'aria-sort': sort.key === key
                  ? (sort.ascending ? 'ascending' : 'descending')
                  : undefined
              },
              h(
                'button',
                {
                  className: 'sort-button',
                  onClick: () => changeSort(key)
                },
                label
              )
            )
          )
        )
      ),
      h(
        'tbody',
        null,
        ...sorted.map(project =>
          h(
            'tr',
            { key: project.id },
            ...columns.map(([key]) =>
              h('td', { key }, project[key])
            )
          )
        )
      )
    )
  );
}

function Projects() {
  const [query, setQuery] = useState('');
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const refreshProjects = async () => {
    try {
      const response = await fetch('/api/projects');
      if (!response.ok) throw new Error('Could not load projects');
      setProjects(await response.json());
      setError('');
    } catch (err) { setError(err.message); }
  };
  useEffect(() => { refreshProjects(); }, []);
  const createProject = async event => {
    event.preventDefault();
    try {
      const response = await fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: newTitle, status: 'In progress', summary: 'New portfolio project.' }) });
      if (!response.ok) throw new Error((await response.json()).error || 'Could not add project');
      setNewTitle(''); await refreshProjects();
    } catch (err) { setError(err.message); }
  };
  const deleteProject = async id => {
    if (!window.confirm('Delete this project from the server?')) return;
    try {
      const response = await fetch(`/api/projects/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Could not delete project');
      await refreshProjects();
    } catch (err) { setError(err.message); }
  };
  const [order, setOrder] = useStoredState(
    'portfolio:projectOrder',
    []
  );

  const ordered = [...projects].sort((a, b) => {
    const first = order.indexOf(a.id);
    const second = order.indexOf(b.id);
    return (first < 0 ? 999 : first) - (second < 0 ? 999 : second);
  });

  const searchTerm = query.trim().toLowerCase();
  const filtered = ordered.filter(project => {
    const fields = [
      project.title,
      project.summary,
      project.tools,
      project.status
    ];

    return fields.some(text =>
      text.toLowerCase().includes(searchTerm)
    );
  });

  const move = (id, delta) => {
    const next = ordered.map(project => project.id);
    const currentIndex = next.indexOf(id);
    const targetIndex = currentIndex + delta;

    if (targetIndex >= 0 && targetIndex < next.length) {
      [next[currentIndex], next[targetIndex]] = [
        next[targetIndex],
        next[currentIndex]
      ];
      setOrder(next);
    }
  };

  const resetOrder = () => {
    setOrder(projects.map(project => project.id));
  };

  return h(
    'main',
    null,
    h(
      'section',
      null,
      h('h2', null, 'Find a Project'),
      error && h('p', { role: 'alert', className: 'field-error' }, error),
      h('form', { onSubmit: createProject },
        h('label', { htmlFor: 'new-project' }, 'Add a project (saved to SQLite)'),
        h('input', { id: 'new-project', value: newTitle, maxLength: 150, onChange: e => setNewTitle(e.target.value), required: true, placeholder: 'New project title' }),
        h('button', { type: 'submit' }, 'Add project')
      ),
      h('label', { htmlFor: 'project-search' }, 'Search by keyword'),
      h('input', {
        id: 'project-search',
        type: 'search',
        placeholder: 'Try AI or app',
        value: query,
        onChange: event => setQuery(event.target.value)
      }),
      h('p', { role: 'status' }, `${filtered.length} project(s) found.`)
    ),
    h(
      'section',
      null,
      h('h2', null, 'Project List'),
      h('p', null, 'Use Up and Down to reorder projects. Your order is saved.'),
      h('button', { onClick: resetOrder }, 'Reset order'),
      ...filtered.map(project =>
        h(
          'div',
          {
            key: project.id,
            className: 'project-row'
          },
          h(ProjectCard, { project }),
          h('button', { type: 'button', onClick: () => deleteProject(project.id), 'aria-label': `Delete ${project.title}` }, 'Delete'),
          h(
            'div',
            { className: 'order-controls' },
            h(
              'button',
              {
                'aria-label': `Move ${project.title} up`,
                onClick: () => move(project.id, -1)
              },
              '↑'
            ),
            h(
              'button',
              {
                'aria-label': `Move ${project.title} down`,
                onClick: () => move(project.id, 1)
              },
              '↓'
            )
          )
        )
      )
    ),
    h(ProjectTable, { projects: filtered })
  );
}

const EMPTY_FORM = {
  name: '',
  email: '',
  topic: 'project',
  message: ''
};

function Contact() {
  const [form, setForm] = useStoredState('portfolio:contactDraft', EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState('');
  const [errors, setErrors] = useState({});

  const update = (key, value) => {
    setForm(previous => ({
      ...previous,
      [key]: value
    }));
  };

  const submit = async event => {
    event.preventDefault();
    const next = {};

    if (form.name.trim().length < 2) {
      next.name = 'Please enter at least 2 characters.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }

    if (form.message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters.';
    }

    setErrors(next);

    if (Object.keys(next).length === 0) {
      setSending(true);
      setServerError('');
      try {
        const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
        if (!response.ok) throw new Error((await response.json()).error || 'Message could not be saved.');
        setSubmitted(true);
        setForm(EMPTY_FORM);
      } catch (error) { setServerError(error.message); }
      finally { setSending(false); }
    }
  };

  const field = (label, key, kind = 'input') => {
    const commonProps = {
      id: key,
      value: form[key],
      onChange: event => update(key, event.target.value)
    };

    const control = kind === 'textarea'
      ? h('textarea', {
          ...commonProps,
          maxLength: 500,
          rows: 6
        })
      : h('input', {
          ...commonProps,
          type: key === 'email' ? 'email' : 'text'
        });

    return h(
      'div',
      { className: 'field', key },
      h('label', { htmlFor: key }, label),
      control,
      errors[key] && h(
        'span',
        {
          className: 'field-error',
          role: 'alert'
        },
        errors[key]
      )
    );
  };

  const topics = [
    ['project', 'Ask about a project'],
    ['collaboration', 'Propose a collaboration'],
    ['camp', 'AI Summer Camp question'],
    ['other', 'Other']
  ];

  const clearForm = () => {
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const confirmation = h(
    'div',
    { role: 'status' },
    h('h3', null, 'Thanks!'),
    h(
      'p',
      null,
      'Your message was saved to the servers SQLite database.'
    ),
    h(
      'button',
      { onClick: () => setSubmitted(false) },
      'Write another message'
    )
  );

  const contactForm = h(
    'form',
    {
      onSubmit: submit,
      noValidate: true
    },
    field('Full Name', 'name'),
    field('Email Address', 'email'),
    h(
      'div',
      { className: 'field' },
      h('label', { htmlFor: 'topic' }, 'Reason for Contact'),
      h(
        'select',
        {
          id: 'topic',
          value: form.topic,
          onChange: event => update('topic', event.target.value)
        },
        ...topics.map(([value, text]) =>
          h('option', { value, key: value }, text)
        )
      )
    ),
    field('Message', 'message', 'textarea'),
    h('p', { className: 'char-count' }, `${form.message.length} / 500`),
    h('button', { type: 'submit', disabled: sending }, sending ? 'Sending...' : 'Send Message'),
    serverError && h('p', { role: 'alert', className: 'field-error' }, serverError),
    ' ',
    h(
      'button',
      {
        type: 'button',
        onClick: clearForm
      },
      'Clear form'
    )
  );

  return h(
    'main',
    null,
    h(
      'section',
      null,
      h('h2', null, 'Send Me a Message'),
      submitted ? confirmation : contactForm,
      h(
        'p',
        null,
        'You can also reach me through ',
        h(
          'a',
          {
            href: GITHUB,
            target: '_blank',
            rel: 'noopener noreferrer'
          },
          'GitHub'
        ),
        '.'
      )
    )
  );
}

function RepositoryCard({ repo }) {
  const description = repo.description || 'No description provided.';
  const language = repo.language || 'Unknown';
  const meta = `${language} | ${repo.stargazers_count} stars | ${repo.forks_count} forks`;

  return h(
    'article',
    { className: 'repo-card' },
    h(
      'h3',
      null,
      h(
        'a',
        {
          href: repo.html_url,
          target: '_blank',
          rel: 'noopener noreferrer'
        },
        repo.name
      )
    ),
    h('p', null, description),
    h('p', { className: 'repo-meta' }, meta)
  );
}

function ApiExplorer() {
  const [username, setUsername] = useState('mizuk01');
  const [repos, setRepos] = useState([]);
  const [term, setTerm] = useState('');
  const [status, setStatus] = useState('Enter a username to load public repositories.');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "Kristhian's Portfolio — API Explorer";
  }, []);

  const load = async event => {
    event.preventDefault();

    if (!username.trim()) {
      setStatus('Enter a GitHub username.');
      return;
    }

    setLoading(true);
    setStatus('Loading...');
    setRepos([]);
    setTerm('');

    try {
      const url = `/api/github/${encodeURIComponent(username.trim())}/repos`;
      const response = await fetch(url, {
        headers: {
          Accept: 'application/vnd.github+json'
        }
      });

      if (!response.ok) {
        const message = response.status === 404
          ? 'GitHub user not found.'
          : `GitHub error (${response.status}).`;
        throw new Error(message);
      }

      const data = await response.json();
      setRepos(data);
      setStatus(`Loaded ${data.length} public repositories.`);
    } catch (error) {
      setStatus(error.message || 'Network error.');
    } finally {
      setLoading(false);
    }
  };

  const visible = repos.filter(repo => {
    const searchable = [
      repo.name,
      repo.description || '',
      repo.language || '',
      ...(repo.topics || [])
    ];

    return searchable.some(item =>
      item.toLowerCase().includes(term.toLowerCase())
    );
  });

  return h(
    'main',
    null,
    h(
      'section',
      null,
      h('h2', null, 'Load GitHub Repositories'),
      h(
        'p',
        null,
        'Fetch public repositories through the Node.js server GitHub API proxy.'
      ),
      h(
        'form',
        { onSubmit: load },
        h('label', { htmlFor: 'username' }, 'GitHub username'),
        h('input', {
          id: 'username',
          value: username,
          onChange: event => setUsername(event.target.value),
          required: true
        }),
        h(
          'button',
          {
            type: 'submit',
            disabled: loading
          },
          loading ? 'Loading...' : 'Load repositories'
        )
      ),
      h('p', { role: 'status' }, status)
    ),
    h(
      'section',
      null,
      h('h2', null, 'Saved Repositories'),
      repos.length > 0 && h(
        'div',
        null,
        h('label', { htmlFor: 'repo-search' }, 'Search repositories'),
        h('input', {
          id: 'repo-search',
          type: 'search',                                                                                                                                 
          value: term,
          onChange: event => setTerm(event.target.value)
        }),
        h('p', { role: 'status' }, `${visible.length} matching repositories`)
      ),
      h(
        'div',
        { className: 'repo-grid' },
        ...visible.map(repo =>
          h(RepositoryCard, { key: repo.id, repo })
        )
      )
    )
  );
}

function Files() {
  const [files, setFiles] = useState([]);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState('');
  const refresh = async () => {
    try {
      const response = await fetch('/api/files');
      if (!response.ok) throw new Error('Could not load files');
      setFiles(await response.json());
    } catch (error) { setMessage(error.message); }
  };
  useEffect(() => { refresh(); }, []);
  const submit = async event => {
    event.preventDefault();
    if (!selected) return setMessage('Choose a file first.');
    const data = new FormData(); data.append('file', selected);
    try {
      const response = await fetch('/api/files', { method: 'POST', body: data });
      if (!response.ok) throw new Error((await response.json()).error || 'Upload failed');
      setMessage('File uploaded successfully.'); setSelected(null);
      event.target.reset(); await refresh();
    } catch (error) { setMessage(error.message); }
  };
  return h('main', null,
    h('section', null, h('h2', null, 'Server Files'),
      h('p', null, 'Upload and download files stored on this server (maximum 10 MB: TXT, PDF, PNG, JPG, WEBP, ZIP).'),
      h('form', { onSubmit: submit },
        h('input', { type: 'file', 'aria-label': 'Choose a file', accept: '.txt,.pdf,.png,.jpg,.jpeg,.webp,.zip', onChange: event => setSelected(event.target.files[0] || null) }),
        h('button', { type: 'submit' }, 'Upload file')),
      h('p', { role: 'status' }, message)),
    h('section', null, h('h2', null, 'Uploaded Files'),
      files.length === 0 ? h('p', null, 'No uploaded files yet.') :
        h('ul', null, ...files.map(file => h('li', { key: file.id },
          h('a', { href: `/api/files/${file.id}` }, file.name), ` (${Math.round(file.size / 1024)} KB)`)))));
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return visible && h(
    'button',
    {
      className: 'back-to-top',
      onClick: scrollUp
    },
    'Back to top'
  );
}

function hideMissingImage(event) {
  event.currentTarget.hidden = true;
}

function App() {
  const validPages = ['home', 'projects', 'about', 'contact', 'api', 'files'];

  const readPage = () => {
    const hash = window.location.hash.slice(1);
    return validPages.includes(hash) ? hash : 'home';
  };

  const [page, setPage] = useState(readPage);
  const [dark, setDark] = useStoredState('portfolio:themeDark', false);

  useEffect(() => {
    const onHash = () => {
      setPage(readPage());
    };

    window.addEventListener('hashchange', onHash);

    return () => {
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  useEffect(() => {
    const pageLabel = page === 'api'
      ? 'API Explorer'
      : page[0].toUpperCase() + page.slice(1);

    document.title = `Kristhian's Portfolio — ${pageLabel}`;
    window.scrollTo(0, 0);
  }, [page]);

  const content = {
    home: Home,
    projects: Projects,
    about: About,
    contact: Contact,
    api: ApiExplorer,
    files: Files
  };

  return h(
    React.Fragment,
    null,
    h(Header, {
      page,
      navigate: setPage,
      dark,
      setDark
    }),
    h(content[page], { navigate: setPage }),
    h(Footer),
    h(BackToTop)
  );
}

createRoot(document.getElementById('root')).render(h(App));

// Shared content for the map and the blog list.
// To add a blog post: write blog/<slug>.html, then add one entry to POSTS (newest first is not required; it's sorted by date).
// To add a project: add one entry to PROJECTS. "tags" drive the filters on the map.
window.POSTS = [
  {
    slug: 'token-tax',
    title: "The Hindi tax is real. It's also collapsing.",
    date: '2026-07-30',
    mins: 7,
    summary: '997 FLORES-200 sentences, ten Indian languages, three generations of OpenAI tokenizers: how big the token multiplier was, how far it has fallen, and where it still bites.',
    tags: ['AI', 'Tokenizers']
  }
];

window.DRAFTS = [];

window.PROJECTS = [
  {
    id: 'options', title: 'Options market-structure engine', kind: 'Project', year: '2026',
    summary: "Reads NIFTY, BANKNIFTY and MCX Natural Gas option chains and explains the market's mood in plain English. There's no UI: you ask it questions through Claude over MCP, and it doesn't place trades.",
    stack: ['Live market data', 'Postgres', 'MCP', 'Claude'], tags: ['Backend', 'AI'], link: null
  },
  {
    id: 'agentic', title: 'Agentic portfolio', kind: 'Side project', year: '2026',
    summary: 'A portfolio you talk to: a simulated team of agents answers questions about me from a small knowledge index searched in the browser, so there is no live model and no API cost.',
    stack: ['Next.js', 'Tailwind CSS', 'Fuse.js'], tags: ['AI', 'Frontend'], link: null
  },
  {
    id: 'fleet', title: 'Fleet Management System', kind: 'Project', year: '',
    summary: 'Multi-tenant provisioning where onboarding a new organisation became a script, not a ticket: each tenant gets its own Kubernetes resources, sub-domain and API gateway setup, secured with OAuth 2.0 and JWT.',
    stack: ['Java', 'Spring Boot', 'Kubernetes', 'Docker', 'React'], tags: ['Backend', 'Infra'], link: null
  },
  {
    id: 'admin', title: 'E-commerce admin portal', kind: 'Side project', year: '2025',
    summary: 'A dashboard for managing products, brands, categories and users, with charts for stats and activity.',
    stack: ['React', 'TypeScript', 'Vite', 'Chart.js'], tags: ['Frontend'], link: null
  },
  {
    id: 'events', title: 'Event management app', kind: 'Side project', year: '2025',
    summary: 'A Flutter app for managing events, with a Docker-based dev setup that runs alongside an Android emulator.',
    stack: ['Flutter', 'Docker'], tags: ['Frontend'], link: null
  },
  {
    id: 'fastapi', title: 'FastAPI service template', kind: 'Tool', year: '',
    summary: 'A ready-to-run starter for new Python services, with tests, Docker and environment setup included.',
    stack: ['Python', 'FastAPI', 'Docker'], tags: ['Backend'], link: 'https://github.com/sakshivij/templates'
  },
  {
    id: 'scraper', title: 'Web scraping API', kind: 'Tool', year: '2024',
    summary: 'A generic API that scrapes data from any website: you register a site\'s settings once, then queue scraping requests and the results are saved.',
    stack: ['Python', 'FastAPI', 'MongoDB', 'Docker'], tags: ['Backend'], link: 'https://github.com/sakshivij/atlys-assignment'
  },
  {
    id: 's3postman', title: 'Amazon S3 Postman collection', kind: 'Tool', year: '2022',
    summary: 'A ready-made Postman collection for downloading files from S3 with an MFA-protected account, with step-by-step setup.',
    stack: ['AWS S3', 'Postman'], tags: ['Infra'], link: 'https://github.com/sakshivij/amazon-s3-postman-collection'
  },
  {
    id: 'rakshak', title: 'Rakshak', kind: 'Android app', year: '2019',
    summary: 'A safety app with sign-up and login that tracks location in real time and alerts emergency contacts if there is an accident.',
    stack: ['Kotlin', 'Android'], tags: ['Mobile'], link: 'https://github.com/sakshivij/Rakshak'
  }
];

// Work history. "projects" show as a list inside each company.
window.COMPANIES = [
  {
    id: 'juniper', name: 'Juniper Square', role: 'Software Engineer 2', when: '2025 – now', where: 'Remote',
    summary: 'Backend services and workflows in Python for a platform that private-markets firms use to run their funds and investor relationships.',
    projects: [
      {t: 'Bulk data import', d: 'Self-serve import that lets customers onboard their own investor and fund data, built on Temporal so large imports survive failures and resume cleanly.'},
      {t: 'AI column mapping and validation', d: 'Began as my 1st-place hackathon project and shipped: AI matches customers\' spreadsheet columns to our schema and flags bad rows before they are imported.'},
      {t: 'Self-service investor invites', d: 'Investors (LPs) can now invite co-investors and delegates themselves instead of asking the fund manager, with access scoped to their role.'},
      {t: 'MCP tools for the CRM', d: 'Recently released tools that let AI assistants read and update CRM contacts, leads, activities and tasks, through the same permission checks as the app.'}
    ],
    stack: ['Python', 'Temporal', 'GraphQL', 'PostgreSQL', 'AWS', 'MCP', 'LLMs']
  },
  {
    id: 'galytix', name: 'Galytix', role: 'Senior Backend Developer', when: '2024', where: 'Gurugram',
    summary: 'Java services that process large volumes of financial and credit data for banking and insurance clients, from ingestion through to APIs.',
    projects: [
      {t: 'Financial data services', d: 'Kafka for async processing and Redis caching, so APIs stayed fast while data arrived in bursts. Ran on AWS and Azure with MongoDB and MySQL.'}
    ],
    stack: ['Java', 'Kafka', 'Redis', 'MongoDB', 'MySQL', 'AWS', 'Azure']
  },
  {
    id: 'blackstone', name: 'Blackstone COE', role: 'Software Developer → Senior Software Developer', when: '2020 – 2024', where: 'Gurugram',
    summary: 'Owned a set of services and tools end to end, drove their move to AWS, and mentored teammates along the way.',
    projects: [
      {t: 'Invoices and journals sync', d: 'Microservices, crons, Lambdas and Step Functions that sync invoices and journals from several sources into Oracle for financial reconciliation. Recovers from failures on its own and handles 10k+ requests a day.'},
      {t: 'Serverless trigger API', d: 'A Python API that can trigger any Lambda or Step Function in an AWS account, deployed with Terraform. The QA team used it for automation and cut about 40% of their manual work.'},
      {t: 'Cloud maintenance CLI and shared libraries', d: 'A Typer command-line tool that switches off 20+ SaaS jobs during maintenance, plus S3 and FTP wrapper libraries the whole team used.'},
      {t: 'Support team app', d: 'React and TypeScript app for the support team to manage requests across 10+ integrations, with authorization enforced in the backend.'},
      {t: 'Repayment application', d: 'React app with authentication, authorization and autosave, backed by Spring Boot services; data loads about 30% faster after query tuning and caching.'},
      {t: 'Move to AWS', d: 'Drove the migration of the tools I owned from on-prem to AWS, with Terraform, Jenkins and TeamCity, and mentored teammates through it.'}
    ],
    stack: ['Python', 'Java', 'Spring Boot', 'AWS Lambda', 'Step Functions', 'Terraform', 'React', 'TypeScript']
  }
];

window.TALKS = [
  {
    title: 'Tokenization & LLMs', event: 'Women in Python, PyDelhi', logo: 'pydelhi', date: '2026-02-28', place: 'Gurugram',
    about: 'How tokenizers split text, and the hidden language tax LLMs put on Indian languages.',
    link: 'https://www.commudle.com/communities/pydelhi/events/women-in-python-celebrating-international-women-s-day',
    slides: 'https://docs.google.com/presentation/d/1g4J6MCHxaqVaK2yDalOFxPjPIfE5UFwR4p8nktPue9M/edit?usp=sharing'
  }
];

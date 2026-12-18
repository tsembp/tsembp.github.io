import { useState, useEffect, useCallback } from 'react';
import { assetUrl } from '../utils/asset'

type ProjectId = 'entoli' | 'stekki' | 'riflGo' | 'studai' | 'wgDiscordBot' | 'jobApplicationTracker' | 'osrh' | 'quantLabs' | 'others';

interface ProjectData {
  title: string;
  date: string;
  description: string;
  gallery?: string[];
  bullets: { label: string; text: string }[];
  completed?: { label: string; text: string }[];
  inProgress?: { label: string; text: string }[];
  links: { label: string; url: string }[];
  tags: string[];
}

const projectsData: Record<ProjectId, ProjectData> = {
  entoli: {
    title: 'Entoli',
    date: 'Nov 2026',
    description: 'A payment safety layer between an AI assistant and a bank transfer, built with team TestoBugs at the Bank of Cyprus Fintech Hackathon 7.0, where we won 2nd place. The AI can only propose supplier payments; fixed rules check each one and the owner approves once at Bank of Cyprus.',
    gallery: [
      assetUrl('assets/projects/gallery/entoli/1.png'),
      assetUrl('assets/projects/gallery/entoli/2.png'),
      assetUrl('assets/projects/gallery/entoli/3.png'),
    ],
    bullets: [
      { label: 'Invoice as untrusted input', text: 'Reads invoice PDFs itself and flags hidden or faint text and active content, so instructions aimed at the AI never reach it.' },
      { label: 'Deterministic checks', text: 'No language model in the decision: changed bank accounts, new payees, a shared scam list, duplicates, unusual amounts and per-AI limits produce a Ready, Hold or Block verdict with plain reasons.' },
      { label: 'Bank of Cyprus PSD2 sandbox', text: 'Payment initiation, OAuth authorisation and execution through a FastAPI gateway, with one-time approval links so only a person can approve.' },
      { label: 'MCP server and cards', text: 'Any MCP-capable AI can connect; MCP Apps cards show the evidence inside the chat. Covered by 186 automated tests.' },
    ],
    links: [{ label: 'github', url: 'https://github.com/tsembp/testobugs-boc-7' }],
    tags: ['Python', 'FastAPI', 'MCP', 'React', 'PSD2'],
  },
  stekki: {
    title: 'Stekki',
    date: 'Nov 2026 – Present',
    description: 'A multi-tenant loyalty platform for local small businesses, built with Apple and Google Wallet passes. I am co-founder and engineer; launching in January 2027 with 10+ shortlisted businesses and 70+ more interested across Cyprus and Greece.',
    gallery: [
      assetUrl('assets/projects/gallery/stekki/1.png'),
    ],
    bullets: [
      { label: 'Wallet passes', text: 'Built Apple Wallet pass issuance with live updates over APNs, plus location-aware pass relevance and notifications that respect consent, quiet-window and send-once rules.' },
      { label: 'Plan entitlements', text: 'Defined plan entitlements as one JSON policy, code-generated into Go and TypeScript and enforced server-side.' },
      { label: 'Admin console', text: 'Built the platform-admin console for onboarding businesses and managing plans.' },
    ],
    links: [{ label: 'getstekki.com', url: 'https://getstekki.com' }],
    tags: ['Go', 'PostgreSQL', 'Next.js', 'TypeScript', 'APNs'],
  },
  riflGo: {
    title: 'Exactly-Once RPC Layer (RIFL-Go)',
    date: 'Oct - Nov 2026',
    description: 'A RIFL-inspired exactly-once RPC layer over Go net/rpc, built for the Datacenter Computing course. Retries after lost replies never repeat side effects, even across server crashes.',
    gallery: [],
    bullets: [
      { label: 'Durable completion records', text: 'Commits each mutation and its completion record atomically in bbolt, so a restarted server replays the original result instead of re-executing.' },
      { label: 'Ack-based garbage collection', text: 'Clients piggyback their lowest unfinished sequence; per-client ordered buckets let the server reclaim records cheaply and reject stale requests.' },
      { label: 'Fault-injection benchmarks', text: 'Ran on bare-metal CloudLab with over 20 SIGKILLs per configuration; a standby took over in 2.1–3.7 ms median with zero duplicate effects.' },
      { label: 'Performance redesign', text: 'Redesigned the storage schema, cutting a 16% four-client slowdown to 2%.' },
    ],
    links: [{ label: 'github', url: 'https://github.com/tsembp/rifl-go' }],
    tags: ['Go', 'bbolt', 'net/rpc', 'CloudLab', 'Distributed Systems'],
  },
  studai: {
    title: '🧠 stud(ai)',
    date: 'May 2025',
    description: 'A Streamlit-based interactive study assistant powered by LangChain and LLMs. Transforms study notes into flashcards, quizzes, and summaries from uploaded PDFs or DOCX files.',
    gallery: [
      assetUrl('assets/projects/gallery/studai/1.png'),
    ],
    bullets: [
      { label: 'Notes upload', text: 'Upload .pdf or .docx study files.' },
      { label: 'Auto chunking & embedding', text: 'Processes and embeds document content.' },
      { label: 'Flashcard Generator', text: 'Auto-generates flashcards from notes.' },
      { label: 'Quiz Mode', text: 'Test yourself with auto-generated quizzes.' },
      { label: 'Ask Me Anything', text: 'Chat with your notes via LLM.' },
      { label: 'Summarize Notes', text: 'Get concise summaries of uploaded content.' },
    ],
    links: [{ label: 'github', url: 'https://github.com/tsembp/AI-Study-Mate' }],
    tags: ['Streamlit', 'LangChain', 'OpenAI', 'HuggingFace'],
  },
  wgDiscordBot: {
    title: '🤖 WG Task Notifier Bot',
    date: 'April 2025',
    description: 'A Discord bot that scrapes Wargaming\'s Backend SWE Course platform for new tasks and notifies 50+ course participants in real time. Automated what was previously a manual checking process.',
    gallery: [],
    bullets: [
      { label: 'Automated Monitoring', text: 'Checks for new tasks every 10 minutes via Selenium.' },
      { label: 'Real-Time Notifications', text: 'Posts instant alerts to a designated Discord channel.' },
      { label: 'Task Tracking', text: 'Maintains seen tasks to prevent duplicate notifications.' },
      { label: 'Command Interface', text: 'Retrieve tasks or trigger checks on demand.' },
    ],
    links: [{ label: 'github', url: 'https://github.com/tsembp/WG-Course-Task-Notifier-Bot' }],
    tags: ['Python', 'Selenium', 'Discord.py'],
  },
  jobApplicationTracker: {
    title: '💼 Job Application Tracker',
    date: 'January 2025',
    description: 'A full-stack web app built to manage and track job applications efficiently — born from my own internship hunt frustration.',
    gallery: [],
    bullets: [
      { label: 'CRUD Operations', text: 'Create, update, and delete entries effortlessly.' },
      { label: 'Advanced Filtering', text: 'Filter by status, type, location, or keyword.' },
      { label: 'Data Security', text: 'MySQL ensures safe, structured storage.' },
      { label: 'CSV Export', text: 'Export applications for offline access.' },
      { label: 'Data Insights', text: 'Charts and stats to visualize your progress.' },
    ],
    links: [
      { label: 'github', url: 'https://github.com/tsembp/Job-Application-Tracker' },
      { label: 'demo', url: 'https://www.youtube.com/watch?v=RFmE6xdIeuE' },
    ],
    tags: ['Java', 'Spring Boot', 'JavaScript', 'HTML', 'CSS', 'MySQL'],
  },
  osrh: {
    title: '🚕 One-Stop Ride-Hail (OSRH)',
    date: 'October - November 2025',
    description: 'As part of the EPL342 Databases course at the University of Cyprus, I co-designed and implemented a full relational database system and operational web app for a next-generation ride-hailing platform. My work covered schema design, T-SQL stored procedures and triggers, backend API integration, and a custom React frontend. Final grade: 9.5/10.',
    gallery: [
      assetUrl('assets/projects/gallery/osrh/1.png'),
      assetUrl('assets/projects/gallery/osrh/2.png'),
      assetUrl('assets/projects/gallery/osrh/3.png'),
    ],
    bullets: [
      { label: 'Advanced route-calculation sproc', text: 'Implemented a high-performance T-SQL stored procedure that computes all bridged routes between two geofenced zones, generating ~2200 alternative paths (up to 24 legs depth) in ~400 ms.' },
      { label: 'Backend API (Flask)', text: 'Built Python/pyodbc endpoints enabling the frontend to securely execute SQL queries, stored procedures, and views.' },
      { label: 'Reviews & messaging logic', text: 'Developed stored procedures for user-to-driver reviews and real-time passenger/driver message exchange.' },
      { label: 'Reporting engine', text: 'Authored SQL views and complex stored procedures for filtered management reports, including driver performance, trip analytics, and cost summaries.' },
      { label: 'Audit & logging triggers', text: 'Implemented trigger-based logging on ride requests for compliance, debugging, and analytics.' },
      { label: 'Database schema design', text: 'Co-designed a scalable relational model (ER and logical schema) for drivers, vehicles, routing, ride requests, documents, messaging, payments, and GDPR workflows.' },
      { label: 'React + TypeScript Passenger UI', text: 'Developed the passenger experience end-to-end: create/edit ride requests, choose services, receive matched rides, chat with drivers, submit reviews, and verify driver licenses.' },
    ],
    links: [{ label: 'github', url: 'https://github.com/tsembp/one-stop-ride-hail' }],
    tags: ['SQL Server', 'T-SQL', 'Flask', 'Python', 'React', 'TypeScript', 'Databases'],
  },
  quantLabs: {
    title: 'Quant Labs',
    date: 'In progress',
    description: 'An exchange-style market simulator for exploring quantitative trading ideas from first principles. Quant Labs models the mechanics beneath a trade: how orders rest, match, and become executions in a price-time-priority limit order book.',
    gallery: [],
    bullets: [],
    completed: [
      { label: 'Limit order book', text: 'Built the core Python order book with separate bid and ask sides, resting liquidity, and best-price tracking.' },
      { label: 'Matching engine', text: 'Implemented exchange-style matching that executes crossing orders using strict price-time priority.' },
      { label: 'Execution handling', text: 'Models full and partial fills while updating remaining order quantities and generated trades.' },
    ],
    inProgress: [
      { label: 'Market simulation', text: 'Expanding the engine with synthetic order flow and replayable market scenarios for controlled experiments.' },
      { label: 'Research tooling', text: 'Building analysis around book depth, spread, fills, and execution quality to evaluate trading ideas.' },
      { label: 'Strategy experiments', text: 'Using the simulated environment to test simple execution and market-making strategies.' },
    ],
    links: [],
    tags: ['Python', 'Algorithms', 'Market Microstructure', 'Quantitative Finance'],
  },
  others: {
    title: '💻 Other Projects',
    date: 'various',
    description: 'A collection of smaller projects spanning AI, algorithms, and web development.',
    gallery: [],
    bullets: [
      { label: 'AI News Feed', text: 'Web scraper that fetches BBC news and passes them to Gemini.' },
      { label: 'Recipe Finder', text: 'Web app using Spoonacular API to search for recipes.' },
      { label: 'Password Generator', text: 'Python desktop app for generating strong passwords.' },
      { label: 'Search Engine (TrieTree)', text: 'Simplified search engine using TrieNode in Java.' },
      { label: 'Latin Square Solver', text: 'Automated Latin Square solver in Java.' },
      { label: 'Chemical Formula Processor', text: 'Breaks down chemical formulas into elements.' },
    ],
    links: [{ label: 'github profile', url: 'https://github.com/tsembp' }],
    tags: [],
  },
};

const projectCards = [
  {
    id: 'entoli' as ProjectId,
    image: assetUrl('assets/projects/previews/entoli.png'),
    title: 'Entoli - BoC Hackathon 7.0',
    summary: 'MCP server that checks AI-proposed invoice payments before approval',
    tags: ['Python', 'FastAPI', 'MCP', 'PSD2'],
  },
  {
    id: 'stekki' as ProjectId,
    image: assetUrl('assets/projects/previews/stekki-wallet.png'),
    title: 'Stekki',
    summary: 'Multi-tenant digital loyalty platform for local businesses',
    tags: ['Go', 'PostgreSQL', 'Next.js', 'APNs'],
  },
  {
    id: 'riflGo' as ProjectId,
    image: assetUrl('assets/projects/previews/rifl-go.png'),
    title: 'RIFL-Go',
    summary: 'Exactly-once RPC layer that survives server crashes',
    tags: ['Go', 'bbolt', 'CloudLab', 'Distributed Systems'],
  },
  {
    id: 'quantLabs' as ProjectId,
    image: assetUrl('assets/projects/previews/quantlabs.svg'),
    title: 'Quant Labs',
    summary: 'Limit order book and market microstructure simulator',
    tags: ['Python', 'Algorithms', 'Market Microstructure'],
  },
  {
    id: 'osrh' as ProjectId,
    image: assetUrl('assets/projects/previews/osrh.png'),
    title: 'One-Stop Ride-Hail',
    imagePosition: 'top',
    summary: 'Relational database and web app for ride-hailing',
    tags: ['SQL Server', 'T-SQL', 'Flask', 'React'],
  },
];

const Projects = () => {
  const [modalProject, setModalProject] = useState<ProjectId | null>(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | null>(null);

  const closeModal = useCallback(() => {
    setModalProject(null);
    setSelectedGalleryImage(null);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (selectedGalleryImage) {
        setSelectedGalleryImage(null);
        return;
      }
      closeModal();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = modalProject || selectedGalleryImage ? 'hidden' : 'auto';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = 'auto';
    };
  }, [modalProject, selectedGalleryImage, closeModal]);

  const project = modalProject ? projectsData[modalProject] : null;

  return (
    <section id="projects">
      <div className="inner">
        <div className="projects-header">
          <div>
            <p className="section-label">projects</p>
            <h2 className="section-title">Featured Work</h2>
          </div>
          <p className="projects-intro">
            Click a project to open a detail view with screenshots, context, stack, and source links.
          </p>
        </div>

        <div className="projects-grid">
          {projectCards.map(({ id, image, imagePosition, title, summary, tags }) => (
            <div className="project-card" key={id} onClick={() => setModalProject(id)}>
              <div className="project-card-image">
                <img src={image} alt={title} style={imagePosition ? { objectPosition: imagePosition } : undefined} />
              </div>
              <div className="project-card-content">
                <div className="project-card-top">
                  <h3>{title}</h3>
                  <span className="project-card-arrow" aria-hidden="true">
                    <i className="fas fa-up-right-and-down-left-from-center"></i>
                  </span>
                </div>
                <p>{summary}</p>
                <div className="project-card-tags">
                  {tags.map(tag => <span className="tech-tag" key={tag}>{tag}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-more">
          <a className="btn btn-outline" href="https://github.com/tsembp" target="_blank" rel="noreferrer">
            See more on GitHub ↗
          </a>
        </div>
      </div>

      {modalProject && project && (
        <div
          className="modal show"
          style={{ display: 'block' }}
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
        >
          <div className="modal-content">
            <span className="close-modal" onClick={closeModal}>&times;</span>
            <h3>{project.title}</h3>
            <h5>// {project.date}</h5>
            <p>{project.description}</p>
            {project.completed && project.completed.length > 0 && (
              <>
                <h4 className="project-detail-heading">Completed</h4>
                <ul>
                  {project.completed.map(({ label, text }) => (
                    <li key={label}><strong>{label}:</strong> {text}</li>
                  ))}
                </ul>
              </>
            )}
            {project.inProgress && project.inProgress.length > 0 && (
              <>
                <h4 className="project-detail-heading">In Progress</h4>
                <ul>
                  {project.inProgress.map(({ label, text }) => (
                    <li key={label}><strong>{label}:</strong> {text}</li>
                  ))}
                </ul>
              </>
            )}
            {project.bullets.length > 0 && (
              <ul>
                {project.bullets.map(({ label, text }) => (
                  <li key={label}><strong>{label}:</strong> {text}</li>
                ))}
              </ul>
            )}
            {project.gallery && project.gallery.length > 0 && (
              <div className="project-gallery">
                <p className="project-gallery-label">gallery</p>
                <div className="project-gallery-grid">
                  {project.gallery.map((image, i) => (
                    <button
                      key={i}
                      className="project-gallery-item"
                      onClick={() => setSelectedGalleryImage(image)}
                    >
                      <img src={image} alt={`${project.title} gallery ${i + 1}`} />
                    </button>
                  ))}
                </div>
              </div>
            )}
            <p>
              {project.links.map(({ label, url }, i) => (
                <a key={i} href={url} target="_blank" rel="noreferrer">{label} ↗</a>
              ))}
            </p>
            {project.tags.length > 0 && (
              <div className="tech-stack">
                {project.tags.map(tag => (
                  <span className="tech-tag" key={tag}>{tag}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {selectedGalleryImage && (
        <div className="gallery-lightbox" onClick={() => setSelectedGalleryImage(null)}>
          <button className="gallery-lightbox-close" aria-label="Close image">
            &times;
          </button>
          <img
            src={selectedGalleryImage}
            alt="Project gallery preview"
            className="gallery-lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Projects;

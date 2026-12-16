import type { IconType } from 'react-icons';
import {
  FaCode,
  FaDatabase,
  FaJava,
  FaLink,
  FaProjectDiagram,
  FaCheckCircle,
  FaCodeBranch,
  FaServer,
  FaSyncAlt
} from 'react-icons/fa';
import {
  SiDocker,
  SiFastapi,
  SiGit,
  SiGo,
  SiGrafana,
  SiKubernetes,
  SiLangchain,
  SiLinux,
  SiMysql,
  SiPostgresql,
  SiPrometheus,
  SiPython,
  SiSpringboot,
  SiSqlalchemy,
} from 'react-icons/si';

const skillGroups = [
  {
    label: 'languages',
    items: ['Go', 'Python', 'Java', 'SQL'],
  },
  {
    label: 'frameworks',
    items: ['FastAPI', 'Spring Boot', 'SQLAlchemy', 'LangChain'],
  },
  {
    label: 'databases',
    items: ['PostgreSQL', 'MySQL', 'SQL Server'],
  },
  {
    label: 'tools',
    items: ['Linux', 'Git', 'Docker', 'Kubernetes', 'Grafana', 'Prometheus', 'CI/CD Pipelines'],
  },
  {
    label: 'ai tooling',
    items: ['LLM Pipelines'],
  },
  {
    label: 'practices',
    items: ['Distributed Systems', 'Code Review', 'Testing'],
  },
];

const skillIcons: Record<string, IconType> = {
  Python: SiPython,
  Go: SiGo,
  Java: FaJava,
  SQL: FaDatabase,
  FastAPI: SiFastapi,
  'Spring Boot': SiSpringboot,
  SQLAlchemy: SiSqlalchemy,
  LangChain: SiLangchain,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  'SQL Server': FaServer,
  Linux: SiLinux,
  Git: SiGit,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Grafana: SiGrafana,
  Prometheus: SiPrometheus,
  'CI/CD Pipelines': FaSyncAlt,
  'LLM Pipelines': FaLink,
  'Distributed Systems': FaProjectDiagram,
  'Code Review': FaCodeBranch,
  Testing: FaCheckCircle,
};

const skillIconColors: Record<string, string> = {
  Python: '#3776AB',
  Java: '#E76F00',
  SQL: '#4DB6AC',
  FastAPI: '#009688',
  'Spring Boot': '#6DB33F',
  SQLAlchemy: '#D32F2F',
  LangChain: '#2FBF8F',
  PostgreSQL: '#4F8FD6',
  MySQL: '#4C9FC2',
  'SQL Server': '#CC2927',
  Linux: '#FCC624',
  Git: '#F05033',
  Docker: '#2496ED',
  Kubernetes: '#326CE5',
  Grafana: '#F46800',
  Prometheus: '#E6522C',
  Go: '#00ADD8',
  'CI/CD Pipelines': '#4CAF50',
  'LLM Pipelines': '#B388FF',
  'Distributed Systems': '#64B5F6',
  'Code Review': '#81C784',
  Testing: '#66BB6A',
};

const About = () => {
  return (
    <section id="about">
      <p className="section-label">about</p>
      <h2 className="section-title">Who I Am</h2>

      <div className="about-grid">
        <div className="about-bio">
          <ul className="about-list">
            <li>Final-year Computer Science student (GPA 8.08/10) focused on backend, distributed systems and reliable infrastructure software.</li>
            <li>Co-founder of Stekki, a multi-tenant loyalty platform with Apple/Google Wallet passes, built in Go, PostgreSQL and Next.js.</li>
            <li>Looking for graduate and internship roles in backend, infrastructure, cloud, DevOps and SRE, especially in trading, fintech and payments; EU citizen, open to relocation.</li>
            <li>Merged contributions to Pydantic (29k+ stars) and Meta&apos;s Pyrefly type checker.</li>
            <li>
              Won{' '}
              <a
                className="cite-link"
                href="https://medium.com/the-crowdpolicy-collection-en/boc-fintech-hackathon-7-0-building-the-future-of-fintech-en-9f3271aef2c3"
                target="_blank"
                rel="noreferrer"
                title="Read the Hackathon 7.0 article on Medium"
              >
                2nd place
              </a>
              {' '}at the Bank of Cyprus Hackathon 7.0 (135 contestants in 50 teams) and{' '}
              <a
                className="cite-link"
                href="https://medium.com/the-crowdpolicy-collection-en/boc-fintech-hackathon-6-0-empowering-innovation-in-the-new-era-of-fintech-7d398987713a"
                target="_blank"
                rel="noreferrer"
                title="Read the Hackathon 6.0 article on Medium"
              >
                3rd place
              </a>
              {' '}at Hackathon 6.0 with my team TestoBugs.
            </li>
          </ul>
        </div>

        <div className="skills-block">
          {skillGroups.map(({ label, items }) => (
            <div className="skills-category" key={label}>
              <p className="skills-category-label">{label}</p>
              <div className="skills-tags">
                {items.map((item) => {
                  const SkillIcon = skillIcons[item] ?? FaCode;

                  return (
                    <span className="skill-tag" key={item}>
                      <SkillIcon
                        className="skill-tag-icon"
                        aria-hidden="true"
                        style={{ color: skillIconColors[item] ?? 'var(--accent)' }}
                      />
                      <span>{item}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

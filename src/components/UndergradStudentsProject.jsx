import React, { useState } from 'react';
import { GitHub, Search, ArrowOutward, GroupsOutlined, CodeOutlined, PsychologyOutlined, SportsEsportsOutlined, SchoolOutlined } from '@mui/icons-material';
import './UndergradStudentsProject.scss';

const projects = [
  {
    "id": 1,
    "name": "AGGIEREVIEW",
    "category": "Unspecified",
    "members": [
      "Abdoul Zeba",
      "Abdullah Zubair",
      "Jason Momanyi",
      "Robert Reid"
    ],
    "facultyAdvisor": [],
    "repos": []
  },
  {
    "id": 2,
    "name": "VR game that simulates the real-life effects of alcohol",
    "category": "Virtual Reality",
    "members": [
      "Justin Nguyen",
      "Melvin Marin Avelino",
      "Jaylan Hunter",
      "Kristopher Poston",
      "Cameron Allen"
    ],
    "facultyAdvisor": [],
    "repos": [
      {
        "label": "GitHub Repository",
        "url": "https://github.com/jalenangus/SeniorProject"
      }
    ]
  },
  {
    "id": 3,
    "name": "THE RIGHT BEAT",
    "category": "Unspecified",
    "members": [
      "Nandi Hawkins",
      "Jaidan Sullivan",
      "Jonathan Little"
    ],
    "facultyAdvisor": [],
    "repos": [
      {
        "label": "GitHub Repository",
        "url": "https://github.com/nanhawku/COMP496_Group1Code"
      }
    ]
  },
  {
    "id": 4,
    "name": "MY CNN",
    "category": "AI & Computing",
    "members": [
      "Bryce Dinkins",
      "Sequoia Quinn",
      "Sanai McClary",
      "Kelvin Rattley"
    ],
    "facultyAdvisor": [],
    "repos": []
  },
  {
    "id": 5,
    "name": "EXPLAINABLE AI FOR PHENOTYPE PREDICTION",
    "category": "AI & Computing",
    "members": [
      "Kori Jackson",
      "Micah Hill",
      "Jalen Angus",
      "Cameron Tatum"
    ],
    "facultyAdvisor": [],
    "repos": []
  },
  {
    "id": 6,
    "name": "NANNYBOT",
    "category": "Unspecified",
    "members": [
      "Aryaunna Armstrong",
      "A'reya Davis",
      "Kaciopey Ikounga"
    ],
    "facultyAdvisor": [],
    "repos": [
      {
        "label": "GitHub Repository",
        "url": "https://github.com/Atarmstrong1/Nannybot"
      }
    ]
  }
];
const categories = ["All projects", ...new Set(projects.map(p => p.category))];
const icons = { "Unspecified": CodeOutlined, "AI & Computing": PsychologyOutlined, "Virtual Reality": SportsEsportsOutlined };
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').toLowerCase();

export default function UndergradStudentsProject() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All projects');
  const visible = projects.filter(p => (category === 'All projects' || p.category === category) && normalize([p.name, `Team ${p.id}`, p.category, ...p.members, ...p.facultyAdvisor].join(' ')).includes(normalize(query.trim())));
  const studentCount = projects.reduce((n,p) => n+p.members.length,0);
  const repoCount = projects.reduce((n,p) => n+p.repos.length,0);
  return (
    <main className="ug-project-showcase">
      <header className="ugp-hero">
        <div className="ugp-inner">
          <div className="ugp-eyebrow">UNDERGRADUATE RESEARCH <span /> PROJECT SHOWCASE</div>
          <h1>Undergraduate<br/><em>Student Projects.</em></h1>
          <p>Explore undergraduate student projects and the teams behind them, with links to their technical work where available.</p>
          <div className="ugp-stats">
            {[[projects.length,'Project teams'],[studentCount,'Team member entries'],[repoCount,'GitHub repositories']].map(([value,label]) => <div key={label}><strong>{String(value).padStart(2,'0')}</strong><span>{label}</span></div>)}
          </div>
        </div>
      </header>
      <section className="ugp-inner ugp-content" aria-label="Project gallery">
        <div className="ugp-toolbar">
          <div><div className="ugp-overline">THE PROJECT GALLERY</div><h2>Meet the teams</h2></div>
          <label className="ugp-search"><Search aria-hidden="true"/><input aria-label="Search projects or students" placeholder="Search projects, teams, students…" value={query} onChange={e => setQuery(e.target.value)}/></label>
        </div>
        <div className="ugp-filters" aria-label="Filter by project category">
          {categories.map(c => <button type="button" key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
        </div>
        <p className="ugp-count" aria-live="polite">Showing {visible.length} of {projects.length} projects</p>
        <div className="ugp-grid">
          {visible.map((p,i) => { const Icon = icons[p.category]; return (
            <article className="ugp-card" key={p.id} style={{'--delay': `${Math.min(i,8)*45}ms`}}>
              <div className="ugp-card-top"><div className="ugp-project-icon"><Icon aria-hidden="true"/></div><span className="ugp-team-number">TEAM {String(p.id).padStart(2,'0')}</span></div>
              <div className="ugp-category">{p.category === "Unspecified" ? "Student project" : p.category}</div>
              <h3>{p.name}</h3>
              {!!p.facultyAdvisor.filter(a => a.trim()).length && <div className="ugp-advisors"><h4><SchoolOutlined aria-hidden="true"/> Faculty advisors</h4><ul>{p.facultyAdvisor.filter(a => a.trim()).map(a => <li key={a}>{a}</li>)}</ul></div>}
              <div className="ugp-members"><h4><GroupsOutlined aria-hidden="true"/> Team members <span>{p.members.length}</span></h4><ul>{p.members.map(m => <li key={m}><span className="ugp-avatar" aria-hidden="true">{m.split(' ').map(n => n[0]).filter(Boolean).slice(0,2).join('')}</span>{m}</li>)}</ul></div>
              <footer className="ugp-links"><h4><CodeOutlined aria-hidden="true"/> Source code</h4>
                {p.repos.map(r => <a className="ugp-repo" key={r.url} href={r.url} target="_blank" rel="noopener noreferrer"><GitHub aria-hidden="true"/><span>{r.label}</span><ArrowOutward className="ugp-external" aria-hidden="true"/></a>)}
                {!p.repos.length && <span className="ugp-unavailable">Repository link not provided</span>}
              </footer>
            </article>
          ); })}
        </div>
        {!visible.length && <div className="ugp-empty"><h3>No matching projects</h3><p>Try another search or select a different category.</p><button type="button" onClick={() => {setQuery('');setCategory('All projects');}}>Clear filters</button></div>}
      </section>
    </main>
  );
}

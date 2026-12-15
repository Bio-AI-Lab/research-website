import React, { useState } from 'react';
import { GitHub, Search, ArrowOutward, LockOutlined, GroupsOutlined, CodeOutlined, DevicesOutlined, PsychologyOutlined, SportsEsportsOutlined, SecurityOutlined, SensorsOutlined } from '@mui/icons-material';
import './StudentUndergradProject.scss';

const repo = (label, path, isPrivate = false) => ({ label, url: `https://github.com/${path}`, isPrivate });
const projects = [
  { id: 1, team: 'Team Rev', name: 'THE ROCKS, Inc. Digital Services', category: 'Web & Mobile', description: 'A suite of digital services including a chapter locator, volunteer management system and iOS application.', members: ['Tatianna Davis','Mamudu Cole','Bryce Ferguson','Madison Pegram'], repos: [repo('ROCKS Prototype','tatiannadavis787/ROCKS-Prototype'),repo('Chapter Locator','BryceFerguson04/ROCKS-Chapter-Locator'),repo('iOS Application','mamuducole/SeniorProject_COMP495_IOSROCKSAPP')], live: 'https://rocks-prototype.vercel.app' },
  { id: 2, name: 'Révéla', category: 'Web & Mobile', description: 'A mobile application providing on-device cosmetic skin insights.', members: ['Darrell Pratt',"K’von Gates",'Staci Tranquille','Megan Pearce'], repos: [repo('Révéla','ifwoctopi/Revela')] },
  { id: 3, name: 'KernelForge', category: 'AI & Computing', description: 'A GPU kernel optimization tool guided by a language model.', members: ['Ambrose Yancey','Bryson Wingate','Elijah Tucker','Izayah Briggs'], repos: [repo('GPU Kernel Tool','NicholasAmbroseYancey/gpukernel_tool')] },
  { id: 4, team: 'Team Spiderman', name: 'BiteWise', category: 'Web & Mobile', description: 'A mobile application for meal planning.', members: ['Indya Griffin','Jamaria Miles','Jeremiah Jenkins','Vance Swaby'], repos: [repo('BiteWise','indyacourtney-dev/BiteWise')] },
  { id: 5, name: 'StyleScan', category: 'Web & Mobile', description: 'An iPhone application that uses a face scan to suggest hairstyles and colors.', members: ['Ryan Bolt','Noah Bunn','David Knox','Jarrell Massey'], repos: [repo('StyleScan','boltydev/style-scan-app')] },
  { id: 6, name: 'QuietSpace', category: 'IoT & Monitoring', description: 'A noise monitoring solution for library study rooms.', members: ['Kanylia Reid','Aiden Rankin','Jayvon Bell','Jerry Hemphill'], repos: [repo('QuietSpace','kanyliar/QuietSpace')], live: 'https://quietspace.northcentralus.cloudapp.azure.com' },
  { id: 7, name: 'Bloom', category: 'Web & Mobile', description: 'A wellness and campus life application for NC A&T students.', members: ['ZyAria Stokley-Nesbitt','Haliyah Walker','Sydney Jackson','Azalea Bolden Andrade'], repos: [repo('Backend API','NCAT-Senior-Project/bloom-api',true),repo('Mobile App','NCAT-Senior-Project/bloom-mobile',true)], live: 'https://bloom-api-bxai.onrender.com', liveLabel: 'API server' },
  { id: 8, name: 'ClearPolicy', category: 'Privacy & Security', description: 'A plain-language privacy policy reader.', members: ['Taylor Ross','Anthony Charleston',"A’Mon Crenshaw"], repos: [repo('ClearPolicy','tjross28/Comp-496---TJ-Anthony-Amon-Prema')] },
  { id: 9, name: 'Ashbound, The Last Ascent', category: 'Game Development', description: 'A 2D action roguelite game.', members: ['Nii Oye Kpakpo','Marcus Young','Sage Snead','Kelvin Quaicoe'], repos: [repo('Roguelike Project','Marcus8765/COMP-495-496-Roguelike-Project',true)] },
];
const categories = ['All projects', ...new Set(projects.map(p => p.category))];
const icons = { 'Web & Mobile': DevicesOutlined, 'AI & Computing': PsychologyOutlined, 'IoT & Monitoring': SensorsOutlined, 'Privacy & Security': SecurityOutlined, 'Game Development': SportsEsportsOutlined };
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').toLowerCase();

export default function UndergradStudentsProject() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All projects');
  const visible = projects.filter(p => (category === 'All projects' || p.category === category) && normalize([p.name, `Team ${p.id}`, p.team || '', p.description, p.category, ...p.members].join(' ')).includes(normalize(query.trim())));
  const studentCount = projects.reduce((n,p) => n+p.members.length,0);
  const repoCount = projects.reduce((n,p) => n+p.repos.length,0);
  return (
    <main className="sd-showcase">
      <header className="sd-hero">
        <div className="sd-inner">
          <div className="sd-eyebrow">COMP 496 <span /> FALL 2026</div>
          <h1>Undergraduate<br/><em>Student Projects.</em></h1>
          <p>Explore the senior design projects from our undergraduate students — ideas brought to life through software, research and collaboration.</p>
          <div className="sd-stats">
            {[[projects.length,'Project teams'],[studentCount,'Student innovators'],[repoCount,'GitHub repositories']].map(([value,label]) => <div key={label}><strong>{String(value).padStart(2,'0')}</strong><span>{label}</span></div>)}
          </div>
        </div>
      </header>
      <section className="sd-inner sd-content" aria-label="Project gallery">
        <div className="sd-toolbar">
          <div><div className="sd-overline">THE PROJECT GALLERY</div><h2>Meet the teams</h2></div>
          <label className="sd-search"><Search aria-hidden="true"/><input aria-label="Search projects or students" placeholder="Search projects, teams, students…" value={query} onChange={e => setQuery(e.target.value)}/></label>
        </div>
        <div className="sd-filters" aria-label="Filter by project category">
          {categories.map(c => <button type="button" key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
        </div>
        <p className="sd-count" aria-live="polite">Showing {visible.length} of {projects.length} projects</p>
        <div className="sd-grid">
          {visible.map((p,i) => { const Icon = icons[p.category]; return (
            <article className="sd-card" key={p.id} style={{'--delay': `${Math.min(i,8)*45}ms`}}>
              <div className="sd-card-top"><div className="sd-project-icon"><Icon aria-hidden="true"/></div><span className="sd-team-number">TEAM {String(p.id).padStart(2,'0')}</span></div>
              <div className="sd-category">{p.category}</div>
              <h3>{p.name}</h3>
              {p.team && <div className="sd-team-name">{p.team}</div>}
              <p className="sd-description">{p.description}</p>
              <div className="sd-members"><h4><GroupsOutlined aria-hidden="true"/> Team members <span>{p.members.length}</span></h4><ul>{p.members.map(m => <li key={m}><span className="sd-avatar" aria-hidden="true">{m.split(' ').map(n => n[0]).filter(Boolean).slice(0,2).join('')}</span>{m}</li>)}</ul></div>
              <footer className="sd-links"><h4><CodeOutlined aria-hidden="true"/> Source code</h4>
                {p.repos.map(r => <a className="sd-repo" key={r.url} href={r.url} target="_blank" rel="noopener noreferrer"><GitHub aria-hidden="true"/><span>{r.label}</span>{r.isPrivate && <span className="sd-private"><LockOutlined aria-hidden="true"/> Private</span>}<ArrowOutward className="sd-external" aria-hidden="true"/></a>)}
                {p.live && <a className="sd-live" href={p.live} target="_blank" rel="noopener noreferrer">{p.liveLabel || 'View live project'}<ArrowOutward aria-hidden="true"/></a>}
              </footer>
            </article>
          ); })}
        </div>
        {!visible.length && <div className="sd-empty"><h3>No matching projects</h3><p>Try another search or select a different category.</p><button type="button" onClick={() => {setQuery('');setCategory('All projects');}}>Clear filters</button></div>}
      </section>
    </main>
  );
};
export default StudentUndergradProject;
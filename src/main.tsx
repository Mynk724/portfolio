/// <reference types="vite/client" />
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { profile, projects, services } from './data';
import './styles.css';

const ASSET_BASE = import.meta.env.BASE_URL;

const PROFILE_IMAGE =
  `${ASSET_BASE}assets/profile.webp`;

const RESUME_URL =
  `${ASSET_BASE}assets/Mayank_Gupta_Resume.pdf`;


function App() {
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  return <>
    <a className="skip-link" href="#home">Skip to main content</a>
    <header className="header"><div className="shell nav"><a className="mark" href="#home" aria-label="Mayank Gupta home">MG<span>.</span></a><nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></nav></div></header>
    <main id="home" className="shell">
      <section className="hero"><div><p className="eyebrow">M.Sc. Data Science · NMIMS</p><h1>Mayank Gupta<span>.</span></h1><p className="role">{profile.role}</p><p className="intro">I build intelligent systems for business automation, predictive analytics and quantitative research.</p><div className="actions"><a className="primary" href="#contact">Discuss a project</a><a className="secondary" href="#projects">Explore my work ↗</a>
        <a
          className="secondary resume-button"
          href={RESUME_URL}
          download="Mayank_Gupta_Resume.pdf"
        >
          Download résumé ↓
        </a></div></div><div className="hero-side">
        <div className="profile-photo-wrapper">
          <img
            className="profile-photo"
            src={PROFILE_IMAGE}
            alt="Mayank Gupta professional portrait"
            width={800}
            height={800}
            loading="eager"
            decoding="async"
          />
        </div>
<div className="signal"><span className="dot"/> Open to freelance collaborations</div><div className="focus"><small>FOCUS AREAS</small><p>AI systems<br/>Financial modelling<br/>Data engineering</p></div><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></div></section>
      <section id="projects"><div className="section-head"><div><p className="eyebrow">Portfolio</p><h2>Selected work</h2></div></div><div className="filters" aria-label="Filter projects">{categories.map(c=><button key={c} aria-pressed={category===c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="project-grid">{projects.filter(p=>category==='All'||p.category===category).map(p=><article className="project" key={p.title}><div className="project-top"><span>{p.category}</span></div><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-end"><small>{p.status}</small>{p.link&&<a href={p.link} target="_blank" rel="noreferrer">View project ↗</a>}</div></article>)}</div></section>
      <section id="services"><p className="eyebrow">Freelance</p><h2>How I can help</h2><div className="service-grid">{services.map(s=><article key={s.title}><h3>{s.title}</h3><p>{s.description}</p><a href="#contact">Discuss requirements ↗</a></article>)}</div></section>
      <section id="about" className="about"><div><p className="eyebrow">About</p><h2>Research-minded.<br/>Application-focused.</h2></div><div><p>I am currently pursuing an M.Sc. in Data Science at NMIMS, with a background in Data Science & Data Analytics from VES College. My work combines AI engineering, statistical evaluation, and financial research.</p><p>Based in {profile.location}. Open to freelance collaborations and early-career opportunities.</p><a
          className="secondary about-resume"
          href={RESUME_URL}
          download="Mayank_Gupta_Resume.pdf"
        >
          Download résumé ↓
        </a></div></section>
      <section id="contact" className="contact"><p className="eyebrow">Contact</p><h2>Have a project in mind?</h2><p>Let's discuss the problem, scope and deliverables.</p><div className="actions">{profile.email&&<a className="primary" href={'mailto:'+profile.email}>Email me</a>}{profile.linkedin&&<a className="secondary" href={profile.linkedin}>LinkedIn ↗</a>}<a className="secondary" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></div></section>
    </main><footer className="shell">© {new Date().getFullYear()} Mayank Gupta</footer>
  </>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);

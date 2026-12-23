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
    <header className="header"><div className="shell nav"><a className="mark" href="#home" aria-label="Mayank Gupta home">MG<span>.</span></a><nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#research">Research</a><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></nav></div></header>
    <main id="home" className="shell">
      <section className="hero"><div><p className="eyebrow">M.Sc. Data Science · NMIMS</p><h1>Mayank Gupta<span>.</span></h1><p className="role">{profile.role}</p><p className="intro">M.Sc. Data Science student with hands-on experience in developing intelligent systems, machine learning models, financial research frameworks and data-driven applications.</p><div className="actions"><a className="primary" href="#contact">Get in touch</a><a className="secondary" href="#projects">Explore my work ↗</a>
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
<div className="signal"><span className="dot"/> Open to internships, full-time roles and freelance projects</div><div className="focus"><small>FOCUS AREAS</small><p>AI systems<br/>Financial modelling<br/>Data engineering</p></div><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></div></section>
      <section id="projects"><div className="section-head"><div><p className="eyebrow">Portfolio</p><h2>Selected work</h2></div></div><div className="filters" aria-label="Filter projects">{categories.map(c=><button key={c} aria-pressed={category===c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="project-grid">{projects.filter(p=>category==='All'||p.category===category).map(p=><article className="project" key={p.title}><div className="project-top"><span>{p.category}</span></div><h3>{p.title}</h3>
{p.title === 'QuantResearch AI' && (
  <div className="project-visual">
    <a href={`${ASSET_BASE}assets/projects/quantresearch.webp`}
      target="_blank" rel="noreferrer"
      aria-label="View research dashboard screenshot">
      <img
        src={`${ASSET_BASE}assets/projects/quantresearch.webp`}
        alt="Actual QuantResearch AI research dashboard"
        loading="lazy"
        decoding="async"
        width={1200}
        height={750}
      />
    </a>
    <p className="visual-caption">
      Actual research dashboard — click to enlarge.
    </p>
  </div>
)}
{p.title === 'SupportFlow AI' && (
  <div className="architecture-panel">
    <div className="architecture-heading">
      MULTI-AGENT ARCHITECTURE
    </div>
    <div className="architecture-node">
      Classification Agent
    </div>
    <div className="architecture-arrow">↓</div>
    <div className="architecture-row">
      <div className="architecture-node">
        Knowledge Retrieval
      </div>
      <div className="architecture-node">
        Investigation Agent
      </div>
    </div>
    <div className="architecture-arrow">↓</div>
    <div className="architecture-node">
      Resolution Agent
    </div>
    <div className="architecture-arrow">↓</div>
    <div className="architecture-node">
      Quality Assurance Agent
    </div>
    <div className="architecture-arrow">↓</div>
    <div className="architecture-row">
      <div className="architecture-success">
        <small>Validated</small>
        Customer Response
      </div>
      <div className="architecture-escalation">
        <small>Unresolved / High-risk</small>
        Escalation Agent
      </div>
    </div>
    <p className="visual-caption">
      Simplified conceptual workflow. Additional
      investigation and retrieval loops omitted.
    </p>
  </div>
)}
<p>{p.description}</p>

<div className="project-evidence">
  {p.evidence.map(metric => (
    <div className="evidence-item" key={metric.label}>
      <strong>{metric.value}</strong>
      <span>{metric.label}</span>
    </div>
  ))}
</div>

<div className="project-application">
  <small>POTENTIAL APPLICATIONS</small>
  <p>{p.application}</p>
</div>
<div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-end"><small>{p.status}</small>{p.link&&<a href={p.link} target="_blank" rel="noreferrer">View project ↗</a>}</div></article>)}</div></section>
      <section id="research" aria-labelledby="research-heading">
        <p className="eyebrow">Independent research</p>
        <h2 id="research-heading">Research &amp; Working Papers</h2>
        <article className="project">
          <div className="project-top"><span>Working paper · Submitted to SSRN · December 2026</span></div>
          <h3>Financial NLP and Trading Delivery Information in Indian Equity Ranking</h3>
          <p><em>An Exploratory Empirical Study of Predictive Value, Model Robustness and Data Integrity</em></p>
          <p>Mayank Gupta · Independent Researcher · SSRN Abstract ID: 7856419</p>
          <div className="project-evidence">
            <div className="evidence-item"><strong>676</strong><span>Development walk-forward evaluation dates</span></div>
            <div className="evidence-item"><strong>377</strong><span>Historical matched evaluation dates</span></div>
            <div className="evidence-item"><strong>14</strong><span>Additional comparative hypotheses</span></div>
          </div>
          <p>Investigated the incremental predictive value of financial announcement sentiment and trading delivery information using controlled ablations, comparative machine learning benchmarks, purged walk-forward evaluation, Newey–West HAC inference, block bootstrapping and Holm correction.</p>
          <p>Historical improvements were not consistently statistically supported across periods. The study documents data integrity and model robustness limitations; independent holdout confirmation remains pending.</p>
          <div className="tags"><span>Python</span><span>Financial NLP</span><span>Machine Learning</span><span>Quantitative Finance</span><span>Econometrics</span></div>
          <div className="project-end"><small>Submitted · Awaiting SSRN screening · Not peer-reviewed</small><a href="https://mynk724.github.io/QuantResearch-AI/" target="_blank" rel="noreferrer">Research dashboard ↗</a><a href="https://github.com/Mynk724/QuantResearch-AI" target="_blank" rel="noreferrer">GitHub repository ↗</a></div>
        </article>
      </section>
      <section id="services"><p className="eyebrow">Capabilities &amp; Services</p><h2>How I can contribute</h2><div className="service-grid">{services.map(s=><article key={s.title}><h3>{s.title}</h3>
<p>{s.description}</p>

<ul className="service-deliverables">
  {s.deliverables.map(item => (
    <li key={item}>{item}</li>
  ))}
</ul>
<a href="#contact">Discuss opportunities ↗</a></article>)}</div></section>
      
      <section id="skills" className="skills">
        <p className="eyebrow">Expertise</p>
        <h2>Technical capabilities</h2>

        <div className="skills-grid">

          <article>
            <h3>AI Engineering</h3>
            <div className="tags">
              <span>LangGraph</span>
              <span>LangChain</span>
              <span>RAG</span>
              <span>OpenAI API</span>
              <span>FinBERT</span>
              <span>Transformers</span>
            </div>
          </article>

          <article>
            <h3>Machine Learning</h3>
            <div className="tags">
              <span>Scikit-learn</span>
              <span>TensorFlow</span>
              <span>XGBoost</span>
              <span>Statistical Modelling</span>
              <span>Model Evaluation</span>
            </div>
          </article>

          <article>
            <h3>Backend & Data</h3>
            <div className="tags">
              <span>Python</span>
              <span>FastAPI</span>
              <span>Flask</span>
              <span>PostgreSQL</span>
              <span>MySQL</span>
              <span>FAISS</span>
              <span>ChromaDB</span>
            </div>
          </article>

          <article>
            <h3>Financial Analytics</h3>
            <div className="tags">
              <span>Factor Research</span>
              <span>Time Series Analysis</span>
              <span>Risk Analytics</span>
              <span>Backtesting</span>
              <span>Financial NLP</span>
            </div>
          </article>

        </div>
      </section>

<section id="about" className="about about-detailed">
  <div>
    <p className="eyebrow">About</p>
    <h2>About me.</h2>
    <p className="about-summary">
      Research-minded. Application-focused.
      Committed to continuous learning.
    </p>
  </div>
  <div className="about-biography">
    <p>
      I am Mayank Gupta, currently pursuing an M.Sc. in
      Data Science at NMIMS Nilkamal School of Mathematics,
      Applied Statistics &amp; Analytics, with a bachelor’s
      degree in Data Science &amp; Data Analytics from
      VES College.
    </p>
    <p>
      My interests lie at the intersection of artificial
      intelligence, machine learning, statistical modelling,
      software development and financial analytics.
      I focus on applying theoretical concepts to practical
      problems through hands-on research and application
      development.
    </p>
    <p>
      My project experience includes multi-agent AI systems,
      retrieval-augmented generation, systematic equity
      research, financial sentiment analysis, macroeconomic
      risk modelling and anomaly detection.
    </p>
    <p>
      Through these projects, I have gained practical
      experience in Python, machine learning, data engineering,
      API integration, statistical evaluation and application
      development.
    </p>
    <p>
      I also have internship experience in no-code web
      development at Rebel Corp, where I gained exposure to
      website development, business requirements and
      client communication.
    </p>
    <p>
      I am particularly interested in developing reliable,
      interpretable and practical data-driven solutions,
      with an emphasis on rigorous evaluation and continuous
      learning.
    </p>
    <p>
      Based in Mumbai, India, I am currently open to
      internships, entry-level full-time opportunities
      and freelance collaborations across AI, machine
      learning, data science, financial analytics and
      related technology roles.
    </p>
    <a
      className="secondary about-resume"
      href={RESUME_URL}
      download="Mayank_Gupta_Resume.pdf"
    >
      Download résumé ↓
    </a>
  </div>
</section>
      <section id="education" className="education">
  <p className="eyebrow">Academic background</p>
  <h2>Education</h2>
  <div className="education-grid">
    <article className="education-card">
      <span className="education-status">Pursuing</span>
      <h3>M.Sc. in Data Science</h3>
      <p>
        NMIMS Nilkamal School of Mathematics,
        Applied Statistics &amp; Analytics
      </p>
    </article>
    <article className="education-card">
      <span className="education-status">Completed</span>
      <h3>B.Sc. in Data Science
        &amp; Data Analytics</h3>
      <p>VES College</p>
    </article>
  </div>
</section>
<section id="contact" className="contact"><p className="eyebrow">Contact</p><h2>Let's discuss opportunities</h2><p>Open to professional opportunities, research collaboration and freelance projects.</p><div className="actions">{profile.email&&<a className="primary" href={'mailto:'+profile.email}>Email me</a>}{profile.linkedin&&<a className="secondary" href={profile.linkedin}>LinkedIn ↗</a>}<a className="secondary" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></div></section>
    </main><footer className="shell">© {new Date().getFullYear()} Mayank Gupta</footer>
  </>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);

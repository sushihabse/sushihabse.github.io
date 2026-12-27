/** @jsxImportSource react */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { portfolioEn, type Project } from './content'
import { portfolioJa } from './content.ja'
import { portfolioUiEn, portfolioUiJa, type PortfolioUi } from './ui'
import { Icon, type IconName } from './Icons'
import { applyPortfolioMetadata } from './metadata'
import { useSectionNavigation } from './useSectionNavigation'
import './portfolio.css'

const filterKeys = ['All', 'Software', 'Research'] as const
/** Sections shown in the desktop header; the rest appear in the mobile menu only. */
const headerSections = new Set(['about', 'expertise', 'experience', 'projects', 'research', 'contact'])
const expertiseIcons: IconName[] = ['code', 'layers', 'spark', 'globe']
const tones = ['coral', 'indigo', 'teal', 'amber'] as const
const stack = ['PHP / Laravel', 'Java / Spring Boot', 'Go', 'React / Vue', 'Node.js', 'Electron.js', 'Python / AI', 'MySQL / PostgreSQL', 'WordPress', 'REST APIs']
/** Cards that show a soft spotlight following the pointer. */
const spotlight = '.pf-skill, .pf-project, .pf-education article, .pf-process'

function Tags({ items }: { items: string[] }) {
  return <div className="pf-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
}
function Heading({ number, copy, center = false }: { number: string; copy: string[]; center?: boolean }) {
  return <div className={`pf-section-heading${center ? ' pf-center' : ''}`}><p className="pf-eyebrow"><span>{number}</span>{copy[0]}</p><h2>{copy[1]}</h2></div>
}
function External({ href, children, className = '', label }: { href: string; children: ReactNode; className?: string; label?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>{children}<Icon name="arrow" /></a>
}
function SocialLinks({ ui, compact = false }: { ui: PortfolioUi; compact?: boolean }) {
  const profiles: { href: string; icon: IconName; label: string }[] = [
    { href: portfolioEn.github, icon: 'github', label: 'GitHub' },
    { href: portfolioEn.linkedin, icon: 'linkedin', label: 'LinkedIn' },
    { href: portfolioEn.founder, icon: 'facebook', label: ui.aboutFounder },
  ]
  return <div className={`pf-socials${compact ? ' pf-socials-compact' : ''}`} aria-label={ui.footerSocialLabel}>
    {profiles.map(p => <External key={p.icon} className="pf-social" href={p.href} label={`${p.label} (${ui.socialNewTab})`}><Icon name={p.icon} />{!compact && <span>{p.label}</span>}</External>)}
  </div>
}
function ProjectCard({ project, ui }: { project: Project; ui: PortfolioUi }) {
  const research = project.category === 'Research'
  return <article className={`pf-project pf-reveal${research ? ' pf-project-research' : ''}`}>
    <div className="pf-project-top">
      <span className={`pf-tile pf-tone-${research ? 'indigo' : 'coral'}`} aria-hidden="true"><Icon name={research ? 'spark' : 'code'} /></span>
      <span className="pf-project-category">{research ? ui.research : ui.software}</span>
      {research && <span className={`pf-status ${project.publication ? 'pf-status-published' : ''}`}>{project.publication ? ui.published : ui.unpublished}</span>}
    </div>
    <div className="pf-project-content">
      <h3>{project.name}</h3><p>{project.description}</p><Tags items={project.tech} />
      <details><summary>{ui.details}<Icon name="plus" /></summary><div className="pf-project-detail">{project.paperTitle && <p className="pf-original-title">{ui.originalTitle}: <span lang="en">{project.paperTitle}</span></p>}<p>{project.detail}</p></div></details>
      {(project.github || project.demo || project.publication) && <div className="pf-project-links">
        {project.publication && <External href={project.publication}>{ui.readPaper}</External>}
        {project.github && <External href={project.github}><Icon name="github" />GitHub</External>}
        {project.demo && <External href={project.demo}>{ui.liveDemo}</External>}
      </div>}
    </div>
  </article>
}

export default function PortfolioPage() {
  const { pathname, search, hash } = useLocation()
  // English at /, Japanese at /ja/ (the old ?lang=ja links still work).
  const language = /\/ja\/?$/.test(pathname) || new URLSearchParams(search).get('lang') === 'ja' ? 'ja' : 'en'
  const c = language === 'ja' ? portfolioJa : portfolioEn
  const ui = language === 'ja' ? portfolioUiJa : portfolioUiEn
  const [menu, setMenu] = useState(false)
  const [filter, setFilter] = useState<typeof filterKeys[number]>('All')
  const [active, setActive] = useState('top')
  const root = useRef<HTMLDivElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const onSectionClick = useSectionNavigation(header, () => setMenu(false))
  useEffect(() => { applyPortfolioMetadata(language) }, [language])

  function languageDestination(next: 'en' | 'ja') {
    const updated = new URLSearchParams(search)
    updated.delete('lang')
    return { pathname: next === 'ja' ? '/ja/' : '/', search: updated.toString(), hash }
  }
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!root.current || !('IntersectionObserver' in window) || media.matches) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('pf-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.06, rootMargin: '0px 0px -25px 0px' })
    const nodes = root.current.querySelectorAll('.pf-reveal:not(.pf-visible)')
    nodes.forEach(node => { node.classList.add('pf-await-reveal'); observer.observe(node) })
    const showAll = () => { if (media.matches) nodes.forEach(node => node.classList.add('pf-visible')) }
    media.addEventListener('change', showAll)
    return () => { observer.disconnect(); media.removeEventListener('change', showAll); nodes.forEach(node => node.classList.remove('pf-await-reveal')) }
  }, [filter])
  useEffect(() => {
    let frame = 0
    const update = () => {
      const ids = ['top', 'about', 'expertise', 'experience', 'projects', 'research', 'education', 'founder', 'contact']
      let current = 'top'
      for (const id of ids) if ((document.getElementById(`pf-${id}`)?.getBoundingClientRect().top ?? Infinity) <= 160) current = id
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = 'contact'
      setActive(current)
      frame = 0
    }
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true }); update()
    return () => { window.removeEventListener('scroll', onScroll); window.cancelAnimationFrame(frame) }
  }, [])
  useEffect(() => {
    if (!menu) return
    const closeOutside = (event: PointerEvent) => { if (event.target instanceof Node && !header.current?.contains(event.target)) setMenu(false) }
    const closeWide = () => { if (window.innerWidth > 1180) setMenu(false) }
    document.addEventListener('pointerdown', closeOutside); window.addEventListener('resize', closeWide)
    return () => { document.removeEventListener('pointerdown', closeOutside); window.removeEventListener('resize', closeWide) }
  }, [menu])
  const shown = c.projects.map((project, index) => ({ project, index }))
    .filter(({ project }) => filter === 'All' || project.category === filter)
    .sort((a, b) => Number(a.project.category === 'Research') - Number(b.project.category === 'Research'))
  const papers = c.projects.filter(p => p.category === 'Research')
  const published = papers.filter(p => p.publication).length
  const asset = (file: string) => `${import.meta.env.BASE_URL}portfolio/${file}`

  return <div className="pf" ref={root} lang={language} translate="no" onClick={onSectionClick} onPointerMove={event => {
    const card = event.target instanceof Element ? event.target.closest<HTMLElement>(spotlight) : null
    if (!card) return
    const box = card.getBoundingClientRect()
    card.style.setProperty('--pf-mx', `${event.clientX - box.left}px`); card.style.setProperty('--pf-my', `${event.clientY - box.top}px`)
  }} onKeyDown={event => {
    if (event.key === 'Escape' && menu) { setMenu(false); menuButton.current?.focus() }
  }}>
    <a className="pf-skip" href="#pf-main">{ui.skip}</a>
    <header ref={header} className="pf-header">
      <span className="pf-progress" aria-hidden="true" />
      <div className="pf-header-inner">
        <a href="#pf-top" className="pf-brand" aria-label={`${c.name} · ${ui.backTop}`} onClick={() => setMenu(false)}><span className="pf-brand-mark">US</span><span className="pf-brand-copy"><strong>Uddin Sahab</strong><small>{language === 'ja' ? 'ソフトウェアエンジニア' : 'Software Engineer'}</small></span></a>
        <nav aria-label={ui.navLabel} id="pf-nav" className={`pf-nav${menu ? ' pf-open' : ''}`}>
          {ui.nav.map(([id, label]) => <a key={id} className={[id === 'contact' ? 'pf-nav-contact' : '', headerSections.has(id) ? '' : 'pf-nav-extra'].filter(Boolean).join(' ') || undefined} href={`#pf-${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
        <div className="pf-header-tools">
          <div className="pf-language" role="group" aria-label={ui.languageLabel}>
            <Link lang="en" to={languageDestination('en')} replace preventScrollReset aria-current={language === 'en' ? 'true' : undefined}>EN</Link>
            <Link lang="ja" to={languageDestination('ja')} replace preventScrollReset aria-current={language === 'ja' ? 'true' : undefined}>日本語</Link>
          </div>
          <button ref={menuButton} className="pf-menu" aria-expanded={menu} aria-controls="pf-nav" onClick={() => setMenu(!menu)}>{menu ? ui.close : ui.menu}<span aria-hidden="true">{menu ? '−' : '+'}</span></button>
        </div>
      </div>
    </header>

    <main id="pf-main" tabIndex={-1}>
      <section className="pf-hero" id="pf-top" tabIndex={-1}>
        <div className="pf-aurora" aria-hidden="true"><i /><i /><i /></div>
        <div className="pf-wrap pf-hero-grid">
          <div className="pf-hero-copy">
            <p className="pf-availability"><i aria-hidden="true" />{c.hero.eyebrow}</p>
            <p className="pf-now"><span>{ui.nowLabel}</span>{ui.nowText}</p>
            <p className="pf-intro">{ui.intro}</p>
            <h1>{c.hero.heading} <em>{c.hero.accent}</em></h1>
            <p className="pf-role">{ui.role}</p>
            <p className="pf-lead">{c.hero.description}</p>
            <div className="pf-actions"><a className="pf-button pf-primary" href="#pf-projects">{ui.viewProjects}<Icon name="arrow" /></a><a className="pf-button pf-secondary" href="#pf-contact">{ui.contactMe}<Icon name="mail" /></a></div>
            <SocialLinks ui={ui} />
          </div>
          <div className="pf-hero-visual">
            <div className="pf-portrait">
              <img src={asset('profile-900.webp')} srcSet={`${asset('profile-560.webp')} 560w, ${asset('profile-900.webp')} 900w`} sizes="(max-width: 760px) 80vw, 440px" decoding="async" alt={ui.portraitAlt} width="1254" height="1254" fetchPriority="high" />
              <div className="pf-nameplate"><span><strong>{c.name}</strong><small lang="ja">{c.japaneseName}</small></span><span className="pf-location"><i aria-hidden="true" />{c.location}</span></div>
            </div>
            <div className="pf-floating-note"><span className="pf-tile pf-tone-coral" aria-hidden="true"><Icon name="spark" /></span><span><strong>{ui.portraitCardTitle}</strong><small>{ui.portraitCardText}</small></span></div>
          </div>
        </div>
        <div className="pf-wrap">
          <dl className="pf-metrics">
            {ui.highlights.map(([value, text]) => <div key={text}><dd>{value}</dd><dt>{text}</dt></div>)}
            <div><dd>{published}</dd><dt>{ui.papersLabel}</dt></div>
          </dl>
        </div>
      </section>

      <div className="pf-stack"><div className="pf-wrap"><p>{ui.stackLabel}</p><div className="pf-marquee"><div className="pf-marquee-track"><ul>{stack.map(item => <li key={item}>{item}</li>)}</ul><ul aria-hidden="true">{stack.map(item => <li key={item}>{item}</li>)}</ul></div></div></div></div>

      <section id="pf-about" tabIndex={-1} className="pf-wrap pf-section">
        <div className="pf-about pf-reveal">
          <Heading number="01" copy={ui.sections.about} />
          <div className="pf-about-body">
            <p className="pf-large-copy">{c.about.description}</p>
            <p>{c.about.secondary}</p>
            <div className="pf-about-meta">
              <div className="pf-country-line"><Icon name="globe" />{ui.countries.map(country => <span key={country}>{country}</span>)}</div>
              <a className="pf-founder-inline" href="#pf-founder"><Icon name="spark" />{ui.aboutFounder}<Icon name="arrow" /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="pf-expertise" tabIndex={-1} className="pf-section pf-band">
        <div className="pf-wrap">
          <Heading number="02" copy={ui.sections.expertise} />
          <div className="pf-skills">{c.skills.map((skill, i) => <article key={i} className={`pf-skill pf-reveal pf-tone-${tones[i]}`}><div className="pf-card-top"><span className="pf-tile" aria-hidden="true"><Icon name={expertiseIcons[i]} /></span><span className="pf-kicker">{skill.note}</span></div><h3>{skill.title}</h3><Tags items={skill.items} /></article>)}</div>
          <aside className="pf-additional-skills pf-reveal" aria-labelledby="pf-additional-skills-title">
            <span className="pf-tile pf-tone-teal" aria-hidden="true"><Icon name="globe" /></span>
            <div>
              <p className="pf-kicker">{ui.additionalSkills.label}</p>
              <h3 id="pf-additional-skills-title">{ui.additionalSkills.title}</h3>
              <p>{ui.additionalSkills.description}</p>
              <Tags items={ui.additionalSkills.items} />
            </div>
          </aside>
        </div>
      </section>

      <section id="pf-experience" tabIndex={-1} className="pf-section pf-experience">
        <div className="pf-wrap">
          <Heading number="03" copy={ui.sections.experience} />
          <ol className="pf-timeline">{c.experience.map((job, i) => <li key={i} className={`pf-reveal${job.current ? ' pf-current' : ''}`}>
            <details className="pf-job" open={i === 0 ? true : undefined}>
              <summary>
                <span className="pf-job-title"><span className="pf-job-company">{job.company}</span><span className="pf-job-role">{job.role}{job.current && <span className="pf-current-badge"><i aria-hidden="true" />{ui.currentBadge}</span>}</span></span>
                <span className="pf-job-date">{job.period}<small>{job.place}</small></span>
                <span className="pf-plus" aria-hidden="true"><Icon name="plus" /></span>
              </summary>
              <div className="pf-job-body"><p>{job.summary}</p><ul>{job.details.map(item => <li key={item}>{item}</li>)}</ul>{job.tech.length > 0 && <Tags items={job.tech} />}</div>
            </details>
          </li>)}</ol>
        </div>
      </section>

      <section id="pf-projects" tabIndex={-1} className="pf-section pf-band">
        <div className="pf-wrap">
          <Heading number="04" copy={ui.sections.projects} />
          <div className="pf-project-toolbar"><p className="pf-section-intro">{ui.projectsIntro}</p><div className="pf-filters" role="group" aria-label={ui.filterLabel}>{filterKeys.map((item, i) => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{ui.filters[i]}</button>)}</div></div>
          <p className="pf-results" role="status">{ui.results[filterKeys.indexOf(filter)]}</p>
          <div className="pf-project-grid">{shown.map(({ project, index }) => <ProjectCard key={index} project={project} ui={ui} />)}</div>
        </div>
      </section>

      <section id="pf-research" tabIndex={-1} className="pf-research pf-section">
        <div className="pf-wrap">
          <div className="pf-research-intro pf-reveal"><Heading number="05" copy={ui.sections.research} /><div><p>{c.research.description}</p><Tags items={ui.researchTopics} /></div></div>
          <div className="pf-research-list">{papers.map((p, i) => <article className="pf-reveal" key={i}>
            <span className="pf-research-number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div><p className={`pf-status ${p.publication ? 'pf-status-published' : ''}`}>{p.publication ? ui.published : ui.unpublished}</p><h3>{p.name}</h3>{p.paperTitle && <p className="pf-original-title" lang="en">{p.paperTitle}</p>}<p className="pf-research-tech">{p.tech.join(' · ')}</p></div>
            {p.publication ? <External className="pf-paper-link" href={p.publication}>{ui.readPaper}</External> : <span className="pf-unpublished">{ui.unpublished}</span>}
          </article>)}</div>
          <details className="pf-data-interest"><summary>{ui.marketHeading}<Icon name="plus" /></summary><p>{ui.marketText}</p></details>
        </div>
      </section>

      <section className="pf-section pf-band" id="pf-education" tabIndex={-1}>
        <div className="pf-wrap">
          <Heading number="06" copy={ui.sections.education} />
          <div className="pf-education">{c.education.map((e, i) => <article className="pf-reveal" key={i}><p className="pf-kicker">{e.period}</p><h3>{e.degree}</h3><h4>{e.school}</h4><p>{e.note}</p></article>)}</div>
          <article className="pf-training pf-reveal"><span className="pf-training-hours" aria-hidden="true">460<small>h</small></span><div><p className="pf-kicker">{ui.trainingLabel}</p><h3>{ui.trainingTitle}</h3><p>{ui.trainingMeta}</p><p>{ui.trainingText}</p></div></article>
        </div>
      </section>

      <section className="pf-wrap pf-section pf-working">
        <article className="pf-ai pf-reveal"><span className="pf-tile pf-tone-coral" aria-hidden="true"><Icon name="spark" /></span><p className="pf-eyebrow"><span>07</span>{ui.sections.working[0]}</p><h2>{c.ai.heading}</h2><p>{c.ai.description}</p><Tags items={['ChatGPT', 'Claude', 'Gemini', 'Grok']} /></article>
        <div className="pf-process-list"><p className="pf-kicker">{ui.sections.working[1]}</p>{c.process.map(([n, title, description]) => <article className="pf-process pf-reveal" key={n}><span>{n}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
      </section>

      <section className="pf-section pf-band pf-japan-band">
        <div className="pf-wrap pf-japan pf-reveal">
          <Heading number="08" copy={ui.sections.japan} />
          <div><p>{ui.japanText}</p><div className="pf-languages">{c.languages.map(([name, level]) => <div key={name}><strong>{name}</strong><span>{level}</span></div>)}</div><p className="pf-residence">{ui.residence}</p></div>
        </div>
      </section>

      <section id="pf-founder" tabIndex={-1} className="pf-founder pf-section">
        <div className="pf-wrap pf-founder-grid">
          <div className="pf-founder-art pf-reveal"><span className="pf-founder-mark" lang="ja" aria-hidden="true">友</span><span className="pf-kicker">{ui.founderRole}</span><h3>{ui.founderName}</h3><p>{ui.founderTag}</p><External className="pf-founder-facebook" href={c.founder} label={`${ui.founderName} · Facebook (${ui.socialNewTab})`}><Icon name="facebook" />Facebook</External></div>
          <div className="pf-reveal"><Heading number="09" copy={ui.sections.founder} /><p className="pf-large-copy">{ui.founderText}</p><p>{ui.founderMore}</p><Tags items={ui.founderPillars} /><External className="pf-button pf-secondary" href={c.founder}>{ui.founderLink}</External></div>
        </div>
      </section>

      <section id="pf-contact" tabIndex={-1} className="pf-contact">
        <div className="pf-aurora" aria-hidden="true"><i /><i /><i /></div>
        <div className="pf-wrap pf-contact-grid">
          <div className="pf-reveal"><p className="pf-availability"><i aria-hidden="true" />{ui.contactEyebrow}</p><h2>{c.contact.heading}</h2><p>{c.contact.description}</p><p className="pf-contact-note">{c.contact.pending}</p></div>
          <div className="pf-contact-links pf-reveal">
            <External className="pf-contact-primary" href={c.linkedin}><Icon name="linkedin" /><span><small>LinkedIn</small>{ui.contactLinkedin}</span></External>
            <External href={c.github}><Icon name="github" /><span><small>GitHub</small>{ui.contactGithub}</span></External>
            <External href={c.founder}><Icon name="facebook" /><span><small>{ui.founderRole}</small>{ui.founderName}</span></External>
            {c.email && <a href={`mailto:${c.email}`}><Icon name="mail" />{ui.email}</a>}
            {c.resume && <a href={c.resume} download><Icon name="download" />{ui.resume}</a>}
          </div>
        </div>
      </section>
    </main>

    <footer className="pf-footer"><div className="pf-wrap pf-footer-inner"><div><a className="pf-brand" href="#pf-top" aria-label={`${c.name} · ${ui.backTop}`}><span className="pf-brand-mark">US</span></a><p>© {new Date().getFullYear()} {c.name}<br />{ui.footerRole}</p></div><SocialLinks ui={ui} compact /><a className="pf-back-top" href="#pf-top">{ui.backTop}<span aria-hidden="true">↑</span></a></div></footer>
  </div>
}

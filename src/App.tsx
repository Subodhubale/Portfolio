import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Award, Check, Cloud, Copy, Cpu, Download, HardDrive, Mail, MapPin, Menu, Network, Phone, Server, ShieldCheck, Terminal, Workflow, X } from 'lucide-react'
import { credentials, education, experiences, profile, projects, skillGroups, strengths } from './data'

const navigation = [
  ['About', 'about'], ['Experience', 'experience'], ['Education', 'education'],
  ['Skills', 'skills'], ['Projects', 'projects'], ['Certifications', 'certifications'], ['Contact', 'contact'],
]
const filters = ['All', 'Infrastructure', 'Linux & Security', 'Cloud', 'DevOps', 'Web Development', 'Data & Analytics']

function ParticleLoader({ onFinish }: { onFinish: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()
  const [skip, setSkip] = useState(false)
  useEffect(() => {
    if (reduce) { const timer = window.setTimeout(onFinish, 80); return () => window.clearTimeout(timer) }
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) { const timer = window.setTimeout(onFinish, 120); return () => window.clearTimeout(timer) }
    let raf = 0, start = 0, width = 0, height = 0, hiddenAt = 0
    const colors = ['#E53935', '#686868', '#B5B5B5']
    const count = Math.min(145, Math.max(72, Math.round(window.innerWidth / 8)))
    const particles = Array.from({ length: count }, (_, i) => ({ angle: i * 2.399, orbit: 38 + (i % 6) * 17 + Math.random() * 12, speed: (i % 2 ? 1 : -1) * (.00012 + Math.random() * .00012), size: .7 + Math.random() * 1.5, color: colors[i % colors.length] }))
    const resize = () => { const dpr = Math.min(window.devicePixelRatio || 1, 1.5); width = innerWidth; height = innerHeight; canvas.width = width * dpr; canvas.height = height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    const visibility = () => { if (document.hidden) hiddenAt = performance.now(); else if (hiddenAt) { start += performance.now() - hiddenAt; hiddenAt = 0 } }
    const frame = (time: number) => {
      if (document.hidden) { raf = requestAnimationFrame(frame); return }
      if (!start) start = time
      const elapsed = time - start, cx = width / 2, cy = height / 2, scale = Math.min(width, height) / 720
      ctx.clearRect(0, 0, width, height)
      const disperse = Math.max(0, Math.min(1, (elapsed - 2450) / 760)), eased = 1 - (1 - disperse) ** 3
      const points = particles.map((p) => { const a = p.angle + elapsed * p.speed; const r = p.orbit * scale * Math.min(elapsed / 750, 1); return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, color: p.color, size: p.size, angle: a } })
      ctx.lineWidth = .55
      for (let i = 0; i < points.length; i += 1) { const a = points[i], b = points[(i + 11) % points.length]; if (i % 5 === 0) { ctx.globalAlpha = .11 * (1 - eased); ctx.strokeStyle = '#B9B9B9'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke() } }
      points.forEach((p, i) => { const spread = eased * Math.hypot(width, height) * .72; const x = p.x + Math.cos(p.angle) * spread; const y = p.y + Math.sin(p.angle) * spread; ctx.globalAlpha = Math.max(0, .35 + .4 * Math.sin(elapsed * .001 + i) - eased); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(x, y, p.size, 0, Math.PI * 2); ctx.fill() })
      ctx.globalAlpha = 1
      if (elapsed < 3250) raf = requestAnimationFrame(frame); else onFinish()
    }
    resize(); window.addEventListener('resize', resize); document.addEventListener('visibilitychange', visibility); raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', visibility) }
  }, [onFinish, reduce])
  return <motion.div className="loader" animate={skip ? { opacity: 0 } : { opacity: 1 }} transition={{ duration: .38 }} onAnimationComplete={() => skip && onFinish()} aria-label="Loading portfolio">
    <div className="loader-grid"/><canvas ref={canvasRef} className="loader-canvas"/><div className="loader-center"><span className="loader-mark">SU<span>.</span></span><span className="loader-caption">INFRASTRUCTURE / INITIALIZING</span><div className="loader-progress"><i/></div></div>
    <button className="loader-skip" onClick={() => setSkip(true)}>Skip intro <ArrowRight size={14}/></button>
  </motion.div>
}

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .13 }} transition={{ duration: .58, delay, ease: [.2, .7, .2, 1] }}>{children}</motion.div>
}

function Header() {
  const [open, setOpen] = useState(false), [active, setActive] = useState('home'), [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 28); const section = [...document.querySelectorAll<HTMLElement>('main section[id]')].reverse().find((item) => item.getBoundingClientRect().top <= 160); setActive(section?.id ?? 'home') }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <header className={`topbar ${scrolled ? 'is-scrolled' : ''}`}><a href="#home" className="brand" onClick={() => setOpen(false)}><span className="brand-name">SUBODH UBALE<span>.</span></span><span className="brand-role">SYSTEM ENGINEER</span></a>
    <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">{navigation.map(([label, id]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-resume" href={profile.resume} download="Subodh-Ubale-Resume.pdf"><Download size={14}/> Resume</a></nav>
  </header>
}

function SectionHeading({ index, eyebrow, title, second, description }: { index: string; eyebrow: string; title: string; second?: string; description?: string }) {
  return <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-mark"/>{eyebrow}</p><h2>{title}{second && <><br/><em>{second}</em></>}</h2></div>{description && <p className="section-description">{description}</p>}<span className="section-index">{index}</span></div>
}

function ProjectVisual({ kind }: { kind: string }) {
  const Icon = kind === 'terminal' ? Terminal : kind === 'cloud' ? Cloud : kind === 'infrastructure' ? Network : kind === 'container' ? Workflow : kind === 'dashboard' || kind === 'analytics' || kind === 'aqi' ? Cpu : HardDrive
  return <div className={`project-visual visual-${kind}`} aria-hidden="true"><div className="visual-grid"/><div className="visual-rings"><i/><i/><i/></div><div className="visual-connectors"><i/><i/><i/><i/></div><span className="visual-node node-a"/><span className="visual-node node-b"/><span className="visual-node node-c"/><div className="visual-icon"><Icon size={25} strokeWidth={1.45}/></div><span className="visual-caption">{kind === 'terminal' ? 'root@linux:~$ audit --system' : kind === 'cloud' ? 'AMAZON LEX  →  AWS LAMBDA' : kind === 'infrastructure' ? 'DC  /  DR  /  MONITORING' : kind.toUpperCase()}</span></div>
}

function App() {
  const [loaded, setLoaded] = useState(false), [filter, setFilter] = useState('All'), [copied, setCopied] = useState(false), [selectedSkill, setSelectedSkill] = useState('Operating systems')
  const email = profile.email.trim()
  const filtered = filter === 'All' ? projects : projects.filter((project) => project.category === filter)
  const copyEmail = async () => { try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 2000) } catch { window.location.href = `mailto:${email}` } }
  return <>
    <AnimatePresence>{!loaded && <ParticleLoader key="loader" onFinish={() => setLoaded(true)}/>}</AnimatePresence>
    <motion.div className="site-shell" initial={{ opacity: 0 }} animate={{ opacity: loaded ? 1 : 0 }} transition={{ duration: .7 }}>
      <div className="reading-progress"/><Header/>
      <main>
        <section className="hero" id="home"><div className="hero-photo-wrap"><img src="/assets/subodh-hero-red-white.png" alt="Subodh Ubale in a bright infrastructure setting with red accents" className="hero-photo" fetchPriority="high"/></div><div className="hero-grid"/><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="container hero-content"><div className="hero-copy"><p className="eyebrow"><span className="status-dot"/> SYSTEM ENGINEER / INFRASTRUCTURE OPERATIONS</p><p className="hero-intro">HELLO, I'M</p><h1>SUBODH<br/><span>UBALE</span><b>.</b></h1><div className="hero-roles"><span>SYSTEM ENGINEER</span><i/><span>LINUX ADMINISTRATOR</span><i/><span>CLOUD &amp; DEVOPS</span></div><img src="/assets/subodh-hero-red-white.png" alt="" className="hero-inline-photo"/><p className="hero-deck">Engineering infrastructure.<br/>Building systems that stay reliable.</p><p className="hero-description">RHCSA-certified System Engineer focused on Linux administration, data center operations, network infrastructure, automation and cloud technologies.</p>
            <div className="hero-tags"><span><ShieldCheck size={13}/> RHCSA CERTIFIED</span><span>LINUX ADMINISTRATION</span><span>DATA CENTER OPERATIONS</span><span>CLOUD &amp; DEVOPS</span><span>INFRASTRUCTURE AUTOMATION</span></div>
            <div className="hero-actions"><a className="button button-primary" href={profile.resume} download="Subodh-Ubale-Resume.pdf"><Download size={16}/> Download resume</a><a className="button button-outline" href="#projects">Explore projects <ArrowDownRight size={16}/></a><a className="hero-contact" href="#contact">Contact me <ArrowUpRight size={15}/></a></div>
            <div className="hero-meta"><span><span className="status-dot"/> OPEN TO INFRASTRUCTURE OPPORTUNITIES</span><span>MAHARASHTRA, INDIA</span></div>
          </div><a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a><span className="hero-figure">FIG. 01 — SYSTEMS IN MOTION</span></div>
        </section>

        <section className="about section-alt" id="about"><div className="container"><div className="section-topline"><span>01 / PROFILE</span><span>FOUNDATION &amp; APPROACH</span></div><div className="about-layout"><Reveal><p className="eyebrow"><span className="eyebrow-mark"/> THE ENGINEER BEHIND THE SYSTEMS</p><h2>Beyond systems.<br/><em>Focused on reliability.</em></h2></Reveal><Reveal delay={.1}><div className="about-copy"><p className="lead">I am a Computer Science and Engineering graduate with a strong foundation in Linux system administration, infrastructure operations, networking and cloud technologies.</p><p>My work involves managing Linux-based servers, monitoring infrastructure health, troubleshooting connectivity, configuring network services, automating administrative tasks and supporting reliable data center operations.</p><p>I enjoy solving technical problems, exploring infrastructure architecture and continuously improving the systems and processes that organizations depend on.</p><div className="about-callout"><span className="callout-mark">01</span><span>Focused on building secure, dependable infrastructure and deepening my practice in cloud and DevOps.</span></div><a href="#experience" className="text-link">Explore experience <ArrowRight size={15}/></a></div></Reveal></div>
          <div className="profile-strip">{[['FOCUS','Linux & infrastructure'],['CERTIFICATION','RHCSA'],['EDUCATION','B.Tech · 2025'],['LOCATION',profile.location]].map(([label, value], i) => <div className="profile-item" key={label}><span>0{i + 1} / {label}</span><strong>{value}</strong></div>)}</div><div className="about-graphic" aria-hidden="true"><span>01</span><i/><i/><i/></div></div></section>

        <section className="experience section-base" id="experience"><div className="container"><div className="section-topline"><span>02 / FIELD NOTES</span><span>PROFESSIONAL EXPERIENCE</span></div><SectionHeading index="02" eyebrow="WORK, LEARN, IMPROVE" title="Experience" second="in the field." description="Hands-on experience across data center infrastructure, Linux administration, open-source advocacy and secure cloud environments."/>
          <div className="timeline">{experiences.map((item, i) => <Reveal key={item.role} delay={i * .055}><article className={`timeline-item ${item.current ? 'is-current' : ''}`}><div className="timeline-marker"><span>0{i + 1}</span><i/></div><div className="timeline-main"><div className="timeline-heading"><div><h3>{item.role}</h3><p className="role-org">{item.org}</p></div>{item.current && <span className="now-tag"><i/> CURRENT</span>}</div><div className="timeline-meta"><span>{item.date}</span><span>{item.location}</span></div><details className="timeline-details"><summary>View responsibilities</summary><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></details></div><ArrowUpRight className="timeline-arrow" size={17}/></article></Reveal>)}</div>
        </div></section>

        <section className="education section-alt" id="education"><div className="container"><div className="section-topline"><span>03 / EDUCATION</span><span>ACADEMIC FOUNDATION</span></div><div className="education-card"><div className="education-icon"><Award size={24}/></div><div className="education-details"><p className="eyebrow"><span className="eyebrow-mark"/> COMPUTER SCIENCE</p><h2>{education.degree}</h2><p>{education.institution} <span>·</span> {education.location}</p></div><div className="education-stats"><div><span>GRADUATED</span><strong>{education.graduation}</strong></div><div><span>CGPA</span><strong>{education.cgpa}</strong></div></div><span className="education-watermark">B.TECH</span></div></div></section>

        <section className="skills section-base" id="skills"><div className="container"><div className="section-topline"><span>04 / TECHNICAL TOOLKIT</span><span>SKILLS &amp; SYSTEMS</span></div><SectionHeading index="04" eyebrow="TOOLS I WORK WITH" title="A practical" second="systems toolkit." description="A growing set of tools for stable Linux environments, infrastructure operations and useful automation."/><div className="skills-layout"><div className="skill-tabs" role="tablist" aria-label="Skill categories">{skillGroups.map((group, i) => <button key={group.short} role="tab" aria-selected={selectedSkill === group.short} className={selectedSkill === group.short ? 'selected' : ''} onClick={() => setSelectedSkill(group.short)}><span>0{i + 1}</span>{group.name}<ArrowUpRight size={15}/></button>)}</div><div className="skill-display" role="tabpanel"><div className="skill-display-meta"><span>SKILL SET / {selectedSkill.toUpperCase()}</span><span>{skillGroups.find((group) => group.short === selectedSkill)?.skills.length.toString().padStart(2, '0')} AREAS</span></div><div className="skill-chips">{skillGroups.find((group) => group.short === selectedSkill)?.skills.map((skill, i) => <motion.span key={skill} className="skill-chip" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .025 }}><i/>{skill}</motion.span>)}</div><p className="skill-note"><span/> Terraform is currently a learning focus.</p></div></div></div></section>

        <section className="projects section-alt" id="projects"><div className="container"><div className="section-topline"><span>05 / SELECTED WORK</span><span>PROJECT ARCHIVE · {projects.length.toString().padStart(2, '0')}</span></div><SectionHeading index="05" eyebrow="BUILT TO EXPLORE" title="Ideas into" second="working systems." description="Infrastructure, Linux, cloud, containers and data projects. The current operations work leads the collection."/>
          <div className="filter-row" role="group" aria-label="Filter projects">{filters.map((value) => <button key={value} onClick={() => setFilter(value)} className={filter === value ? 'chosen' : ''}>{value}<span>{value === 'All' ? projects.length : projects.filter((project) => project.category === value).length}</span></button>)}</div>
          <motion.div layout className="project-grid"><AnimatePresence mode="popLayout">{filtered.map((project, i) => <motion.article layout key={project.title} className={`project-card ${project.featured ? 'featured' : ''}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: .3, delay: i * .02 }}><ProjectVisual kind={project.visual}/><div className="project-copy"><div className="project-meta"><span>{project.type}</span><span>{String(i + 1).padStart(2, '0')}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map((technology) => <span key={technology}>{technology}</span>)}</div><div className="project-bottom"><span>{project.category}{project.featured ? ' · FEATURED' : ''}</span><span className="project-arrow" aria-hidden="true"><ArrowUpRight size={16}/></span></div></div></motion.article>)}</AnimatePresence></motion.div>
        </div></section>

        <section className="certifications section-base" id="certifications"><div className="container"><div className="section-topline"><span>06 / CREDENTIALS</span><span>LEARNING &amp; ACHIEVEMENTS</span></div><SectionHeading index="06" eyebrow="INVESTMENT IN THE CRAFT" title="Knowledge with" second="strong foundations." description="Formal Linux and container training alongside continued learning in cloud architecture and operations."/><div className="credential-grid">{credentials.map((credential, i) => <article className={`credential-card ${i === 0 ? 'credential-featured' : ''}`} key={credential.title}><div className="credential-top"><span className="credential-number">0{i + 1}</span><span className="credential-type">{credential.type}</span></div><div className="credential-icon">{i === 0 ? <ShieldCheck size={22}/> : <Award size={20}/>}</div><h3>{credential.title}</h3><p>{credential.issuer}</p><div className="credential-status"><span/> {credential.status}</div></article>)}</div></div></section>

        <section className="strengths section-alt"><div className="container"><div className="section-topline"><span>07 / HOW I WORK</span><span>PROFESSIONAL STRENGTHS</span></div><div className="strength-layout"><Reveal><p className="eyebrow"><span className="eyebrow-mark"/> STEADY UNDER PRESSURE</p><h2>Good systems<br/>start with <em>good practice.</em></h2><p className="strength-intro">The work behind dependable infrastructure is careful investigation, clear communication and a habit of documenting what changed.</p></Reveal><div className="strength-list">{strengths.map((strength, i) => <Reveal key={strength} delay={i * .025}><div className="strength-item"><span>0{i + 1}</span><span>{strength}</span><ArrowUpRight size={15}/></div></Reveal>)}</div></div></div></section>

        <section className="objective"><div className="objective-art" aria-hidden="true"><div className="objective-ring ring-a"/><div className="objective-ring ring-b"/><div className="objective-wire"><i/><i/><i/><i/></div></div><div className="container objective-content"><div className="section-topline"><span>08 / LOOKING AHEAD</span><span>CAREER OBJECTIVE</span></div><Reveal><p className="eyebrow"><span className="eyebrow-mark"/> THE DIRECTION IS CLEAR</p><blockquote>Grow as a System Engineer and DevOps professional, specializing in <em>Linux infrastructure, cloud technologies, automation, containerization</em> and enterprise data center operations.</blockquote><div className="objective-signature"><span>SUBODH UBALE</span><span>BUILDING TOWARD WHAT'S NEXT <ArrowUpRight size={14}/></span></div></Reveal></div></section>

        <section className="contact section-alt" id="contact"><div className="container"><div className="section-topline"><span>09 / OPEN CHANNEL</span><span>CONTACT</span></div><div className="contact-layout"><Reveal><p className="eyebrow"><span className="eyebrow-mark"/> GOOD CONVERSATIONS START HERE</p><h2>Let's engineer<br/><em>something reliable.</em></h2><p className="contact-lead">Have an infrastructure challenge, technical opportunity or interesting project in mind? Let's connect.</p><div className="contact-links"><a className="contact-row" href={`mailto:${email}`}><span className="contact-icon"><Mail size={16}/></span><span><small>EMAIL</small><strong>{email}</strong></span><ArrowUpRight size={16}/></a><a className="contact-row" href={`tel:${profile.phone.replace(/\s/g, '')}`}><span className="contact-icon"><Phone size={16}/></span><span><small>PHONE</small><strong>{profile.phone}</strong></span><ArrowUpRight size={16}/></a><div className="contact-row contact-location"><span className="contact-icon"><MapPin size={16}/></span><span><small>LOCATION</small><strong>{profile.location}</strong></span></div></div><div className="contact-actions"><button className="copy-button" onClick={copyEmail}>{copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? 'Email copied' : 'Copy email address'}</button><a className="button button-primary" href={profile.resume} download="Subodh-Ubale-Resume.pdf"><Download size={15}/> Download resume</a></div></Reveal>
          <Reveal delay={.1}><div className="contact-note"><span className="note-label">SYSTEM STATUS / 01</span><span className="note-mark"><Server size={24}/></span><h3>Open to the next<br/>infrastructure challenge.</h3><p>System engineering · Linux administration · Cloud &amp; DevOps</p><span className="note-status"><i/> AVAILABLE FOR OPPORTUNITIES</span><div className="note-lines"/></div></Reveal></div></div></section>
      </main>
      <footer className="footer"><div className="container"><div className="footer-main"><a href="#home" className="footer-brand"><strong>SUBODH UBALE<span>.</span></strong><small>SYSTEM ENGINEER / LINUX ADMINISTRATOR</small></a><div className="footer-nav"><span>EXPLORE</span>{navigation.slice(0, 6).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div><div className="footer-contact"><span>CONTACT</span><a href={`mailto:${email}`}><Mail size={14}/> {email}</a><a href={`tel:${profile.phone.replace(/\s/g, '')}`}><Phone size={14}/> {profile.phone}</a></div><a className="footer-resume" href={profile.resume} download="Subodh-Ubale-Resume.pdf"><Download size={14}/> DOWNLOAD RESUME</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SUBODH UBALE</span><span>MADE WITH CARE FOR RELIABLE SYSTEMS</span><a href="#home">BACK TO TOP ↑</a></div></div></footer>
    </motion.div>
  </>
}

export default App

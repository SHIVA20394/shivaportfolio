import { useEffect, useRef, useState, type FormEvent, type MouseEvent as ReactMouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Palette,
  Send,
  Sparkles,
  Terminal,
  X,
  Zap,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

type Project = {
  number: string
  title: string
  category: 'Web platform' | 'AI & automation' | 'Business software'
  description: string
  technologies: string[]
  visual: string
  status: string
  liveUrl: string
  githubUrl: string
  detail: string
}

const profileLinks = {
  email: '',
  github: '',
  linkedin: '',
}

const navigation = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Services', 'services'],
  ['Contact', 'contact'],
] as const

const projects: Project[] = [
  {
    number: '01',
    title: 'Instant Photo Gallery Website',
    category: 'Web platform',
    description:
      'An event photography experience that gets beautiful wedding and celebration galleries into guests’ hands, instantly.',
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Backend & database'],
    visual: 'gallery',
    status: 'Concept preview',
    liveUrl: '',
    githubUrl: '',
    detail:
      'A modern event photography platform for organizing event albums and sharing private online galleries with customers. Built around a simple guest experience and a fast path from camera to shareable collection.',
  },
  {
    number: '02',
    title: 'Lensorax',
    category: 'Web platform',
    description:
      'A considered marketplace concept connecting people with photographers ready to capture their next big moment.',
    technologies: ['React.js', 'Marketplace', 'Booking flows', 'UI/UX'],
    visual: 'lensorax',
    status: 'In progress',
    liveUrl: '',
    githubUrl: '',
    detail:
      'A photographer marketplace where creatives can showcase profiles and availability while customers discover, compare, and book the right photographer.',
  },
  {
    number: '03',
    title: 'Omni Bot Labs',
    category: 'AI & automation',
    description:
      'An AI and technology studio exploring useful chatbots, intelligent workflows, and practical automation.',
    technologies: ['AI', 'Chatbots', 'Automation', 'API integration'],
    visual: 'omni',
    status: 'Concept preview',
    liveUrl: '',
    githubUrl: '',
    detail:
      'A home for AI experiments and technology solutions: intelligent chatbots, automation ideas, and projects that make emerging technology feel approachable.',
  },
  {
    number: '04',
    title: 'AI Coding Agent',
    category: 'AI & automation',
    description:
      'A prompt-led coding assistant concept for turning developer intent into a useful first pass at a web app.',
    technologies: ['Generative AI', 'LLMs', 'API integration', 'React'],
    visual: 'agent',
    status: 'Prototype concept',
    liveUrl: '',
    githubUrl: '',
    detail:
      'An AI-powered assistant concept that accepts a natural-language prompt, connects to AI models through APIs, generates code, and supports developers as they build web applications.',
  },
  {
    number: '05',
    title: 'Sri Sai Swimming Pool Management System',
    category: 'Business software',
    description:
      'A pool operations dashboard concept that brings customer records, payment tracking, and income insights together.',
    technologies: ['Web application', 'Admin dashboard', 'Analytics', 'Database'],
    visual: 'swim',
    status: 'Concept preview',
    liveUrl: '',
    githubUrl: '',
    detail:
      'A management application designed for customer registration, hourly payment tracking, monthly subscriptions, admin operations, income analytics, and customer management.',
  },
  {
    number: '06',
    title: 'SRK Constructions',
    category: 'Web platform',
    description:
      'A confident digital presence for a civil construction and earthworks business, built to turn capability into clarity.',
    technologies: ['Web design', 'Responsive UI', 'Business website', 'Contact'],
    visual: 'construction',
    status: 'Concept preview',
    liveUrl: '',
    githubUrl: '',
    detail:
      'A professional company website concept presenting business information, construction and earthworks services, equipment, and contact details.',
  },
  {
    number: '07',
    title: 'Ganapathi Lodge Booking System',
    category: 'Business software',
    description:
      'A simple, organized lodge booking experience for room details, guest arrivals, and reservation management.',
    technologies: ['Web application', 'Booking flow', 'Admin tools', 'Database'],
    visual: 'lodge',
    status: 'Concept preview',
    liveUrl: '',
    githubUrl: '',
    detail:
      'A lodge booking and management application concept with customer booking forms, room details, check-in and check-out information, and booking management.',
  },
]

const skillGroups = [
  {
    title: 'Frontend',
    icon: Code2,
    description: 'Crafting expressive, responsive interfaces.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  },
  {
    title: 'Programming',
    icon: Terminal,
    description: 'Building a strong foundation in code.',
    skills: ['Python', 'C', 'JavaScript'],
  },
  {
    title: 'AI & emerging tech',
    icon: Cpu,
    description: 'Exploring what intelligent software can do.',
    skills: ['Artificial Intelligence', 'Machine Learning', 'Generative AI', 'LLMs', 'RAG', 'AI Agents', 'API Integration', 'Automation'],
  },
  {
    title: 'Tools & workflow',
    icon: Zap,
    description: 'Turning ideas into shippable work.',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Vercel'],
  },
]

const services = [
  { icon: Code2, title: 'Website development', text: 'Fast, responsive websites with a clear point of view and polished details.' },
  { icon: BriefcaseBusiness, title: 'Full stack applications', text: 'Thoughtful product experiences connected to reliable data and workflows.' },
  { icon: Cpu, title: 'AI-powered experiences', text: 'Useful AI features that make digital products feel more capable.' },
  { icon: MessageCircle, title: 'AI chatbot development', text: 'Conversational interfaces for better support, discovery, and productivity.' },
  { icon: Zap, title: 'Business automation', text: 'Less repetitive work. More time for the things that move a business forward.' },
  { icon: Palette, title: 'UI / UX design', text: 'Intuitive interfaces shaped around real people and real needs.' },
  { icon: Sparkles, title: 'Custom software', text: 'Purpose-built tools for ideas that do not fit inside a template.' },
]

const journey = [
  { year: '2023', title: 'A foundation in engineering', text: 'Started a B.Tech in Electronics and Communication Engineering at Kasireddy NarayanReddy College of Engineering and Research.' },
  { year: '2024', title: 'Curiosity became code', text: 'Started exploring web development and building small ideas into interactive digital experiences.' },
  { year: '2025', title: 'Building for people', text: 'Expanded into product thinking, business tools, marketplaces, and practical software projects.' },
  { year: 'NOW', title: 'Engineering what’s next', text: 'Going deeper into AI, intelligent agents, and the craft of building technology with purpose.' },
]

const experiencePlaceholders = [
  { label: 'Certifications', value: 'Add certifications' },
  { label: 'Achievements', value: 'Add achievements' },
]

function App() {
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [filter, setFilter] = useState('All projects')
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [toast, setToast] = useState('')
  const [sent, setSent] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 720)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const sections = navigation
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.1, 0.3, 0.55] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${maxScroll > 0 ? window.scrollY / maxScroll : 0})`
      }
      setScrolled(window.scrollY > 24)
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  useEffect(() => {
    const moveCursor = (event: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${event.clientX - 10}px, ${event.clientY - 10}px, 0)`
      }
    }
    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [])

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-line').forEach((element) => {
        gsap.fromTo(
          element,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          },
        )
      })
    })
    return () => context.revert()
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3000)
    return () => window.clearTimeout(timer)
  }, [toast])

  const visibleProjects = filter === 'All projects'
    ? projects
    : projects.filter((project) => project.category === filter)

  useEffect(() => {
    setActiveProjectIndex(0)
  }, [filter])

  useEffect(() => {
    const section = document.getElementById('projects')
    if (!section) return

    const media = gsap.matchMedia()
    media.add('(min-width: 761px) and (min-height: 700px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${visibleProjects.length * window.innerHeight}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const nextIndex = Math.min(
            visibleProjects.length - 1,
            Math.floor(self.progress * visibleProjects.length),
          )
          setActiveProjectIndex((current) => current === nextIndex ? current : nextIndex)
        },
      })
      return () => trigger.kill()
    })

    return () => media.revert()
  }, [filter, visibleProjects.length])

  useEffect(() => {
    if (window.matchMedia('(min-width: 761px) and (min-height: 700px)').matches) return

    const cards = Array.from(document.querySelectorAll<HTMLElement>('#projects .project-card'))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) {
          const index = cards.indexOf(visible.target as HTMLElement)
          if (index >= 0) setActiveProjectIndex(index)
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.3, 0.6] },
    )
    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [filter, visibleProjects.length])

  const showLinkNotice = (kind: 'Live demo' | 'GitHub', project: Project) => {
    const url = kind === 'Live demo' ? project.liveUrl : project.githubUrl
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
      return
    }
    setToast(`${kind} link coming soon — add the real URL in the project settings.`)
  }

  const openProfileLink = (kind: 'GitHub' | 'LinkedIn' | 'email') => {
    const key = kind === 'GitHub' ? 'github' : kind === 'LinkedIn' ? 'linkedin' : 'email'
    const url = profileLinks[key]
    if (url) {
      if (kind === 'email') {
        window.location.href = `mailto:${url}`
      } else {
        window.open(url, '_blank', 'noopener,noreferrer')
      }
      return
    }
    if (kind === 'email') {
      scrollTo('contact')
      setToast('Add your email address in profileLinks to enable direct email.')
      return
    }
    setToast(`Add your ${kind} profile URL in profileLinks to enable this link.`)
  }

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const subject = String(data.get('subject') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const recipient = profileLinks.email
    if (!recipient) {
      setToast(`Thanks, ${name || 'there'} — add your email address in profileLinks to enable direct sending.`)
      return
    }
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`
    window.location.href = mailto
    setSent(true)
  }

  return (
    <>
      <div className="scroll-progress" aria-hidden="true"><div ref={progressRef} /></div>
      <div className="custom-cursor" ref={cursorRef} aria-hidden="true" />

      <AnimatePresence>
        {loading && (
          <motion.div
            className="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            aria-label="Loading portfolio"
          >
            <div className="loader-mark">M<span>S</span><i /></div>
            <div className="loader-track"><motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.68, ease: 'easeInOut' }} /></div>
            <span className="loader-caption">A little world, loading</span>
          </motion.div>
        )}
      </AnimatePresence>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); scrollTo('home') }} aria-label="Manne Shiva, home">
          <span className="brand-mark">M<span>S</span></span>
          <span className="brand-name">MANNE SHIVA<span>®</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} onClick={(event) => { event.preventDefault(); scrollTo(id) }}>
              {label}
            </a>
          ))}
        </nav>
        <button className="header-cta" onClick={() => scrollTo('contact')}>Let’s talk <ArrowUpRight size={14} /></button>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} aria-label="Mobile navigation">
            {navigation.map(([label, id], index) => (
              <a key={id} href={`#${id}`} onClick={(event) => { event.preventDefault(); scrollTo(id) }}><span>0{index + 1}</span>{label}<ArrowUpRight size={16} /></a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid" />
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-layout page-wrap">
            <div className="hero-copy">
              <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>
                <span className="status-dot" /> OPEN TO OPPORTUNITIES <span className="availability-divider">·</span> HYDERABAD, IN
              </motion.div>
              <motion.p className="hero-eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.98 }}>FULL STACK DEVELOPER <span>/</span> AI ENGINEER</motion.p>
              <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.02, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
                <span className="hero-name-prefix">MANNE</span><br />SHIVA<span className="hero-period">.</span>
              </motion.h1>
              <motion.p className="hero-statement" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.16 }}>
                Building digital experiences.<br /><span>Engineering intelligent solutions.</span>
              </motion.p>
              <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.28 }}>
                I build modern web applications, AI-powered solutions, and thoughtful software products for a world that never stands still.
              </motion.p>
              <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.38 }}>
                <button className="button button-primary" onClick={() => scrollTo('projects')}>Explore my work <ArrowDownRight size={16} /></button>
                <a className="button button-quiet" href="/manne-shiva-resume.txt" download>Download resume <Download size={15} /></a>
              </motion.div>
              <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
                <span>FIND ME ELSEWHERE</span>
                <button aria-label="GitHub profile" onClick={() => openProfileLink('GitHub')}><Github size={16} /></button>
                <button aria-label="LinkedIn profile" onClick={() => openProfileLink('LinkedIn')}><Linkedin size={16} /></button>
                <button aria-label="Email contact" onClick={() => openProfileLink('email')}><Mail size={16} /></button>
              </motion.div>
            </div>

            <motion.div className="hero-art-wrap" initial={{ opacity: 0, scale: 0.92, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.9, duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}>
              <div className="hero-art portrait-frame">
                <img className="portrait-image" src="/manne-shiva-portrait-clean.jpg" alt="Manne Shiva speaking at a technology summit" fetchPriority="high" />
              </div>
            </motion.div>
          </div>
          <div className="hero-bottom page-wrap"><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span><span>PORTFOLIO — 2025 / 26</span><span>01 — 07</span></div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="page-wrap intro-layout">
            <div className="intro-left reveal-line">
              <p className="section-label"><span>01</span> A LITTLE ABOUT ME</p>
              <h2 className="section-heading">Curious mind.<br /><span>Builder’s hands.</span></h2>
            </div>
            <div className="intro-right reveal-line">
              <p className="intro-lead">I’m a developer in the making, drawn to the space where <em>beautiful interfaces</em>, useful software, and intelligent technology meet.</p>
              <p className="intro-copy">I am MANNE SHIVA, a B.Tech Electronics and Communication Engineering student (2023–2027), passionate about software development, artificial intelligence, and building innovative digital products. I like learning by making — turning ambitious ideas into useful things people can actually use.</p>
              <div className="interest-list">
                {['Full Stack Development', 'Artificial Intelligence', 'AI Agents & Automation', 'UI / UX Design', 'Product Development', 'Technology & Entrepreneurship'].map((interest, i) => <span key={interest}><b>0{i + 1}</b>{interest}</span>)}
              </div>
              <div className="intro-footnote"><span className="footnote-line" />Currently pursuing ECE at Kasireddy NarayanReddy College of Engineering and Research.</div>
            </div>
          </div>
          <div className="page-wrap stat-row">
            <div className="stat-cell"><span className="stat-number">07</span><span className="stat-label">PROJECT IDEAS<br />IN THE PORTFOLIO</span></div>
            <div className="stat-cell"><span className="stat-number">04</span><span className="stat-label">TECH DOMAINS<br />AND COUNTING</span></div>
            <div className="stat-cell"><span className="stat-number">∞</span><span className="stat-label">CURIOSITY<br />FOR WHAT’S NEXT</span></div>
            <div className="stat-note">Always learning.<br />Always building<span>.</span></div>
          </div>
        </section>

        <section className="skills-section section-pad" id="skills">
          <div className="page-wrap">
            <div className="section-topline reveal-line">
              <div><p className="section-label"><span>02</span> THE TOOLKIT</p><h2 className="section-heading">Skills that<br /><span>ship ideas.</span></h2></div>
              <p className="section-aside">A growing toolkit for designing, building, and bringing curious ideas to life.</p>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group, index) => {
                const Icon = group.icon
                return <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.09, duration: 0.6 }}>
                  <div className="skill-card-head"><span className="skill-icon"><Icon size={18} /></span><span>0{index + 1}</span></div>
                  <h3>{group.title}</h3><p>{group.description}</p>
                  <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                  <div className="skill-card-bottom"><span>LEARNING IN PUBLIC</span><span className="skill-pulse" /></div>
                </motion.article>
              })}
            </div>
            <div className="skills-note"><span>IN PROGRESS</span><p>Better every day — with a focus on fundamentals, experimentation, and building things that matter.</p><ArrowUpRight size={17} /></div>
          </div>
        </section>

        <section className="projects-section section-pad" id="projects">
          <div className="page-wrap">
            <div className="projects-heading reveal-line">
              <div><p className="section-label"><span>03</span> SELECTED EXPLORATIONS</p><h2 className="section-heading">Ideas, in<br /><span>working order.</span></h2></div>
              <div className="projects-heading-right"><span className="project-count">{String(visibleProjects.length).padStart(2, '0')} <i>PROJECTS</i></span><p>Each one starts with a question<br />and ends with something useful.</p></div>
            </div>
            <div className="project-toolbar">
              <span className="toolbar-label">FILTER BY DISCIPLINE</span>
              <div className="filter-pills" role="group" aria-label="Filter projects">
                {['All projects', 'Web platform', 'AI & automation', 'Business software'].map((category) => <button key={category} className={filter === category ? 'selected' : ''} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
              </div>
            </div>
            <motion.div layout className="project-grid">
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, index) => (
                  <motion.article layout key={project.number} className={`project-card ${index === activeProjectIndex ? 'project-current project-featured' : ''}`} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.38, delay: 0 }}>
                    <button className={`project-visual visual-${project.visual}`} onClick={() => setSelectedProject(project)} aria-label={`View details for ${project.title}`}>
                      <div className="visual-topline"><span>MS® / {project.number}</span><span>{project.status}</span></div>
                      <ProjectArtwork variant={project.visual} />
                      <div className="visual-bottomline"><span>{project.category.toUpperCase()}</span><span>VISUAL PLACEHOLDER</span></div>
                      <span className="visual-open"><ArrowUpRight size={18} /></span>
                    </button>
                    <div className="project-card-info">
                      <div className="project-title-line"><div><span className="project-number">{project.number} / {project.category}</span><h3>{project.title}</h3></div><button className="project-arrow" onClick={() => setSelectedProject(project)} aria-label={`View ${project.title} details`}><ArrowUpRight size={18} /></button></div>
                      <p>{project.description}</p>
                      <div className="project-tags">{project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}</div>
                      <div className="project-actions"><button onClick={() => showLinkNotice('Live demo', project)}>Live demo <ExternalLink size={13} /></button><button onClick={() => showLinkNotice('GitHub', project)}><Github size={13} /> GitHub</button><button className="details-link" onClick={() => setSelectedProject(project)}>View details <ArrowRight size={13} /></button></div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
            <div className="projects-footer"><span>SCROLL TO EXPLORE THE PROJECTS</span><span>{String(activeProjectIndex + 1).padStart(2, '0')} / {String(visibleProjects.length).padStart(2, '0')} <i /></span></div>
          </div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <div className="page-wrap experience-layout">
            <div className="experience-intro reveal-line">
              <p className="section-label"><span>04</span> THE BACKGROUND</p><h2 className="section-heading">A foundation<br />for <span>what’s next.</span></h2>
              <p className="experience-copy">Engineering taught me to see how systems connect. Software gives me the tools to make those connections useful.</p>
              <div className="education-card"><span className="education-icon"><BriefcaseBusiness size={19} /></span><span className="education-status"><i /> IN PROGRESS</span><h3>B.Tech — Electronics &<br />Communication Engineering</h3><p>Kasireddy NarayanReddy College<br />of Engineering and Research</p><div className="education-year">2023 <span>—</span> 2027</div></div>
            </div>
            <div className="experience-right">
              <div className="timeline-title"><span>EDUCATION & JOURNEY</span><span>01 — 04</span></div>
              <div className="timeline">
                {journey.map((item, index) => <motion.div className="timeline-item" key={item.year} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ delay: index * 0.08 }}>
                  <span className={`timeline-node ${index === journey.length - 1 ? 'current' : ''}`} />
                  <div className="timeline-year">{item.year}</div><div className="timeline-content"><h3>{item.title}</h3><p>{item.text}</p></div>
                </motion.div>)}
              </div>
              <motion.article className="internship-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }}>
                <div className="internship-card-top"><span><BriefcaseBusiness size={14} /> PROFESSIONAL EXPERIENCE</span><span>3-MONTH INTERNSHIP</span></div>
                <h3>AI Engineer</h3>
                <p>Omni Bot Labs</p>
              </motion.article>
              <div className="editable-experience">{experiencePlaceholders.map((item) => <div key={item.label}><span>{item.label}</span><button onClick={() => setToast(`${item.label}: update this placeholder with your details.`)}>{item.value} <ArrowUpRight size={13} /></button></div>)}</div>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="page-wrap">
            <div className="section-topline reveal-line">
              <div><p className="section-label"><span>05</span> WHAT I CAN DO</p><h2 className="section-heading">From first sketch<br />to <span>first launch.</span></h2></div>
              <p className="section-aside">Thoughtful digital work for people with ideas, ambition, and a reason to build.</p>
            </div>
            <div className="services-grid">
              {services.map((service, index) => {
                const Icon = service.icon
                return <motion.article className="service-card" key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.055 }}>
                  <div className="service-top"><span className="service-icon"><Icon size={17} /></span><span>0{index + 1}</span></div><h3>{service.title}</h3><p>{service.text}</p><button aria-label={`Discuss ${service.title}`} onClick={() => scrollTo('contact')}><ArrowUpRight size={16} /></button>
                </motion.article>
              })}
            </div>
          </div>
        </section>

        <section className="future-section">
          <div className="future-graphic"><div className="future-grid" /><div className="future-orb"><span>∞</span></div><span className="future-coordinate">THE NEXT ITERATION<br />IS ALWAYS IN PROGRESS</span></div>
          <div className="page-wrap future-content reveal-line">
            <p className="section-label"><span>06</span> STILL BECOMING</p>
            <h2>Make useful things.<br /><span>Make them matter.</span></h2>
            <p>My goal is to build technology that feels a little more human — innovative products, intelligent tools, and experiences that solve real problems. This is just the beginning.</p>
            <button className="button button-primary" onClick={() => scrollTo('contact')}>Build something together <ArrowUpRight size={16} /></button>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="page-wrap">
            <div className="contact-header reveal-line"><div><p className="section-label"><span>07</span> YOUR MOVE</p><h2 className="section-heading">Have a good<br /><span>one in mind?</span></h2></div><div className="contact-orbit"><div /><span>LET’S<br />MAKE IT<br /><i>REAL.</i></span></div></div>
            <div className="contact-layout">
              <div className="contact-aside"><p>I’m open to new ideas, thoughtful collaborations, and opportunities to build something useful together.</p><button className="email-line" onClick={() => openProfileLink('email')}>Start a conversation <ArrowUpRight size={15} /></button><div className="contact-links"><button onClick={() => openProfileLink('LinkedIn')}>LINKEDIN <ArrowUpRight size={13} /></button><button onClick={() => openProfileLink('GitHub')}>GITHUB <ArrowUpRight size={13} /></button><button onClick={() => openProfileLink('email')}>EMAIL <ArrowUpRight size={13} /></button></div><span className="contact-availability"><span className="status-dot" /> CURRENTLY OPEN TO OPPORTUNITIES</span></div>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="How should I address you?" required /></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label></div>
                <label>What’s on your mind?<input name="subject" placeholder="A project, opportunity, or just a hello..." required /></label>
                <label>A little more detail<textarea name="message" rows={4} placeholder="Tell me a little about it." required /></label>
                <div className="form-submit-line"><span>Usually reply within 1–2 days.</span><button type="submit" className="button button-primary">{sent ? 'Message ready' : 'Send a message'}{sent ? <Check size={15} /> : <Send size={14} />}</button></div>
              </form>
            </div>
            <footer className="site-footer"><a className="brand" href="#home" onClick={(event) => { event.preventDefault(); scrollTo('home') }}><span className="brand-mark">M<span>S</span></span><span className="brand-name">MANNE SHIVA<span>®</span></span></a><span>BUILT WITH CURIOSITY, IN INDIA.</span><span>© {new Date().getFullYear()} — ALL IDEAS IN PROGRESS.</span><button onClick={() => scrollTo('home')} aria-label="Back to top"><ArrowUp size={16} /></button></footer>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} onLink={showLinkNotice} />}
      </AnimatePresence>
      <AnimatePresence>
        {toast && <motion.div className="toast" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} role="status">{toast}<button onClick={() => setToast('')} aria-label="Dismiss notification"><X size={14} /></button></motion.div>}
      </AnimatePresence>
      <button className={`back-to-top ${scrolled ? 'visible' : ''}`} onClick={() => scrollTo('home')} aria-label="Back to top"><ArrowUp size={16} /></button>
    </>
  )
}

function ProjectArtwork({ variant }: { variant: string }) {
  return (
    <div className={`artwork artwork-${variant}`} aria-hidden="true">
      {variant === 'gallery' && <><div className="gallery-frame"><div className="gallery-header"><i /><i /><i /><span>EVENT / 2025</span></div><div className="gallery-mosaic"><b /><b /><b /><b /><b /></div><div className="gallery-foot">THE DAY, REFRAMED <ArrowUpRight size={11} /></div></div><span className="artwork-stamp">FRAME<br />01</span></>}
      {variant === 'lensorax' && <><div className="lens-disc"><div /><span>01 / 04</span></div><div className="lens-side"><b>Find your<br />point of view.</b><i /><i /><i /></div><span className="lens-word">LENSORAX</span></>}
      {variant === 'omni' && <><div className="omni-core"><span>O</span><i /><i /><i /></div><div className="omni-tag omni-tag-a">SENSE</div><div className="omni-tag omni-tag-b">THINK</div><div className="omni-tag omni-tag-c">ACT</div><span className="omni-caption">INTELLIGENCE IN MOTION</span></>}
      {variant === 'agent' && <><div className="agent-window"><div className="agent-bar"><i /><i /><i /><span>agent.ts</span></div><div className="agent-code"><span>01</span><b>const</b> agent = <em>new</em> <strong>Mind</strong>();<br /><span>02</span> agent.<b>listen</b>(prompt);<br /><span>03</span> <i>await</i> agent.<b>build</b>();<br /><span>04</span> <mark>▍</mark></div><div className="agent-prompt">Describe what you want to make <ArrowUpRight size={11} /></div></div><div className="agent-spark"><Sparkles size={17} /></div></>}
      {variant === 'swim' && <><div className="swim-panel"><div className="swim-panel-top"><span>POOL / OVERVIEW</span><span>● LIVE</span></div><div className="swim-number">₹ 24,850<span>THIS MONTH ↗</span></div><div className="swim-chart"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="swim-bottom"><span>MEMBERS <b>148</b></span><span>COLLECTION <b>82%</b></span></div></div><span className="swim-watermark">SS</span></>}
      {variant === 'construction' && <><div className="construction-sun" /><div className="construction-line line-one" /><div className="construction-line line-two" /><div className="construction-line line-three" /><div className="construction-copy"><span>BUILDING</span><b>BEYOND<br />GROUND.</b><i>SRK / EARTHWORKS</i></div><div className="construction-grid" /></>}
      {variant === 'lodge' && <><div className="lodge-card"><span>STAY A LITTLE LONGER</span><div className="lodge-arch"><i /><b>G</b></div><div className="lodge-details"><span>ROOM 204</span><span>CHECK IN 14:00</span></div><div className="lodge-book">YOUR NEXT CHAPTER <ArrowUpRight size={11} /></div></div><span className="lodge-number">07</span></>}
    </div>
  )
}

function ProjectModal({ project, onClose, onLink }: { project: Project; onClose: () => void; onLink: (kind: 'Live demo' | 'GitHub', project: Project) => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    document.body.classList.add('modal-open')
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.classList.remove('modal-open') }
  }, [onClose])

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event: ReactMouseEvent<HTMLDivElement>) => { if (event.target === event.currentTarget) onClose() }}>
      <motion.div className="project-modal" initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.99 }} transition={{ duration: 0.28 }} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Close project details"><X size={18} /></button>
        <div className={`modal-visual visual-${project.visual}`}><div className="visual-topline"><span>MS® / {project.number}</span><span>{project.status}</span></div><ProjectArtwork variant={project.visual} /><div className="visual-bottomline"><span>{project.category.toUpperCase()}</span><span>VISUAL PLACEHOLDER</span></div></div>
        <div className="modal-content"><span className="project-number">{project.number} / {project.category}</span><h2 id="modal-title">{project.title}</h2><p>{project.detail}</p><div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div><div className="modal-actions"><button onClick={() => onLink('Live demo', project)}>Live demo <ExternalLink size={14} /></button><button onClick={() => onLink('GitHub', project)}><Github size={14} /> GitHub</button></div></div>
      </motion.div>
    </motion.div>
  )
}

export default App

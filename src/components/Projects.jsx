import React, { useState } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

const PlayIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
  </svg>
)

// Single source of truth for project data. `video` is left null until real
// demo clips are added: drop a file in /public/assets/demos/ and point this
// field at it (e.g. '/assets/demos/qrpaye.mp4') to light up its Démo button.
export const projects = [
  {
    name: 'QrPaye',
    type: 'FinTech App',
    description: 'Solution de paiement par QR code transparente & sans friction.',
    tags: ['Flutter', 'Mobile', 'UI/UX'],
    number: '01',
    color: '#438B9D',
    image: '/assets/qrpaye_real.png',
    video: null,
    links: [
      { type: 'android', url: 'https://play.google.com/store/apps/details?id=dev.sicoges.qr_manager&pcampaignid=web_share' },
      { type: 'ios', url: 'https://apps.apple.com/bj/app/qr-paye/id6443739921?l=fr-FR' }
    ]
  },
  {
    name: 'SecureVPN',
    type: 'Web App',
    description: "Activateur et comparateur d'offres VPN pour un choix optimal.",
    tags: ['Web', 'VPN', 'UI'],
    number: '02',
    color: '#4A5D4E',
    image: '/assets/securevpn_real.png',
    video: null,
    links: [
      { type: 'web', url: 'https://prudence-vpn.vercel.app' }
    ]
  },
  {
    name: 'S2M Mobile',
    type: 'Enterprise App',
    description: 'Architecture scalable et expérience utilisateur optimisée.',
    tags: ['Flutter', 'Clean Arch'],
    number: '03',
    color: '#F5F5F7',
    image: '/assets/s2m_real.png',
    video: null,
    links: [
      { type: 'ios', url: 'https://apps.apple.com/bj/app/s2m/id6745101167?l=fr-FR' }
    ]
  },
  {
    name: 'Upafrica',
    type: 'Social Platform',
    description: "Connecter et réunir au travers d'une esthétique moderne.",
    tags: ['UI/UX', 'Mobile'],
    number: '04',
    color: '#6BAAB9',
    image: '/assets/upafrica_real.png',
    video: null,
    links: []
  },
  {
    name: 'Permis Bénin',
    type: 'Mobile App',
    description: "Application mobile d'entraînement et de préparation à l'examen du permis de conduire au Bénin.",
    tags: ['Flutter', 'Quiz', 'Éducation'],
    number: '05',
    color: '#1E3A8A',
    image: '/assets/permisbenin_real.png',
    video: null,
    links: []
  },
  {
    name: 'CovoitElite',
    type: 'Mobile App',
    description: 'Application de mobilité et de livraison connectant les particuliers pour partager trajets et colis à moindre coût.',
    tags: ['Flutter', 'Covoiturage', 'Livraison'],
    number: '06',
    color: '#5B21B6',
    image: '/assets/covoitelite_real.png',
    video: null,
    links: []
  },
  {
    name: 'SOS Urgence Bénin',
    type: 'Mobile App',
    description: "Appel des secours en un geste et localisation des pharmacies de garde, hôpitaux, police et pompiers les plus proches.",
    tags: ['Flutter', 'Urgence', 'Géolocalisation'],
    number: '07',
    color: '#DC2626',
    image: '/assets/sosurgence_real.png',
    video: null,
    links: []
  }
]

const LINK_LABELS = { android: 'Google Play', ios: 'App Store', web: 'Voir le site' }
const EASE = [0.16, 1, 0.3, 1]

// Hex colour + 0..1 alpha → rgba(), so each project's brand colour can tint
// the stage without needing a second palette.
const tint = (hex, alpha) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`
}

// The device: one physical phone whose screen changes. A new screen slides
// up from beneath the previous one, the way content scrolls inside an app.
function Phone({ project, className = '', tilt = true }) {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 })
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 })
  const canTilt = tilt && !reduce

  const handleMove = (e) => {
    if (!canTilt) return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const handleLeave = () => { px.set(0); py.set(0) }

  return (
    <div
      className={`[perspective:1400px] ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <motion.div
        style={canTilt ? { rotateX, rotateY } : undefined}
        className="relative mx-auto aspect-[9/19] rounded-[2.75rem] bg-ink p-[9px] shadow-[0_40px_80px_-30px_rgba(18,23,21,0.45),inset_0_0_0_1.5px_rgba(255,255,255,0.08)]"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] bg-ink">
          <AnimatePresence initial={false}>
            <motion.img
              key={project.name}
              src={project.image}
              alt={`Écran de l'application ${project.name}`}
              draggable={false}
              initial={reduce ? { opacity: 0 } : { y: '100%' }}
              animate={reduce ? { opacity: 1 } : { y: '0%' }}
              exit={reduce ? { opacity: 0 } : { y: '-18%', opacity: 0.4 }}
              transition={{ duration: reduce ? 0.2 : 0.75, ease: EASE }}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </AnimatePresence>
          {/* Dynamic-island style notch keeps it reading as a phone */}
          <div className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[30%] -translate-x-1/2 rounded-full bg-ink" />
        </div>
      </motion.div>
    </div>
  )
}

function ProjectDetails({ project, onDemo }) {
  return (
    <div className="max-w-sm">
      <p className="text-base sm:text-[17px] leading-relaxed text-ink-muted">
        {project.description}
      </p>
      <p className="mt-3 text-sm text-ink-subtle">{project.tags.join(', ')}</p>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        {project.links.length > 0 ? (
          project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-semibold text-ink underline decoration-accent-copper decoration-2 underline-offset-[6px] hover:text-accent-rust focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-copper rounded-sm"
            >
              {LINK_LABELS[link.type] ?? link.type}
            </a>
          ))
        ) : (
          <span className="text-[15px] text-ink-subtle">En cours de développement</span>
        )}

        {project.video && (
          <button
            type="button"
            onClick={() => onDemo(project)}
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink underline decoration-accent-copper decoration-2 underline-offset-[6px] hover:text-accent-rust"
          >
            <PlayIcon className="h-3 w-3" />
            Voir la démo
          </button>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeDemo, setActiveDemo] = useState(null)
  const active = projects[activeIndex]

  return (
    <section id="projects" className="relative overflow-hidden bg-dark py-20 sm:py-28">
      {/* Whole stage takes on a faint wash of the selected project's colour */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        animate={{ backgroundColor: tint(active.color, 0.06) }}
        transition={{ duration: 0.9, ease: EASE }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-12">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: EASE }}
          className="mb-12 flex items-center gap-4 sm:mb-16 sm:gap-6"
        >
          <span className="h-px w-8 bg-ink/20 sm:w-12 md:w-24" />
          <span className="font-sans text-3xl font-semibold tracking-tight text-ink-muted sm:text-5xl md:text-6xl">Galerie</span>
          <span className="ml-1 font-script text-4xl text-accent-rust sm:ml-2 sm:text-6xl md:text-7xl">d'Œuvres.</span>
        </motion.h2>

        <div className="grid items-center gap-x-16 lg:grid-cols-[minmax(0,1fr)_auto]">
          {/* The index: every project name, set large. The active one gains weight. */}
          <ul className="border-t border-ink/10">
            {projects.map((project, i) => {
              const isActive = i === activeIndex
              return (
                <li key={project.name} className="border-b border-ink/10">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    onMouseEnter={() => setActiveIndex(i)}
                    onFocus={() => setActiveIndex(i)}
                    aria-expanded={isActive}
                    aria-controls="project-stage"
                    className="group flex w-full items-baseline justify-between gap-6 py-4 text-left sm:py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-copper focus-visible:ring-offset-4 focus-visible:ring-offset-dark rounded-sm"
                  >
                    <span
                      className={`font-sans text-[clamp(1.9rem,5.5vw,3.6rem)] leading-[1.02] tracking-[-0.03em] transition-[font-weight,color] duration-500 ease-out ${
                        isActive ? 'font-extrabold text-ink' : 'font-light text-ink/45 group-hover:text-ink/70'
                      }`}
                    >
                      {project.name}
                    </span>
                    <span
                      className={`shrink-0 text-sm transition-colors duration-500 ${
                        isActive ? 'text-accent-rust' : 'text-ink-subtle/70'
                      }`}
                    >
                      {project.type}
                    </span>
                  </button>

                  {/* Small screens: the phone opens right under its name */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="inline"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="flex flex-col items-center gap-8 pb-10 pt-4 sm:flex-row sm:items-center sm:gap-10">
                          <Phone project={project} tilt={false} className="w-[min(62vw,240px)] shrink-0" />
                          <ProjectDetails project={project} onDemo={setActiveDemo} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          {/* Large screens: one stage, the phone + what the project is */}
          <div id="project-stage" aria-live="polite" className="hidden lg:flex lg:w-[340px] xl:w-[360px] flex-col items-center">
            <div className="relative w-full">
              <motion.div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[80%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                animate={{ backgroundColor: tint(active.color, 0.22) }}
                transition={{ duration: 0.9, ease: EASE }}
              />
              <Phone project={active} className="relative w-[270px] xl:w-[290px] mx-auto" />
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="mt-10 w-full"
              >
                <ProjectDetails project={active} onDemo={setActiveDemo} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Démo lightbox — opens once a project has a video wired up. */}
      <AnimatePresence>
        {activeDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveDemo(null)}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-ink/90 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-video w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-glass-lg"
            >
              <video src={activeDemo.video} poster={activeDemo.image} controls autoPlay className="h-full w-full object-contain" />
              <button
                onClick={() => setActiveDemo(null)}
                aria-label="Fermer la démo"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <span className="text-lg leading-none">×</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

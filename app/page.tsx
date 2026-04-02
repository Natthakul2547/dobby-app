'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

// ─── Types ───────────────────────────────────────────────────
interface DemoCard {
  slug: string
  type: string
  tag: string
  accent: string
  glow: string
}

interface PlanCard {
  name: string
  price: string
  features: string[]
  featured?: boolean
  btnLabel: string
  accentClass: string
}

interface HowStep {
  icon: string
  title: string
  desc: string
  num: string
}

// ─── Smooth scroll helper ────────────────────────────────────
function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// ─── Data ────────────────────────────────────────────────────
const DEMO_CARDS: DemoCard[] = [
  { slug: 'nami',     type: 'Esports Profile', tag: 'LIVE',  accent: '#00f5ff', glow: 'rgba(0,245,255,0.3)' },
  { slug: 'shadowx',  type: 'Team Hub',        tag: 'PRO',   accent: '#ff2d78', glow: 'rgba(255,45,120,0.3)' },
  { slug: 'teamnova', type: 'Clan Portal',     tag: 'CLAN',  accent: '#00ff88', glow: 'rgba(0,255,136,0.3)'  },
]

const PLANS: PlanCard[] = [
  {
    name: 'Starter',
    price: '99',
    features: ['1 เว็บไซต์', 'Subdomain ฟรี', 'Template พื้นฐาน 5 แบบ', 'SSL ฟรี'],
    btnLabel: 'Get Started',
    accentClass: 'border-white/10',
  },
  {
    name: 'Pro',
    price: '299',
    features: ['3 เว็บไซต์', 'Custom Domain', 'Template ครบ 20+ แบบ', 'Analytics Dashboard'],
    featured: true,
    btnLabel: 'Go Pro',
    accentClass: 'border-cyan-400',
  },
  {
    name: 'Premium',
    price: '599',
    features: ['Unlimited เว็บไซต์', 'Team Management', 'White-label', 'Priority Support 24/7'],
    btnLabel: 'Go Premium',
    accentClass: 'border-pink-500',
  },
]

const HOW_STEPS: HowStep[] = [
  { icon: '🎮', title: 'Choose Domain', desc: 'พิมพ์ชื่อที่ต้องการ ระบบเช็คให้ทันที', num: '01' },
  { icon: '⚡', title: 'Pick Template', desc: 'เลือก template จากกว่า 20 แบบ', num: '02' },
  { icon: '🛠', title: 'Customize',     desc: 'แก้ไขสีและเนื้อหาได้ Real-time', num: '03' },
  { icon: '🚀', title: 'Go Live',       desc: 'Deploy ใน 60 วิ ไม่ต้องรู้โค้ด', num: '04' },
]

const TAKEN_DOMAINS = ['nami', 'shadowx', 'teamnova', 'admin', 'dobby']

// nav items → section id mapping
const NAV_ITEMS: { label: string; id: string }[] = [
  { label: 'Home',    id: 'hero' },
  { label: 'Demo',    id: 'demo' },
  { label: 'Pricing', id: 'pricing' },
  { label: 'Docs',    id: 'how' },
]

// ─── Utility hooks ───────────────────────────────────────────
function useCountUp(target: number, suffix: string, delay = 0) {
  const [value, setValue] = useState('0' + suffix)
  useEffect(() => {
    const timeout = setTimeout(() => {
      let start = 0
      const duration = 1800
      const step = target / (duration / 16)
      const timer = setInterval(() => {
        start = Math.min(start + step, target)
        setValue(Math.round(start) + suffix)
        if (start >= target) clearInterval(timer)
      }, 16)
    }, delay)
    return () => clearTimeout(timeout)
  }, [target, suffix, delay])
  return value
}

// ─── Sub-components ──────────────────────────────────────────

function Ticker() {
  const items = [
    '⬡ Gaming Identity Platform',
    '⬡ Custom Subdomain FREE',
    '⬡ 2,400+ Sites Live',
    '⬡ Deploy in 60 Seconds',
    '⬡ Built for Gamers',
  ]
  const doubled = [...items, ...items]
  return (
    <div className="overflow-hidden border-y border-cyan-500/10 bg-cyan-500/[0.03] py-2.5">
      <motion.div
        className="flex gap-16 w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
      >
        {doubled.map((t, i) => (
          <span key={i} className="font-mono text-[10px] tracking-[3px] uppercase text-cyan-400/40 whitespace-nowrap">
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

function BackgroundLayers() {
  return (
    <>
      <div
        className="fixed inset-0 -z-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,245,255,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,245,255,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background: `repeating-linear-gradient(
            to bottom,
            transparent 0px, transparent 2px,
            rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px
          )`,
        }}
      />
      <motion.div
        className="fixed -z-10 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ top: -150, left: -100, background: 'rgba(191,0,255,0.15)', filter: 'blur(80px)' }}
        animate={{ x: [0, 30], y: [0, 20], scale: [1, 1.1] }}
        transition={{ duration: 12, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      />
      <motion.div
        className="fixed -z-10 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ bottom: -100, right: -80, background: 'rgba(0,245,255,0.12)', filter: 'blur(80px)' }}
        animate={{ x: [0, -30], y: [0, -20], scale: [1, 1.1] }}
        transition={{ duration: 9, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      />
      <motion.div
        className="fixed -z-10 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{ top: '40%', left: '50%', background: 'rgba(255,45,120,0.08)', filter: 'blur(80px)' }}
        animate={{ x: [0, 20], y: [0, -20] }}
        transition={{ duration: 15, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      />
    </>
  )
}

function GlitchText({ text, className }: { text: string; className?: string }) {
  const [glitch, setGlitch] = useState(false)
  useEffect(() => {
    const run = () => {
      setGlitch(true)
      setTimeout(() => setGlitch(false), 300)
      setTimeout(run, 4000 + Math.random() * 2000)
    }
    const t = setTimeout(run, 3000)
    return () => clearTimeout(t)
  }, [])
  return (
    <span className={`relative ${className}`}>
      {text}
      {glitch && (
        <>
          <span
            className="absolute inset-0 text-cyan-400 opacity-80"
            style={{ clipPath: 'polygon(0 30%, 100% 30%, 100% 50%, 0 50%)', transform: 'translate(-3px, 1px)' }}
          >{text}</span>
          <span
            className="absolute inset-0 text-pink-500 opacity-60"
            style={{ clipPath: 'polygon(0 30%, 100% 30%, 100% 50%, 0 50%)', transform: 'translate(3px, -1px)' }}
          >{text}</span>
        </>
      )}
    </span>
  )
}

function CyberButton({
  children,
  variant = 'primary',
  onClick,
  className = '',
  fullWidth = false,
}: {
  children: React.ReactNode
  variant?: 'primary' | 'ghost' | 'cyan-solid' | 'pink-solid' | 'dim'
  onClick?: () => void
  className?: string
  fullWidth?: boolean
}) {
  const base = `
    font-['Orbitron'] text-[11px] font-bold tracking-[3px] uppercase
    transition-all duration-300 cursor-pointer border-0
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `
  const clip = 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)'

  const styles: Record<string, React.CSSProperties> = {
    primary:      { background: 'linear-gradient(135deg, #00f5ff, #bf00ff)', color: '#030510', clipPath: clip, padding: '16px 36px' },
    ghost:        { background: 'transparent', color: '#ff2d78', border: '1px solid rgba(255,45,120,0.4)', clipPath: clip, padding: '16px 36px' },
    'cyan-solid': { background: '#00f5ff', color: '#030510', clipPath: clip, padding: '16px', width: fullWidth ? '100%' : undefined },
    'pink-solid': { background: '#ff2d78', color: '#030510', clipPath: clip, padding: '16px', width: fullWidth ? '100%' : undefined },
    dim:          { background: 'rgba(255,255,255,0.08)', color: '#e8f4ff', border: '1px solid rgba(255,255,255,0.15)', clipPath: clip, padding: '16px', width: fullWidth ? '100%' : undefined },
  }

  return (
    <motion.button
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      style={styles[variant]}
      className={base}
      onClick={onClick}
    >
      {children}
    </motion.button>
  )
}

function DomainChecker() {
  const [domain, setDomain] = useState('')
  const [result, setResult] = useState<null | 'available' | 'taken'>(null)

  const check = () => {
    if (!domain.trim()) return
    setResult(TAKEN_DOMAINS.includes(domain.toLowerCase()) ? 'taken' : 'available')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.3, duration: 0.6 }}
      className="w-full max-w-md mx-auto mt-10"
    >
      <div
        className="flex items-center gap-0 border px-5 py-1"
        style={{
          background: 'rgba(0,10,30,0.85)',
          borderColor: result === 'taken' ? '#ff2d78' : result === 'available' ? '#00ff88' : 'rgba(0,245,255,0.3)',
          clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
          transition: 'border-color 0.3s',
        }}
      >
        <input
          value={domain}
          onChange={e => { setDomain(e.target.value); setResult(null) }}
          onKeyDown={e => e.key === 'Enter' && check()}
          placeholder="yourname"
          className="flex-1 bg-transparent border-none outline-none text-sm text-cyan-400 placeholder-cyan-400/30 py-3"
          style={{ fontFamily: "'Share Tech Mono', monospace", letterSpacing: 1 }}
        />
        <span className="text-sm text-white/40 pr-2 whitespace-nowrap" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
          .dobby.xyz
        </span>
        <button
          onClick={check}
          className="text-[10px] font-bold tracking-[2px] uppercase px-5 py-3 transition-colors"
          style={{ fontFamily: "'Orbitron', monospace", background: '#00f5ff', color: '#030510' }}
        >
          Check
        </button>
      </div>

      {result && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mt-3 text-xs tracking-widest font-mono"
          style={{ color: result === 'available' ? '#00ff88' : '#ff2d78' }}
        >
          {result === 'available'
            ? `✓  ${domain}.dobby.xyz  ว่างอยู่ — สร้างได้เลย!`
            : `✗  ${domain}.dobby.xyz  ถูกใช้งานแล้ว`}
        </motion.p>
      )}
    </motion.div>
  )
}

function DemoCard({ card, index }: { card: DemoCard; index: number }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      whileHover={{ y: -6, scale: 1.01 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative overflow-hidden cursor-pointer"
      style={{
        background: 'rgba(0,10,30,0.85)',
        border: `1px solid ${hovered ? card.accent : 'rgba(0,245,255,0.1)'}`,
        boxShadow: hovered ? `0 20px 60px ${card.glow}` : 'none',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}
    >
      <div
        className="h-48 relative overflow-hidden"
        style={{ background: `radial-gradient(ellipse at center, ${card.glow} 0%, #030510 70%)` }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(${card.accent}0D 1px, transparent 1px), linear-gradient(90deg, ${card.accent}0D 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center text-7xl font-black"
          style={{ fontFamily: "'Orbitron', monospace", color: card.accent, opacity: 0.12 }}
        >
          {card.slug.slice(0, 2).toUpperCase()}
        </div>
        {['30%', '70%'].map((top, i) => (
          <div
            key={i}
            className="absolute h-px left-[20%] w-[60%]"
            style={{ top, background: `linear-gradient(90deg, transparent, ${card.accent}, transparent)`, opacity: 0.4 }}
          />
        ))}
        <motion.div
          className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full"
          style={{ background: card.accent, boxShadow: `0 0 8px ${card.accent}` }}
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: 'rgba(0,10,20,0.7)' }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            className="text-[10px] tracking-[3px] uppercase px-6 py-2.5 bg-transparent transition-all"
            style={{
              fontFamily: "'Orbitron', monospace",
              color: card.accent,
              border: `1px solid ${card.accent}`,
              clipPath: 'polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%)',
            }}
          >
            Visit Site
          </button>
        </motion.div>
      </div>

      <div className="px-6 py-5">
        <p className="text-sm tracking-wide mb-2" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
          <span style={{ color: card.accent }}>{card.slug}</span>.dobby.xyz
        </p>
        <div className="flex justify-between items-center">
          <span className="text-[10px] tracking-[3px] uppercase text-white/40" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
            {card.type}
          </span>
          <span
            className="text-[9px] tracking-[2px] px-2 py-0.5"
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              color: card.accent,
              background: `${card.accent}1A`,
              border: `1px solid ${card.accent}33`,
              clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)',
            }}
          >
            {card.tag}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

function PlanCard({ plan, index }: { plan: PlanCard; index: number }) {
  const accentColor = index === 0 ? 'rgba(255,255,255,0.7)' : index === 1 ? '#00f5ff' : '#ff2d78'
  const btnVariant: ('dim' | 'cyan-solid' | 'pink-solid') = index === 0 ? 'dim' : index === 1 ? 'cyan-solid' : 'pink-solid'
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      whileHover={{ y: -6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative overflow-hidden p-10"
      style={{
        background: 'rgba(0,10,30,0.85)',
        border: `1px solid ${hovered ? '#00f5ff' : plan.featured ? '#00f5ff' : 'rgba(0,245,255,0.08)'}`,
        boxShadow: hovered ? '0 0 30px rgba(0,245,255,0.2), inset 0 0 30px rgba(0,245,255,0.03)' : 'none',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}
    >
      {plan.featured && (
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, #bf00ff, #00f5ff, #ff2d78)' }} />
      )}
      {plan.featured && (
        <div
          className="inline-block mb-6 text-[9px] tracking-[3px] uppercase text-[#030510] bg-cyan-400 px-3 py-1"
          style={{ fontFamily: "'Share Tech Mono', monospace", clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)' }}
        >
          Most Popular
        </div>
      )}
      <p className="text-sm tracking-[4px] uppercase mb-4" style={{ fontFamily: "'Orbitron', monospace", color: 'rgba(200,220,255,0.5)' }}>
        {plan.name}
      </p>
      <p className="text-5xl font-black leading-none mb-2" style={{ fontFamily: "'Orbitron', monospace", color: accentColor }}>
        {plan.price}<span className="text-sm font-normal text-white/40">฿/mo</span>
      </p>
      <div className="h-px my-7" style={{ background: 'rgba(0,245,255,0.1)' }} />
      {plan.features.map((f, i) => (
        <div key={i} className="flex items-center gap-3 py-2">
          <div className="w-1.5 h-1.5 flex-shrink-0" style={{ background: accentColor, clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
          <span className="text-sm font-light text-white/50" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{f}</span>
        </div>
      ))}
      <div className="mt-8">
        {/* Plan buttons → scroll to pricing (already there) or how section */}
        <CyberButton variant={btnVariant} fullWidth onClick={() => scrollTo('pricing')}>
          {plan.btnLabel}
        </CyberButton>
      </div>
    </motion.div>
  )
}

function StatItem({ target, suffix, label, delay }: { target: number; suffix: string; label: string; delay: number }) {
  const value = useCountUp(target, suffix, delay)
  return (
    <div className="flex-1 text-center py-8 border-r border-cyan-400/[0.08] last:border-r-0">
      <div className="text-4xl font-black leading-none mb-2" style={{ fontFamily: "'Orbitron', monospace", color: '#00f5ff', textShadow: '0 0 20px rgba(0,245,255,0.4)' }}>
        {value}
      </div>
      <div className="text-[10px] tracking-[3px] uppercase text-white/40" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
        {label}
      </div>
    </div>
  )
}

// ─── Main Page ───────────────────────────────────────────────
export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden text-white" style={{ background: '#030510' }}>

      <BackgroundLayers />

      {/* ── NAVBAR ─────────────────────────────────────── */}
      <nav
  className="flex justify-between items-center px-10 py-5 sticky top-0 z-50"
  style={{
    borderBottom: '1px solid rgba(0,245,255,0.15)',
    background: 'rgba(3,5,16,0.75)',
    backdropFilter: 'blur(20px)',
  }}
>
  {/* Logo */}
  <button
    onClick={() => scrollTo('hero')}
    className="text-xl font-black tracking-[3px] bg-transparent border-0 cursor-pointer"
    style={{ fontFamily: "'Orbitron', monospace", color: '#00f5ff', textShadow: '0 0 20px #00f5ff' }}
  >
    DOBBY<span style={{ color: '#ff2d78', textShadow: '0 0 20px #ff2d78' }}>.XYZ</span>
  </button>

  {/* Nav links */}
  <div className="hidden md:flex gap-8">
    {NAV_ITEMS.map(({ label, id }) => (
      <button
        key={label}
        onClick={() => scrollTo(id)}
        className="text-[11px] tracking-[2px] uppercase transition-colors hover:text-cyan-400 bg-transparent border-0 cursor-pointer"
        style={{ fontFamily: "'Share Tech Mono', monospace", color: 'rgba(200,220,255,0.5)' }}
      >
        {label}
      </button>
    ))}
  </div>

  {/* RIGHT SIDE */}
  <div className="flex items-center gap-4">

    {/* Login */}
    <a href="/login">
      <button
        className="text-[10px] tracking-[2px] uppercase px-4 py-2 border border-white/20 hover:border-cyan-400 transition"
        style={{ fontFamily: "'Share Tech Mono', monospace" }}
      >
        Login
      </button>
    </a>

    {/* Register */}
    <a href="/register">
      <button
        className="text-[10px] font-bold tracking-[2px] uppercase px-6 py-2.5 transition-all hover:scale-105"
        style={{
          fontFamily: "'Orbitron', monospace",
          background: '#00f5ff',
          color: '#030510',
          clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
          border: 'none',
        }}
      >
        Register
      </button>
    </a>

  </div>
</nav>

      {/* ── TICKER ─────────────────────────────────────── */}
      <Ticker />

      {/* ── HERO ───────────────────────────────────────── */}
      <section id="hero" className="flex flex-col items-center justify-center min-h-[88vh] text-center px-6 py-24">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-[11px] tracking-[5px] uppercase mb-6"
          style={{ fontFamily: "'Share Tech Mono', monospace", color: '#00f5ff' }}
        >
          
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-6xl md:text-8xl font-black leading-[1.05] mb-4"
          style={{ fontFamily: "'Orbitron', monospace" }}
        >
          <div className="text-white">YOUR NAME.</div>
          <div style={{ WebkitTextStroke: '1.5px #ff2d78', color: 'transparent', textShadow: '0 0 30px rgba(255,45,120,0.4)' }}>
            <GlitchText text="YOUR RULES." />
          </div>
          <div style={{ color: '#00f5ff', textShadow: '0 0 40px rgba(0,245,255,0.5)' }}>YOUR DOMAIN.</div>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-lg font-light tracking-[2px] mb-12"
          style={{ fontFamily: "'Rajdhani', sans-serif", color: 'rgba(200,220,255,0.5)' }}
        >
          สร้างเว็บไซต์ของนักเกม —{' '}
          <span className="font-medium" style={{ color: '#f5ff00' }}>dobby.xyz</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          {/* "Create My Site" → ไป how (4 ขั้นตอน) */}
          <CyberButton variant="primary" onClick={() => scrollTo('how')}>
            Create My Site →
          </CyberButton>
          {/* "View Demo" → ไป demo cards */}
          <CyberButton variant="ghost" onClick={() => scrollTo('demo')}>
            View Demo
          </CyberButton>
        </motion.div>

        <DomainChecker />
      </section>

      {/* ── STATS BAR ──────────────────────────────────── */}
      <div className="flex justify-center" style={{ borderTop: '1px solid rgba(0,245,255,0.1)', borderBottom: '1px solid rgba(0,245,255,0.1)', background: 'rgba(0,245,255,0.03)' }}>
        <StatItem target={2487} suffix="+"   label="Active Sites"  delay={600}  />
        <StatItem target={341}  suffix=""    label="Gamers Online" delay={800}  />
        <StatItem target={99}   suffix=".9%" label="Uptime %"      delay={1000} />
        <StatItem target={32}   suffix=""    label="Countries"     delay={1200} />
      </div>

      {/* ── DEMO CARDS ─────────────────────────────────── */}
      <section id="demo" className="py-24 px-10 max-w-6xl mx-auto">
        <p className="text-[10px] tracking-[5px] uppercase mb-3" style={{ fontFamily: "'Share Tech Mono', monospace", color: '#ff2d78' }}>
        
        </p>
        <h2 className="text-4xl md:text-5xl font-black leading-tight mb-16" style={{ fontFamily: "'Orbitron', monospace" }}>
          เว็บของนักเกม<br />
          <span style={{ color: '#00f5ff', textShadow: '0 0 30px rgba(0,245,255,0.4)' }}>ที่พร้อมแล้ว</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-0.5">
          {DEMO_CARDS.map((card, i) => (
            <DemoCard key={card.slug} card={card} index={i} />
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────── */}
      <section id="how" className="pb-24 px-10 max-w-6xl mx-auto">
        <p className="text-[10px] tracking-[5px] uppercase mb-3" style={{ fontFamily: "'Share Tech Mono', monospace", color: '#ff2d78' }}>
        
        </p>
        <h2 className="text-4xl md:text-5xl font-black leading-tight mb-16" style={{ fontFamily: "'Orbitron', monospace" }}>
          เริ่มต้นใน<br />
          <span style={{ color: '#00f5ff', textShadow: '0 0 30px rgba(0,245,255,0.4)' }}>4 ขั้นตอน</span>
        </h2>
        <div className="grid md:grid-cols-4 gap-0.5">
          {HOW_STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="relative p-9 overflow-hidden"
              style={{ background: 'rgba(0,10,30,0.85)', border: '1px solid rgba(0,245,255,0.06)' }}
            >
              <div
                className="w-12 h-12 flex items-center justify-center text-xl mb-5"
                style={{ border: '1px solid rgba(0,245,255,0.2)', background: 'rgba(0,245,255,0.06)', clipPath: 'polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%)' }}
              >
                {step.icon}
              </div>
              <h4 className="text-sm font-bold tracking-[2px] uppercase mb-2.5" style={{ fontFamily: "'Orbitron', monospace", color: '#e8f4ff' }}>
                {step.title}
              </h4>
              <p className="text-sm font-light leading-relaxed" style={{ fontFamily: "'Rajdhani', sans-serif", color: 'rgba(200,220,255,0.5)' }}>
                {step.desc}
              </p>
              <div className="absolute bottom-3 right-4 text-6xl font-black" style={{ fontFamily: "'Orbitron', monospace", color: 'rgba(0,245,255,0.05)', lineHeight: 1 }}>
                {step.num}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── PRICING ────────────────────────────────────── */}
      <section id="pricing" className="pb-24 px-10 max-w-6xl mx-auto">
        <p className="text-[10px] tracking-[5px] uppercase mb-3" style={{ fontFamily: "'Share Tech Mono', monospace", color: '#ff2d78' }}>

        </p>
        <h2 className="text-4xl md:text-5xl font-black leading-tight mb-16" style={{ fontFamily: "'Orbitron', monospace" }}>
          เลือกแผน<br />
          <span style={{ color: '#00f5ff', textShadow: '0 0 30px rgba(0,245,255,0.4)' }}>ที่ใช่สำหรับคุณ</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-0.5">
          {PLANS.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ──────────────────────────────────── */}
      <section className="px-10 pb-24 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-2xl w-full text-center px-16 py-20 overflow-hidden"
          style={{ background: 'rgba(0,10,30,0.85)', border: '1px solid rgba(0,245,255,0.2)' }}
        >
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #00f5ff, #ff2d78, transparent)' }} />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #bf00ff, #00f5ff, transparent)' }} />

          <h2 className="text-4xl md:text-5xl font-black leading-tight mb-4" style={{ fontFamily: "'Orbitron', monospace" }}>
            พร้อมสร้าง<br />
            <span style={{ color: '#00f5ff', textShadow: '0 0 30px rgba(0,245,255,0.5)' }}>Gaming Identity</span><br />
            ของคุณแล้วหรือยัง?
          </h2>
          <p className="text-base font-light tracking-wide mb-10" style={{ fontFamily: "'Rajdhani', sans-serif", color: 'rgba(200,220,255,0.5)' }}>
            ไม่ต้องรู้โค้ด ไม่ต้องมีประสบการณ์ เริ่มได้เลย
          </p>
          {/* "Create Free Site" → ไป how (4 ขั้นตอน) */}
          <CyberButton variant="primary" onClick={() => scrollTo('how')}>
            Create Free Site →
          </CyberButton>
        </motion.div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────── */}
      <footer
        className="flex justify-between items-center px-10 py-10"
        style={{ borderTop: '1px solid rgba(0,245,255,0.08)' }}
      >
        <span className="text-[11px] tracking-[2px] uppercase" style={{ fontFamily: "'Share Tech Mono', monospace", color: 'rgba(200,220,255,0.4)' }}>
          © 2026 Dobby.xyz — All rights reserved
        </span>
        <div className="flex gap-6">
          {['Privacy', 'Terms', 'Support', 'Discord'].map(label => (
            <a
              key={label}
              href="#"
              className="text-[10px] tracking-[2px] uppercase transition-colors hover:text-cyan-400"
              style={{ fontFamily: "'Share Tech Mono', monospace", color: 'rgba(0,245,255,0.3)', textDecoration: 'none' }}
            >
              {label}
            </a>
          ))}
        </div>
      </footer>

    </main>
  )
}
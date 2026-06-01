import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Activity, Shield, Coins, FileText, ArrowRight, ChevronDown,
  Zap, Lock, Globe, Users, CheckCircle, ExternalLink, Menu, X
} from 'lucide-react'

// ─── Animated Counter ───────────────────────────────────────────────────────
function Counter({ to, suffix = '', duration = 2 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        let start = null
        const step = ts => {
          if (!start) start = ts
          const p = Math.min((ts - start) / (duration * 1000), 1)
          const ease = 1 - Math.pow(1 - p, 3)
          setVal(Math.floor(ease * to))
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [to, duration])

  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>
}

// ─── Particle Canvas ─────────────────────────────────────────────────────────
function ParticleField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H, particles, animId

    const resize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }

    const init = () => {
      resize()
      particles = Array.from({ length: 60 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.1,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(153,255,0,${p.alpha})`
        ctx.fill()
      })

      // connect nearby
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(153,255,0,${0.06 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }

    init()
    draw()
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
}

// ─── Glowing orb ─────────────────────────────────────────────────────────────
const GlowOrb = ({ size, x, y, opacity = 0.12, color = '153,255,0' }) => (
  <div
    className="absolute rounded-full pointer-events-none"
    style={{
      width: size, height: size,
      left: x, top: y,
      background: `radial-gradient(circle, rgba(${color},${opacity}) 0%, transparent 70%)`,
      transform: 'translate(-50%, -50%)',
      filter: 'blur(1px)',
    }}
  />
)

// ─── Feature Card ─────────────────────────────────────────────────────────────
function FeatureCard({ icon: Icon, title, desc, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -4, borderColor: 'rgba(153,255,0,0.35)' }}
      className="relative p-6 rounded-2xl group cursor-default transition-colors duration-300"
      style={{
        background: 'rgba(20,20,20,0.7)',
        border: '1px solid rgba(153,255,0,0.1)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(153,255,0,0.05) 0%, transparent 70%)' }} />
      <div className="w-12 h-12 rounded-xl bg-acid/10 border border-acid/20 flex items-center justify-center mb-4 group-hover:border-acid/40 transition-colors">
        <Icon size={22} className="text-acid" />
      </div>
      <h3 className="font-display font-bold text-white text-lg mb-2">{title}</h3>
      <p className="text-gray-muted text-sm leading-relaxed">{desc}</p>
    </motion.div>
  )
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatItem({ value, suffix, label, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="text-center"
    >
      <div className="text-4xl lg:text-5xl font-display font-bold text-acid mb-1">
        <Counter to={value} suffix={suffix} />
      </div>
      <div className="text-gray-muted text-sm font-mono uppercase tracking-widest">{label}</div>
    </motion.div>
  )
}

// ─── Timeline Step ────────────────────────────────────────────────────────────
function TimelineStep({ step, title, desc, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="flex gap-5"
    >
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-acid/10 border border-acid/30 flex items-center justify-center text-acid font-mono font-bold text-sm flex-shrink-0">
          {step}
        </div>
        {step < 4 && <div className="w-px flex-1 bg-gradient-to-b from-acid/20 to-transparent mt-2" />}
      </div>
      <div className="pb-8">
        <h4 className="font-display font-bold text-white mb-1">{title}</h4>
        <p className="text-gray-muted text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  )
}

// ─── Main Landing ─────────────────────────────────────────────────────────────
export default function Landing() {
  const navigate = useNavigate()
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 600], [0, -80])
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const enterApp = () => navigate('/dashboard')

  const navLinks = [
    { label: 'Fitur', href: '#features' },
    { label: 'Cara Kerja', href: '#how-it-works' },
    { label: 'Statistik', href: '#stats' },
    { label: 'Ekosistem', href: '#ecosystem' },
  ]

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-dark text-white overflow-x-hidden" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>

      {/* ── Navbar ── */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(13,13,13,0.95)' : 'transparent',
          borderBottom: scrolled ? '1px solid rgba(153,255,0,0.08)' : '1px solid transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 rounded-lg bg-acid/10 border border-acid/20 flex items-center justify-center"
            >
              <Activity size={16} className="text-acid" />
            </motion.div>
            <span className="font-display font-bold text-white tracking-wide">MEDIS</span>
            <span className="font-mono text-acid text-xs">DAPP</span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className="text-gray-muted hover:text-white text-sm transition-colors duration-200 font-sans"
              >
                {label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <motion.button
              onClick={enterApp}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hidden md:flex items-center gap-2 px-5 py-2 rounded-lg bg-acid text-dark font-semibold text-sm transition-all"
              style={{ boxShadow: '0 0 20px rgba(153,255,0,0.25)' }}
            >
              Masuk ke App <ArrowRight size={14} />
            </motion.button>
            <button
              className="md:hidden text-gray-muted hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
              style={{ background: 'rgba(13,13,13,0.98)', borderBottom: '1px solid rgba(153,255,0,0.08)' }}
            >
              <div className="px-6 py-4 space-y-3">
                {navLinks.map(({ label, href }) => (
                  <button key={href} onClick={() => scrollTo(href)} className="block text-gray-muted hover:text-white text-sm w-full text-left py-1">
                    {label}
                  </button>
                ))}
                <button onClick={enterApp} className="w-full mt-2 px-5 py-2.5 rounded-lg bg-acid text-dark font-semibold text-sm">
                  Masuk ke App
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 hex-bg" />
        <ParticleField />
        <GlowOrb size={600} x="50%" y="40%" opacity={0.08} />
        <GlowOrb size={300} x="20%" y="70%" opacity={0.06} />
        <GlowOrb size={250} x="80%" y="25%" opacity={0.05} />

        {/* Scan line */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '100vh'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear', repeatDelay: 4 }}
            className="w-full h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(153,255,0,0.15), transparent)' }}
          />
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{ background: 'rgba(153,255,0,0.06)', border: '1px solid rgba(153,255,0,0.2)' }}
          >
            <div className="w-2 h-2 rounded-full bg-acid pulse-dot" />
            <span className="text-acid font-mono text-xs tracking-widest">BLOCKCHAIN MEDICAL ECOSYSTEM</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-display font-bold leading-none mb-6"
            style={{ fontSize: 'clamp(2.8rem, 8vw, 6rem)' }}
          >
            <span className="text-white">Rekam Medis</span>
            <br />
            <span className="text-acid" style={{ textShadow: '0 0 40px rgba(153,255,0,0.4)' }}>Terdesentralisasi</span>
            <br />
            <span className="text-white">& Aman</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-gray-muted text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Ekosistem medis berbasis blockchain yang menghubungkan Rumah Sakit, Pasien, dan Asuransi
            melalui smart contract yang transparan dan tidak bisa dimanipulasi.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              onClick={enterApp}
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(153,255,0,0.4)' }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 px-8 py-4 rounded-xl bg-acid text-dark font-display font-bold text-base transition-all"
              style={{ boxShadow: '0 0 25px rgba(153,255,0,0.3)' }}
            >
              Mulai Sekarang <ArrowRight size={18} />
            </motion.button>
            <motion.button
              onClick={() => scrollTo('#features')}
              whileHover={{ scale: 1.03, borderColor: 'rgba(153,255,0,0.5)' }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 px-8 py-4 rounded-xl text-acid font-semibold text-base transition-all"
              style={{ border: '1px solid rgba(153,255,0,0.25)', background: 'rgba(153,255,0,0.04)' }}
            >
              Pelajari Lebih Lanjut
            </motion.button>
          </motion.div>

          {/* Trust row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center justify-center gap-6 mt-12 text-xs text-gray-muted"
          >
            {[
              { icon: Shield, text: 'End-to-End Encrypted' },
              { icon: CheckCircle, text: 'On-Chain Verified' },
              { icon: Lock, text: 'Immutable Records' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5">
                <Icon size={12} className="text-acid" />
                <span>{text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-gray-muted text-xs font-mono">SCROLL</span>
          <ChevronDown size={16} className="text-acid" />
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <section id="stats" className="py-20 relative">
        <div className="absolute inset-0" style={{ background: 'rgba(153,255,0,0.02)' }} />
        <div className="max-w-5xl mx-auto px-6">
          <div
            className="rounded-3xl p-12"
            style={{ background: 'rgba(20,20,20,0.8)', border: '1px solid rgba(153,255,0,0.1)', backdropFilter: 'blur(12px)' }}
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <StatItem value={18924} suffix="+" label="Blocks Mined" delay={0} />
              <StatItem value={1247} suffix="" label="Transaksi Aktif" delay={0.1} />
              <StatItem value={34} suffix="" label="Rekam Medis" delay={0.2} />
              <StatItem value={99} suffix=".9%" label="Uptime" delay={0.3} />
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
              style={{ background: 'rgba(153,255,0,0.06)', border: '1px solid rgba(153,255,0,0.15)' }}>
              <Zap size={12} className="text-acid" />
              <span className="text-acid font-mono text-xs tracking-widest">FITUR UTAMA</span>
            </div>
            <h2 className="font-display font-bold text-white text-4xl lg:text-5xl mb-4">
              Dibangun untuk <span className="text-acid">Kepercayaan</span>
            </h2>
            <p className="text-gray-muted max-w-xl mx-auto leading-relaxed">
              Setiap fitur dirancang dengan mempertimbangkan keamanan, transparansi, dan efisiensi ekosistem medis modern.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            <FeatureCard icon={Shield} title="Enkripsi End-to-End" desc="Rekam medis dienkripsi dengan kriptografi tingkat militer sebelum disimpan di blockchain yang tidak bisa dimanipulasi." delay={0} />
            <FeatureCard icon={Coins} title="MED Token" desc="Sistem pembayaran terdesentralisasi menggunakan koin MED untuk transaksi antar Rumah Sakit, Pasien, dan Asuransi." delay={0.08} />
            <FeatureCard icon={FileText} title="Smart Contract" desc="Otomasi alur kerja — dari klaim asuransi hingga pembayaran dokter — tanpa perlu pihak ketiga yang terpusat." delay={0.16} />
            <FeatureCard icon={Globe} title="Interoperabilitas" desc="Terhubung lintas Rumah Sakit, Klinik, dan Apotik dalam satu ekosistem data yang unified dan real-time." delay={0.24} />
            <FeatureCard icon={Lock} title="Zero-Knowledge Proof" desc="Verifikasi identitas pasien tanpa mengekspos data sensitif. Privacy-first by design." delay={0.32} />
            <FeatureCard icon={Users} title="Multi-Stakeholder" desc="Platform tunggal untuk Dokter, Pasien, Admin RS, dan Perusahaan Asuransi dengan role-based access control." delay={0.40} />
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24 px-6 relative">
        <div className="absolute inset-y-0 left-0 right-0" style={{ background: 'linear-gradient(180deg, transparent, rgba(153,255,0,0.02), transparent)' }} />
        <div className="max-w-6xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: steps */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-10"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
                  style={{ background: 'rgba(153,255,0,0.06)', border: '1px solid rgba(153,255,0,0.15)' }}>
                  <Activity size={12} className="text-acid" />
                  <span className="text-acid font-mono text-xs tracking-widest">CARA KERJA</span>
                </div>
                <h2 className="font-display font-bold text-white text-4xl mb-4">
                  Mulai dalam <span className="text-acid">4 Langkah</span>
                </h2>
                <p className="text-gray-muted leading-relaxed">
                  Dari koneksi wallet hingga pengelolaan rekam medis — prosesnya sederhana dan terdesentralisasi.
                </p>
              </motion.div>

              <div className="space-y-0">
                <TimelineStep step={1} title="Hubungkan Wallet" desc="Connect MetaMask atau wallet Web3 Anda. Demo mode tersedia tanpa wallet fisik." delay={0} />
                <TimelineStep step={2} title="Verifikasi Identitas" desc="Identitas diverifikasi on-chain menggunakan zero-knowledge proof tanpa mengekspos data pribadi." delay={0.1} />
                <TimelineStep step={3} title="Akses Ekosistem" desc="Kelola rekam medis, lakukan transaksi MED Token, dan kelola smart contract asuransi." delay={0.2} />
                <TimelineStep step={4} title="Audit Trail Otomatis" desc="Setiap aksi terekam immutably di blockchain — transparansi penuh tanpa manipulasi." delay={0.3} />
              </div>
            </div>

            {/* Right: mock terminal */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl overflow-hidden"
              style={{ background: '#0D0D0D', border: '1px solid rgba(153,255,0,0.15)' }}
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid rgba(153,255,0,0.08)', background: 'rgba(153,255,0,0.03)' }}>
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-acid/60" />
                <span className="ml-2 font-mono text-xs text-gray-muted">medis-dapp ~ blockchain</span>
              </div>
              {/* Terminal body */}
              <div className="p-6 font-mono text-sm space-y-3">
                {[
                  { prefix: '$ ', text: 'connect-wallet --network medchain', color: 'text-gray-light' },
                  { prefix: '✓ ', text: 'Wallet connected: 0xAbCd...1234', color: 'text-acid' },
                  { prefix: '$ ', text: 'med-token balance', color: 'text-gray-light' },
                  { prefix: '→ ', text: '1,250.75 MED (≈ $2,501.50)', color: 'text-white' },
                  { prefix: '$ ', text: 'get-record --patient PAT-001', color: 'text-gray-light' },
                  { prefix: '✓ ', text: 'Fetching encrypted record...', color: 'text-acid' },
                  { prefix: '✓ ', text: 'Decrypting with private key...', color: 'text-acid' },
                  { prefix: '→ ', text: 'Name: Budi Santoso | Block #18,924,501', color: 'text-white' },
                  { prefix: '$ ', text: 'verify-signature', color: 'text-gray-light' },
                  { prefix: '✓ ', text: 'Blockchain verified ✔', color: 'text-acid' },
                ].map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                    className={`${line.color} flex gap-2`}
                  >
                    <span className="text-gray-muted select-none">{line.prefix}</span>
                    <span>{line.text}</span>
                  </motion.div>
                ))}
                {/* Blinking cursor */}
                <div className="flex items-center gap-2 text-gray-muted">
                  <span>$</span>
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="w-2 h-4 bg-acid inline-block"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── ECOSYSTEM ── */}
      <section id="ecosystem" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
              style={{ background: 'rgba(153,255,0,0.06)', border: '1px solid rgba(153,255,0,0.15)' }}>
              <Globe size={12} className="text-acid" />
              <span className="text-acid font-mono text-xs tracking-widest">EKOSISTEM</span>
            </div>
            <h2 className="font-display font-bold text-white text-4xl lg:text-5xl mb-4">
              Satu Platform, <span className="text-acid">Semua Pihak</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Users, label: 'Pasien', desc: 'Kontrol penuh atas data medis pribadi', color: 'acid' },
              { icon: Activity, label: 'Dokter', desc: 'Akses rekam medis pasien secara real-time', color: 'blue' },
              { icon: Shield, label: 'Rumah Sakit', desc: 'Manajemen data terpusat dan aman', color: 'purple' },
              { icon: Coins, label: 'Asuransi', desc: 'Klaim otomatis via smart contract', color: 'orange' },
            ].map(({ icon: Icon, label, desc, color }, i) => {
              const colorMap = {
                acid: { bg: 'rgba(153,255,0,0.08)', border: 'rgba(153,255,0,0.2)', text: '#99FF00' },
                blue: { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)', text: '#60A5FA' },
                purple: { bg: 'rgba(168,85,247,0.08)', border: 'rgba(168,85,247,0.2)', text: '#C084FC' },
                orange: { bg: 'rgba(249,115,22,0.08)', border: 'rgba(249,115,22,0.2)', text: '#FB923C' },
              }
              const c = colorMap[color]
              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-2xl text-center transition-all cursor-default"
                  style={{ background: 'rgba(20,20,20,0.7)', border: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
                    <Icon size={24} style={{ color: c.text }} />
                  </div>
                  <h4 className="font-display font-bold text-white text-lg mb-1">{label}</h4>
                  <p className="text-gray-muted text-sm">{desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative text-center rounded-3xl p-16 overflow-hidden"
            style={{ background: 'rgba(20,20,20,0.8)', border: '1px solid rgba(153,255,0,0.2)', backdropFilter: 'blur(12px)' }}
          >
            <GlowOrb size={500} x="50%" y="50%" opacity={0.1} />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
                style={{ background: 'rgba(153,255,0,0.06)', border: '1px solid rgba(153,255,0,0.2)' }}>
                <div className="w-2 h-2 rounded-full bg-acid pulse-dot" />
                <span className="text-acid font-mono text-xs">LIVE ON MEDCHAIN TESTNET</span>
              </div>
              <h2 className="font-display font-bold text-white text-4xl lg:text-5xl mb-4">
                Siap Memulai?
              </h2>
              <p className="text-gray-muted max-w-lg mx-auto mb-8 leading-relaxed">
                Bergabung dengan ekosistem medis masa depan. Demo mode tersedia — tidak perlu MetaMask untuk mencoba.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.button
                  onClick={enterApp}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(153,255,0,0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-3 px-10 py-4 rounded-xl bg-acid text-dark font-display font-bold text-lg transition-all"
                  style={{ boxShadow: '0 0 30px rgba(153,255,0,0.3)' }}
                >
                  Masuk ke Dashboard <ArrowRight size={20} />
                </motion.button>
                <motion.a
                  href="#features"
                  onClick={e => { e.preventDefault(); scrollTo('#features') }}
                  whileHover={{ scale: 1.03 }}
                  className="flex items-center gap-2 text-gray-muted hover:text-white text-sm transition-colors"
                >
                  <ExternalLink size={14} /> Lihat dokumentasi
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 px-6" style={{ borderTop: '1px solid rgba(153,255,0,0.06)' }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-acid/10 border border-acid/20 flex items-center justify-center">
              <Activity size={13} className="text-acid" />
            </div>
            <span className="font-display font-bold text-white text-sm">MEDIS-DAPP</span>
          </div>
          <div className="text-gray-muted text-xs font-mono">
            Block #18,924,501 · MedChain Testnet · © 2024 MEDIS-DAPP
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-acid pulse-dot" />
            <span className="text-acid text-xs font-mono">Network Active</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

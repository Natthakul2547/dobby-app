'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '../lib/supabase'

export default function LoginPage() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')

  const handleLogin = async () => {
    if (!email || !password) return
    setLoading(true)
    setError('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      window.location.href = '/dashboard'
    }
  }

  return (
    <main
      className="min-h-screen flex items-center justify-center overflow-hidden text-white"
      style={{ background: '#030510' }}
    >

      {/* ── Background grid ── */}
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

      {/* ── Scanlines ── */}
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

      {/* ── Ambient glows ── */}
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

      {/* ── Login card ── */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative w-full max-w-md mx-4"
        style={{
          background: 'rgba(0,10,30,0.85)',
          border: '1px solid rgba(0,245,255,0.2)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #00f5ff, #bf00ff, transparent)' }}
        />
        {/* Bottom accent line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #ff2d78, #00f5ff, transparent)' }}
        />
        {/* Corner cuts */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-cyan-400" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-cyan-400" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-pink-500" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-pink-500" />

        <div className="px-10 py-12">

          {/* Logo */}
          <div className="text-center mb-10">
            <motion.a
              href="/"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-black tracking-[3px] cursor-pointer"
              style={{ fontFamily: "'Orbitron', monospace", color: '#00f5ff', textShadow: '0 0 20px #00f5ff', textDecoration: 'none' }}
            >
              DOBBY<span style={{ color: '#ff2d78', textShadow: '0 0 20px #ff2d78' }}>.XYZ</span>
            </motion.a>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-3 text-[10px] tracking-[5px] uppercase"
              style={{ fontFamily: "'Share Tech Mono', monospace", color: 'rgba(0,245,255,0.5)' }}
            >
              
            </motion.p>
          </div>

          {/* Fields */}
          <div className="flex flex-col gap-4">

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label
                className="block text-[10px] tracking-[3px] uppercase mb-2"
                style={{ fontFamily: "'Share Tech Mono', monospace", color: 'rgba(0,245,255,0.6)' }}
              >
                
              </label>
              <div
                className="flex items-center border px-4 py-3 transition-all duration-300 focus-within:shadow-[0_0_20px_rgba(0,245,255,0.2)]"
                style={{
                  background: 'rgba(0,245,255,0.03)',
                  borderColor: 'rgba(0,245,255,0.2)',
                  clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
                }}
              >
                <span className="mr-3 text-cyan-400/40 text-sm select-none" style={{ fontFamily: "'Share Tech Mono', monospace" }}>@</span>
                <input
                  type="email"
                  placeholder="user@domain.xyz"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  className="flex-1 bg-transparent border-none outline-none text-sm text-cyan-300 placeholder-cyan-400/20"
                  style={{ fontFamily: "'Share Tech Mono', monospace", letterSpacing: 1 }}
                />
              </div>
            </motion.div>

            {/* Password */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <label
                className="block text-[10px] tracking-[3px] uppercase mb-2"
                style={{ fontFamily: "'Share Tech Mono', monospace", color: 'rgba(0,245,255,0.6)' }}
              >
               
              </label>
              <div
                className="flex items-center border px-4 py-3 transition-all duration-300 focus-within:shadow-[0_0_20px_rgba(0,245,255,0.2)]"
                style={{
                  background: 'rgba(0,245,255,0.03)',
                  borderColor: 'rgba(0,245,255,0.2)',
                  clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
                }}
              >
                <span className="mr-3 text-cyan-400/40 text-sm select-none" style={{ fontFamily: "'Share Tech Mono', monospace" }}>▪▪</span>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  className="flex-1 bg-transparent border-none outline-none text-sm text-cyan-300 placeholder-cyan-400/20"
                  style={{ fontFamily: "'Share Tech Mono', monospace", letterSpacing: 2 }}
                />
              </div>
            </motion.div>

            {/* Error message */}
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[11px] tracking-widest text-center"
                style={{ fontFamily: "'Share Tech Mono', monospace", color: '#ff2d78' }}
              >
                ✗ {error}
              </motion.p>
            )}

            {/* Login button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(0,245,255,0.4)' }}
                whileTap={{ scale: 0.97 }}
                onClick={handleLogin}
                disabled={loading}
                className="w-full py-4 font-bold tracking-[4px] uppercase transition-all duration-300 relative overflow-hidden"
                style={{
                  fontFamily: "'Orbitron', monospace",
                  fontSize: 12,
                  background: loading
                    ? 'rgba(0,245,255,0.3)'
                    : 'linear-gradient(135deg, #00f5ff, #bf00ff)',
                  color: '#030510',
                  clipPath: 'polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)',
                  border: 'none',
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >
                      ▸▸▸
                    </motion.span>
                    Authenticating...
                  </span>
                ) : (
                  'Access System →'
                )}
              </motion.button>
            </motion.div>

            {/* Divider */}
            <div className="flex items-center gap-3 my-1">
              <div className="flex-1 h-px" style={{ background: 'rgba(0,245,255,0.1)' }} />
              <span className="text-[10px] tracking-[2px]" style={{ fontFamily: "'Share Tech Mono', monospace", color: 'rgba(0,245,255,0.3)' }}>
                OR
              </span>
              <div className="flex-1 h-px" style={{ background: 'rgba(0,245,255,0.1)' }} />
            </div>

            {/* Register link */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-center text-[11px] tracking-[2px]"
              style={{ fontFamily: "'Share Tech Mono', monospace", color: 'rgba(200,220,255,0.4)' }}
            >
              ยังไม่มีบัญชี?{' '}
              <a
                href="/register"
                className="transition-colors hover:text-cyan-400"
                style={{ color: '#00f5ff', textDecoration: 'none' }}
              >
                Register →
              </a>
            </motion.p>

          </div>
        </div>
      </motion.div>

    </main>
  )
}
import React from 'react'
import { motion } from 'framer-motion'

export const Card = ({ children, className = '', hover = false, glow = false, onClick }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -2, borderColor: 'rgba(153,255,0,0.25)' } : {}}
      onClick={onClick}
      className={`
        glass-card rounded-xl p-5 transition-all duration-300
        ${hover ? 'cursor-pointer' : ''}
        ${glow ? 'shadow-acid' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}

export const StatCard = ({ label, value, sub, icon: Icon, trend, color = 'acid' }) => {
  const colorMap = {
    acid: 'text-acid',
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    orange: 'text-orange-400',
    red: 'text-red-400',
  }
  return (
    <Card hover className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20 pointer-events-none" />
      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <span className="text-gray-muted text-xs font-mono uppercase tracking-widest">{label}</span>
          {Icon && (
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-acid/5 ${colorMap[color]}`}>
              <Icon size={16} />
            </div>
          )}
        </div>
        <div className={`text-2xl font-display font-bold ${colorMap[color]} mb-1`}>{value}</div>
        {sub && <div className="text-gray-muted text-xs">{sub}</div>}
        {trend !== undefined && (
          <div className={`text-xs mt-2 ${trend >= 0 ? 'text-acid' : 'text-red-400'}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% vs last month
          </div>
        )}
      </div>
    </Card>
  )
}

export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="glass-card rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
        style={{ border: '1px solid rgba(153,255,0,0.2)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-white font-display font-bold text-lg">{title}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-muted hover:text-white transition-all"
          >✕</button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  )
}

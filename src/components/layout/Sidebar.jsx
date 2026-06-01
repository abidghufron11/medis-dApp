import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, FileText, Activity, Coins, Shield, Settings, ChevronRight } from 'lucide-react'
import { useWeb3 } from '../../context/Web3Context'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/records', label: 'Patient Records', icon: FileText },
  { to: '/transactions', label: 'Transactions', icon: Activity },
  { to: '/med-token', label: 'MED Token', icon: Coins },
  { to: '/smart-contracts', label: 'Smart Contracts', icon: Shield },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export const Sidebar = () => {
  const { isConnected } = useWeb3()

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-56 z-30 flex flex-col" style={{ background: 'rgba(13,13,13,0.95)', borderRight: '1px solid rgba(153,255,0,0.06)' }}>
      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        <div className="text-gray-muted text-xs font-mono uppercase tracking-widest px-3 py-2 mt-2">Navigation</div>
        {navItems.map(({ to, label, icon: Icon, exact }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group relative
              ${isActive
                ? 'text-dark bg-acid font-semibold'
                : 'text-gray-muted hover:text-white hover:bg-white/4'}
            `}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-acid rounded-xl"
                    style={{ zIndex: -1 }}
                  />
                )}
                <Icon size={16} className={isActive ? 'text-dark' : 'group-hover:text-acid transition-colors'} />
                <span className="flex-1 font-sans">{label}</span>
                {isActive && <ChevronRight size={12} className="text-dark/50" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Blockchain status */}
      <div className="p-3 m-3 rounded-xl" style={{ background: 'rgba(153,255,0,0.04)', border: '1px solid rgba(153,255,0,0.08)' }}>
        <div className="flex items-center gap-2 mb-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-acid pulse-dot' : 'bg-gray-muted'}`} />
          <span className="text-xs font-mono text-gray-muted">BLOCKCHAIN</span>
        </div>
        <div className={`text-xs font-semibold ${isConnected ? 'text-acid' : 'text-gray-muted'}`}>
          {isConnected ? 'Connected' : 'Not Connected'}
        </div>
        <div className="text-xs text-gray-muted mt-0.5">Block #18,924,501</div>
      </div>
    </aside>
  )
}

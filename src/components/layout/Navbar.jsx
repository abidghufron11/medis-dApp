import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useWeb3 } from '../../context/Web3Context'
import { Button } from '../ui/Button'
import { Activity, Copy, LogOut, Wifi, WifiOff } from 'lucide-react'

export const Navbar = () => {
  const { isConnected, shortAddress, medBalance, balance, network, connectWallet, disconnectWallet, isConnecting } = useWeb3()
  const [showDropdown, setShowDropdown] = useState(false)
  const [copied, setCopied] = useState(false)
  const navigate = useNavigate()

  const copyAddress = () => {
    navigator.clipboard.writeText(shortAddress || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 h-16" style={{ background: 'rgba(13,13,13,0.92)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(153,255,0,0.08)' }}>
      <div className="h-full flex items-center justify-between px-6">
        {/* Logo */}
          <button onClick={() => navigate('/')} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-8 h-8 rounded-lg bg-acid/10 flex items-center justify-center border border-acid/20"
          >
            <Activity size={16} className="text-acid" />
          </motion.div>
          <div>
            <span className="font-display font-bold text-white text-sm tracking-wide">MEDIS</span>
            <span className="font-mono text-acid text-xs ml-1">DAPP</span>
          </div>
        </button>

        {/* Network badge */}
        {isConnected && network && (
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: 'rgba(153,255,0,0.05)', border: '1px solid rgba(153,255,0,0.12)' }}>
            <div className="w-2 h-2 rounded-full bg-acid pulse-dot" />
            <span className="text-acid text-xs font-mono">{network.name}</span>
          </div>
        )}

        {/* Wallet */}
        <div className="relative">
          {!isConnected ? (
            <Button onClick={connectWallet} loading={isConnecting} size="sm">
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </Button>
          ) : (
            <div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-3 px-4 py-2 rounded-xl transition-all"
                style={{ background: 'rgba(153,255,0,0.06)', border: '1px solid rgba(153,255,0,0.18)' }}
              >
                <div className="w-2 h-2 rounded-full bg-acid pulse-dot" />
                <div className="text-left">
                  <div className="text-acid text-xs font-mono leading-none">{shortAddress}</div>
                  <div className="text-gray-muted text-xs mt-0.5">{medBalance} MED</div>
                </div>
                <div className="text-gray-muted text-xs">▾</div>
              </motion.button>

              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-64 rounded-xl p-2 z-50"
                    style={{ background: '#1A1A1A', border: '1px solid rgba(153,255,0,0.15)' }}
                  >
                    <div className="px-3 py-2 mb-1">
                      <div className="text-gray-muted text-xs">MED Balance</div>
                      <div className="text-acid font-display font-bold text-lg">{medBalance} MED</div>
                      <div className="text-gray-muted text-xs">{balance} ETH</div>
                    </div>
                    <div className="border-t border-white/5 my-1" />
                    <button onClick={copyAddress} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-light hover:text-white hover:bg-white/5 transition-all text-sm">
                      <Copy size={14} />
                      {copied ? 'Copied!' : 'Copy Address'}
                    </button>
                    <button onClick={() => { disconnectWallet(); setShowDropdown(false) }} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-400 hover:bg-red-400/5 transition-all text-sm">
                      <LogOut size={14} />
                      Disconnect
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Click outside */}
      {showDropdown && <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />}
    </nav>
  )
}

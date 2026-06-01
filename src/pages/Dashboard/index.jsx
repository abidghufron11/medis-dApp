import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWeb3 } from '../../context/Web3Context'
import { StatCard, Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Activity, Users, FileText, Coins, Shield, ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, AlertCircle, Zap } from 'lucide-react'
import { formatDate, shortHash, genTxHash } from '../../utils/formatters'

// Demo data
const recentTransactions = [
  { id: 1, type: 'Payment', from: '0xAbCd...1234', to: '0xRST...9876', amount: '50.00', token: 'MED', status: 'completed', time: '2 min ago', hash: genTxHash() },
  { id: 2, type: 'Record Add', from: '0xDoc1...5678', to: 'Blockchain', amount: '0.5', token: 'MED', status: 'completed', time: '18 min ago', hash: genTxHash() },
  { id: 3, type: 'Insurance', from: '0xIns...4321', to: '0xPat...7890', amount: '200.00', token: 'MED', status: 'pending', time: '1 hr ago', hash: genTxHash() },
  { id: 4, type: 'Payment', from: '0xPat...2468', to: '0xHos...1357', amount: '125.00', token: 'MED', status: 'processing', time: '3 hr ago', hash: genTxHash() },
  { id: 5, type: 'Record Add', from: '0xDoc2...9999', to: 'Blockchain', amount: '0.5', token: 'MED', status: 'completed', time: '5 hr ago', hash: genTxHash() },
]

const blockchainActivity = [
  { label: 'Block Height', value: '18,924,501', icon: Shield },
  { label: 'Gas Price', value: '28 Gwei', icon: Zap },
  { label: 'Avg Block Time', value: '12.4s', icon: Clock },
  { label: 'Network TPS', value: '847', icon: Activity },
]

const statusStyle = {
  completed: { dot: 'bg-acid', text: 'text-acid', bg: 'bg-acid/10' },
  pending: { dot: 'bg-yellow-400', text: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  processing: { dot: 'bg-blue-400', text: 'text-blue-400', bg: 'bg-blue-400/10' },
  failed: { dot: 'bg-red-400', text: 'text-red-400', bg: 'bg-red-400/10' },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } }
}
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } }
}

// Mini bar chart data
const weeklyData = [45, 72, 38, 89, 61, 94, 78]
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function Dashboard() {
  const { isConnected, connectWallet, isConnecting, account, medBalance } = useWeb3()
  const [liveBlock, setLiveBlock] = useState(18924501)
  const [txCount, setTxCount] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setLiveBlock(b => b + 1), 12400)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (isConnected) {
      let i = 0
      const t = setInterval(() => { if (i < 1247) { setTxCount(c => Math.min(c + 23, 1247)); i += 23 } else clearInterval(t) }, 30)
      return () => clearInterval(t)
    }
  }, [isConnected])

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center w-full">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-8"
        >
          <div className="w-24 h-24 rounded-3xl bg-acid/10 border border-acid/20 flex items-center justify-center mx-auto mb-6 shadow-acid">
            <Activity size={40} className="text-acid" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">MEDIS-DAPP</h1>
          <p className="text-gray-muted text-sm max-w-md">
            Ekosistem medis berbasis blockchain. Hubungkan wallet Anda untuk mengakses rekam medis yang aman dan transaksi menggunakan koin MED.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 gap-4 mb-8 max-w-lg w-full mx-auto">
          {[
            { icon: Shield, label: 'Immutable Records', desc: 'Data tidak bisa dimanipulasi' },
            { icon: Coins, label: 'MED Token', desc: 'Pembayaran terdesentralisasi' },
            { icon: FileText, label: 'Smart Contract', desc: 'Otomasi antar pihak' },
          ].map(({ icon: Icon, label, desc }) => (
            <Card key={label} className="text-center">
              <Icon size={24} className="text-acid mx-auto mb-2" />
              <div className="text-white text-xs font-semibold">{label}</div>
              <div className="text-gray-muted text-xs mt-1">{desc}</div>
            </Card>
          ))}
        </div>

        <Button onClick={connectWallet} loading={isConnecting} size="lg">
          {isConnecting ? 'Menghubungkan...' : 'Hubungkan Wallet'}
        </Button>
        <p className="text-gray-muted text-xs mt-3">Demo mode tersedia tanpa MetaMask</p>
      </div>
    )
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Dashboard</h1>
          <p className="text-gray-muted text-sm mt-0.5">Selamat datang di MEDIS-DAPP Blockchain Ecosystem</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: 'rgba(153,255,0,0.05)', border: '1px solid rgba(153,255,0,0.15)' }}>
          <div className="w-2 h-2 rounded-full bg-acid pulse-dot" />
          <span className="text-acid text-xs font-mono">Block #{liveBlock.toLocaleString()}</span>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="MED Balance" value={`${medBalance} MED`} sub="≈ $2,501.50 USD" icon={Coins} color="acid" trend={12.4} />
        <StatCard label="Total Transaksi" value={txCount.toLocaleString()} sub="On-chain verified" icon={Activity} color="blue" trend={8.2} />
        <StatCard label="Rekam Medis" value="34" sub="Terenkripsi di blockchain" icon={FileText} color="purple" />
        <StatCard label="Pasien Terdaftar" value="12" sub="Aktif minggu ini" icon={Users} color="orange" />
      </motion.div>

      {/* Blockchain Metrics */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {blockchainActivity.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <Icon size={14} className="text-gray-muted" />
            <div>
              <div className="text-white text-sm font-mono font-semibold">{value}</div>
              <div className="text-gray-muted text-xs">{label}</div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Two-col layout */}
      <div className="grid lg:grid-cols-5 gap-5">
        {/* Transactions */}
        <motion.div variants={itemVariants} className="lg:col-span-3">
          <Card className="h-full">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-bold text-white">Transaksi Terbaru</h2>
              <span className="text-gray-muted text-xs font-mono">Live ● {recentTransactions.length} items</span>
            </div>
            <div className="space-y-2">
              {recentTransactions.map((tx, i) => {
                const s = statusStyle[tx.status] || statusStyle.pending
                return (
                  <motion.div
                    key={tx.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-3 p-3 rounded-xl transition-all hover:bg-white/3 group cursor-pointer"
                    style={{ border: '1px solid rgba(255,255,255,0.03)' }}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${s.bg} flex-shrink-0`}>
                      {tx.type === 'Payment' ? <ArrowUpRight size={14} className={s.text} /> : <FileText size={14} className={s.text} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-white text-sm font-medium">{tx.type}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${s.bg} ${s.text}`}>{tx.status}</span>
                      </div>
                      <div className="text-gray-muted text-xs font-mono truncate">{tx.from} → {tx.to}</div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-white text-sm font-mono font-semibold">{tx.amount} <span className="text-acid">{tx.token}</span></div>
                      <div className="text-gray-muted text-xs">{tx.time}</div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </Card>
        </motion.div>

        {/* Weekly chart + contract info */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-4">
          <Card>
            <h3 className="font-display font-bold text-white mb-4 text-sm">Volume Mingguan</h3>
            <div className="flex items-end gap-1.5 h-28">
              {weeklyData.map((val, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(val / 100) * 100}%` }}
                    transition={{ delay: i * 0.08, duration: 0.6, ease: 'easeOut' }}
                    className="w-full rounded-t-sm"
                    style={{
                      background: i === 5 ? '#99FF00' : 'rgba(153,255,0,0.2)',
                      boxShadow: i === 5 ? '0 0 10px rgba(153,255,0,0.3)' : 'none'
                    }}
                  />
                  <span className="text-gray-muted text-xs">{days[i]}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="font-display font-bold text-white mb-3 text-sm">Smart Contracts</h3>
            <div className="space-y-2">
              {[
                { name: 'MedToken (MED)', status: 'Active', color: 'acid' },
                { name: 'MedicalRecords', status: 'Active', color: 'acid' },
                { name: 'Insurance SC', status: 'Pending', color: 'yellow' },
              ].map(({ name, status, color }) => (
                <div key={name} className="flex items-center justify-between py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span className="text-gray-light text-sm">{name}</span>
                  <span className={`text-xs font-mono ${color === 'acid' ? 'text-acid' : 'text-yellow-400'}`}>{status}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-acid/10 flex items-center justify-center">
                <CheckCircle size={20} className="text-acid" />
              </div>
              <div>
                <div className="text-white text-sm font-semibold">Blockchain Verified</div>
                <div className="text-gray-muted text-xs">Semua rekam medis terverifikasi</div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}

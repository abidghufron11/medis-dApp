import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Web3Provider } from './context/Web3Context'
import { Navbar } from './components/layout/Navbar'
import { Sidebar } from './components/layout/Sidebar'
import Dashboard from './pages/Dashboard'
import PatientRecords from './pages/PatientRecords'
import Landing from './pages/Landing'

const Placeholder = ({ title, desc }) => (
  <div className="flex flex-col items-center justify-center min-h-[70vh] text-center w-full">
    <div className="text-4xl mb-4 text-acid font-mono">{'{ }'}</div>
    <h2 className="text-xl font-display font-bold text-white mb-2">{title}</h2>
    <p className="text-gray-muted text-sm max-w-xs">{desc}</p>
    <div className="mt-4 px-3 py-1.5 rounded-full bg-acid/5 border border-acid/10 text-acid text-xs font-mono">Coming Soon</div>
  </div>
)

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } }
}

function AppShell() {
  return (
    <div className="min-h-screen hex-bg">
      <Navbar />
      <Sidebar />
      <main className="pl-56 pt-16 min-h-screen flex flex-col">
        <div className="flex-1 p-6 max-w-6xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/dashboard" element={
                <motion.div key="dashboard" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <Dashboard />
                </motion.div>
              } />
              <Route path="/records" element={
                <motion.div key="records" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <PatientRecords />
                </motion.div>
              } />
              <Route path="/transactions" element={
                <motion.div key="tx" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <Placeholder title="Riwayat Transaksi" desc="Lihat semua transaksi MED token on-chain dengan detail lengkap" />
                </motion.div>
              } />
              <Route path="/med-token" element={
                <motion.div key="med" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <Placeholder title="MED Token" desc="Kelola koin MED, mining, dan mekanisme Coinbase validation" />
                </motion.div>
              } />
              <Route path="/smart-contracts" element={
                <motion.div key="sc" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <Placeholder title="Smart Contracts" desc="Otomasi aturan antar Rumah Sakit, Pasien, dan Asuransi" />
                </motion.div>
              } />
              <Route path="/settings" element={
                <motion.div key="settings" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <Placeholder title="Pengaturan" desc="Konfigurasi wallet, jaringan, dan preferensi aplikasi" />
                </motion.div>
              } />
            </Routes>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}

function AppContent() {
  return (
    <Routes>
      {/* Landing page — root */}
      <Route path="/" element={<Landing />} />

      {/* App shell — semua halaman dalam dashboard */}
      <Route path="/*" element={<AppShell />} />
    </Routes>
  )
}

export default function App() {
  return (
    <Web3Provider>
      <AppContent />
    </Web3Provider>
  )
}

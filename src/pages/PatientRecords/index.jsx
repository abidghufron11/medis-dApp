import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, Modal } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { useWeb3 } from '../../context/Web3Context'
import { Search, Plus, Filter, FileText, Shield, User, Calendar, Hash, ChevronDown, Loader, CheckCircle } from 'lucide-react'
import { formatDate, genTxHash } from '../../utils/formatters'

// Kaggle-style demo medical data
const demoPatients = [
  { id: 'PAT-001', name: 'Budi Santoso', age: 45, gender: 'Laki-laki', bloodType: 'A+', diagnosis: 'Hipertensi Stage 2', severity: 'moderate', lastVisit: '2024-02-14', doctor: 'Dr. Siti Rahayu', hospital: 'RSUD Malang', status: 'active', txHash: genTxHash(), recordCount: 8 },
  { id: 'PAT-002', name: 'Dewi Kusuma', age: 32, gender: 'Perempuan', bloodType: 'O+', diagnosis: 'Diabetes Mellitus Type 2', severity: 'high', lastVisit: '2024-02-12', doctor: 'Dr. Ahmad Fauzi', hospital: 'RS Saiful Anwar', status: 'active', txHash: genTxHash(), recordCount: 15 },
  { id: 'PAT-003', name: 'Hendra Wijaya', age: 58, gender: 'Laki-laki', bloodType: 'B+', diagnosis: 'Gagal Jantung Kongestif', severity: 'critical', lastVisit: '2024-02-15', doctor: 'Dr. Maria Indah', hospital: 'RSIA Malang', status: 'active', txHash: genTxHash(), recordCount: 24 },
  { id: 'PAT-004', name: 'Sari Putri', age: 27, gender: 'Perempuan', bloodType: 'AB-', diagnosis: 'Asma Bronkial', severity: 'low', lastVisit: '2024-01-28', doctor: 'Dr. Reza Firmansyah', hospital: 'Puskesmas Kepanjen', status: 'active', txHash: genTxHash(), recordCount: 4 },
  { id: 'PAT-005', name: 'Agus Prabowo', age: 62, gender: 'Laki-laki', bloodType: 'A-', diagnosis: 'Stroke Iskemik', severity: 'critical', lastVisit: '2024-02-10', doctor: 'Dr. Siti Rahayu', hospital: 'RSUD Malang', status: 'inactive', txHash: genTxHash(), recordCount: 31 },
  { id: 'PAT-006', name: 'Rina Hartati', age: 39, gender: 'Perempuan', bloodType: 'O-', diagnosis: 'Tiroid Hipotiroid', severity: 'moderate', lastVisit: '2024-02-01', doctor: 'Dr. Ahmad Fauzi', hospital: 'RS Saiful Anwar', status: 'active', txHash: genTxHash(), recordCount: 6 },
]

const severityConfig = {
  critical: { label: 'Kritis', color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20' },
  high: { label: 'Tinggi', color: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400/20' },
  moderate: { label: 'Sedang', color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' },
  low: { label: 'Rendah', color: 'text-acid', bg: 'bg-acid/10', border: 'border-acid/20' },
}

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const itemVariants = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }

function AddRecordModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({ patientId: '', name: '', diagnosis: '', doctor: '', hospital: '', notes: '' })

  const handleSubmit = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 2200))
    setLoading(false)
    setDone(true)
    setTimeout(() => { setDone(false); setStep(1); onClose() }, 2000)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Tambah Rekam Medis">
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div key="done" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-acid/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-acid" />
            </div>
            <div className="text-white font-bold mb-1">Berhasil Disimpan!</div>
            <div className="text-gray-muted text-sm">Rekam medis telah dicatat di blockchain</div>
            <div className="text-acid text-xs font-mono mt-2 break-all">{genTxHash().slice(0, 30)}...</div>
          </motion.div>
        ) : loading ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-acid/10 flex items-center justify-center mx-auto mb-4">
              <Loader size={32} className="text-acid animate-spin" />
            </div>
            <div className="text-white font-bold mb-1">Menyimpan ke Blockchain...</div>
            <div className="text-gray-muted text-sm">Menunggu konfirmasi transaksi</div>
          </motion.div>
        ) : (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-muted text-xs block mb-1">ID Pasien</label>
                  <input value={form.patientId} onChange={e => setForm({...form, patientId: e.target.value})} placeholder="PAT-007" className="w-full" />
                </div>
                <div>
                  <label className="text-gray-muted text-xs block mb-1">Nama Pasien</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Nama lengkap" className="w-full" />
                </div>
              </div>
              <div>
                <label className="text-gray-muted text-xs block mb-1">Diagnosa</label>
                <input value={form.diagnosis} onChange={e => setForm({...form, diagnosis: e.target.value})} placeholder="Diagnosis penyakit" className="w-full" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-muted text-xs block mb-1">Dokter</label>
                  <input value={form.doctor} onChange={e => setForm({...form, doctor: e.target.value})} placeholder="Nama dokter" className="w-full" />
                </div>
                <div>
                  <label className="text-gray-muted text-xs block mb-1">Rumah Sakit</label>
                  <input value={form.hospital} onChange={e => setForm({...form, hospital: e.target.value})} placeholder="Nama RS" className="w-full" />
                </div>
              </div>
              <div>
                <label className="text-gray-muted text-xs block mb-1">Catatan Medis</label>
                <textarea value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} placeholder="Catatan tambahan..." rows={3} className="w-full resize-none" />
              </div>
              <div className="p-3 rounded-lg" style={{ background: 'rgba(153,255,0,0.04)', border: '1px solid rgba(153,255,0,0.1)' }}>
                <div className="flex items-center gap-2 text-acid text-xs">
                  <Shield size={12} />
                  <span>Data akan dienkripsi dan disimpan di blockchain sebagai rekam medis yang tidak bisa dimanipulasi. Biaya: 0.5 MED</span>
                </div>
              </div>
              <Button onClick={handleSubmit} className="w-full justify-center">
                Simpan ke Blockchain
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  )
}

export default function PatientRecords() {
  const { isConnected } = useWeb3()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [showAdd, setShowAdd] = useState(false)

  if (!isConnected) return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] w-full text-center">
      <Shield size={48} className="text-gray-muted mx-auto mb-4" />
      <h2 className="text-white font-bold mb-2">Wallet Diperlukan</h2>
      <p className="text-gray-muted text-sm">Hubungkan wallet untuk mengakses rekam medis</p>
    </div>
  )

  const filtered = demoPatients.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase()) || p.diagnosis.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || p.severity === filter || p.status === filter
    return matchSearch && matchFilter
  })

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-5">
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Rekam Medis</h1>
          <p className="text-gray-muted text-sm mt-0.5">{demoPatients.length} pasien terdaftar · Data terenkripsi di blockchain</p>
        </div>
        <Button onClick={() => setShowAdd(true)} icon={<Plus size={14} />}>
          Tambah Rekam
        </Button>
      </motion.div>

      {/* Search + Filter */}
      <motion.div variants={itemVariants} className="flex gap-3">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-muted" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari pasien, diagnosis..." className="w-full pl-9 pr-4" />
        </div>
        <select value={filter} onChange={e => setFilter(e.target.value)} className="px-4 py-2.5">
          <option value="all">Semua</option>
          <option value="critical">Kritis</option>
          <option value="high">Tinggi</option>
          <option value="moderate">Sedang</option>
          <option value="low">Rendah</option>
          <option value="active">Aktif</option>
          <option value="inactive">Tidak Aktif</option>
        </select>
      </motion.div>

      {/* Records Grid */}
      <motion.div variants={itemVariants} className="grid gap-3">
        <AnimatePresence>
          {filtered.map((patient, i) => {
            const sev = severityConfig[patient.severity] || severityConfig.low
            return (
              <motion.div
                key={patient.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => setSelected(selected?.id === patient.id ? null : patient)}
                className="glass-card rounded-xl overflow-hidden cursor-pointer transition-all duration-300"
                style={{ border: selected?.id === patient.id ? '1px solid rgba(153,255,0,0.3)' : '' }}
              >
                <div className="p-4 flex items-center gap-4">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-xl bg-acid/10 flex items-center justify-center flex-shrink-0" style={{ border: '1px solid rgba(153,255,0,0.15)' }}>
                    <User size={18} className="text-acid" />
                  </div>

                  {/* Main info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-white font-semibold">{patient.name}</span>
                      <span className="text-gray-muted text-xs font-mono">{patient.id}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${sev.color} ${sev.bg} ${sev.border}`}>{sev.label}</span>
                      <span className={`text-xs ${patient.status === 'active' ? 'text-acid' : 'text-gray-muted'}`}>● {patient.status}</span>
                    </div>
                    <div className="text-gray-muted text-sm mt-0.5">{patient.diagnosis}</div>
                  </div>

                  {/* Right info */}
                  <div className="text-right hidden md:block">
                    <div className="text-white text-sm font-semibold">{patient.recordCount} records</div>
                    <div className="text-gray-muted text-xs">Last: {patient.lastVisit}</div>
                  </div>
                  <div className="text-gray-muted">
                    <motion.div animate={{ rotate: selected?.id === patient.id ? 180 : 0 }}>
                      <ChevronDown size={16} />
                    </motion.div>
                  </div>
                </div>

                {/* Expanded detail */}
                <AnimatePresence>
                  {selected?.id === patient.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ borderTop: '1px solid rgba(153,255,0,0.08)' }}
                    >
                      <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <div className="text-gray-muted text-xs mb-1 flex items-center gap-1"><User size={11} /> Pasien</div>
                          <div className="text-white text-sm">{patient.age} th, {patient.gender}</div>
                          <div className="text-acid text-xs font-mono">{patient.bloodType}</div>
                        </div>
                        <div>
                          <div className="text-gray-muted text-xs mb-1 flex items-center gap-1"><User size={11} /> Dokter</div>
                          <div className="text-white text-sm">{patient.doctor}</div>
                          <div className="text-gray-muted text-xs">{patient.hospital}</div>
                        </div>
                        <div>
                          <div className="text-gray-muted text-xs mb-1 flex items-center gap-1"><Calendar size={11} /> Kunjungan Terakhir</div>
                          <div className="text-white text-sm">{patient.lastVisit}</div>
                        </div>
                        <div>
                          <div className="text-gray-muted text-xs mb-1 flex items-center gap-1"><Hash size={11} /> Tx Hash</div>
                          <div className="text-acid text-xs font-mono break-all">{patient.txHash.slice(0, 20)}...</div>
                          <div className="flex items-center gap-1 mt-1">
                            <Shield size={10} className="text-acid" />
                            <span className="text-acid text-xs">Verified</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </AnimatePresence>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-muted">
            <FileText size={40} className="mx-auto mb-3 opacity-30" />
            <p>Tidak ada rekam medis yang sesuai</p>
          </div>
        )}
      </motion.div>

      <AddRecordModal isOpen={showAdd} onClose={() => setShowAdd(false)} />
    </motion.div>
  )
}

// Format wallet address short
export const shortAddr = (addr) => addr ? addr.slice(0, 6) + '...' + addr.slice(-4) : ''

// Format MED coin amount
export const formatMED = (amount) => {
  const n = parseFloat(amount)
  if (isNaN(n)) return '0 MED'
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(2) + 'M MED'
  if (n >= 1_000) return (n / 1_000).toFixed(2) + 'K MED'
  return n.toFixed(2) + ' MED'
}

// Format date for medical records
export const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const d = new Date(dateStr)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })
}

// Format date-time
export const formatDateTime = (dateStr) => {
  if (!dateStr) return '-'
  const d = new Date(dateStr)
  return d.toLocaleString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  })
}

// Format tx hash
export const shortHash = (hash) => hash ? hash.slice(0, 10) + '...' + hash.slice(-8) : ''

// Generate fake blockchain tx hash
export const genTxHash = () => '0x' + Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join('')

// Status badge color
export const statusColor = (status) => {
  const map = {
    completed: 'text-acid border-acid/20 bg-acid/5',
    pending: 'text-yellow-400 border-yellow-400/20 bg-yellow-400/5',
    processing: 'text-blue-400 border-blue-400/20 bg-blue-400/5',
    failed: 'text-red-400 border-red-400/20 bg-red-400/5',
    active: 'text-acid border-acid/20 bg-acid/5',
    inactive: 'text-gray-muted border-gray-muted/20 bg-gray-muted/5',
  }
  return map[status?.toLowerCase()] || 'text-gray-light border-gray-light/20'
}

// Condition severity color
export const severityColor = (severity) => {
  const map = {
    critical: 'text-red-400',
    high: 'text-orange-400',
    moderate: 'text-yellow-400',
    low: 'text-acid',
    normal: 'text-gray-mid',
  }
  return map[severity?.toLowerCase()] || 'text-gray-mid'
}

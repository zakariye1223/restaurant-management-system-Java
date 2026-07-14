const LABELS = {
  PENDING: 'Sugaya',
  IN_PROGRESS: 'Socda',
  COMPLETED: 'Dhammaaday',
  CANCELLED: 'La joojiyay',
  AVAILABLE: 'Banaan',
  OCCUPIED: 'La haystaa',
  RESERVED: 'La ballan-qaaday',
  CONFIRMED: 'La xaqiijiyay',
}

const CLASS_MAP = {
  PENDING: 'badge-pending',
  IN_PROGRESS: 'badge-progress',
  COMPLETED: 'badge-completed',
  CANCELLED: 'badge-cancelled',
  AVAILABLE: 'badge-available',
  OCCUPIED: 'badge-occupied',
  RESERVED: 'badge-reserved',
  CONFIRMED: 'badge-confirmed',
}

export default function StatusBadge({ status }) {
  const cls = CLASS_MAP[status] || 'badge-pending'
  return <span className={`badge ${cls}`}>{LABELS[status] || status}</span>
}

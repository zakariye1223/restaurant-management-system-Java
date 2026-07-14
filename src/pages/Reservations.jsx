import { useEffect, useState } from 'react'
import {
  getReservations,
  createReservation,
  updateReservationStatus,
  deleteReservation,
} from '../api/reservations'
import { getTables } from '../api/tables'
import { extractErrorMessage } from '../api/client'
import StatusBadge from '../components/StatusBadge'

const emptyForm = {
  customerName: '',
  customerPhone: '',
  numberOfGuests: '',
  reservationTime: '',
  tableId: '',
}

const STATUS_OPTIONS = ['PENDING', 'CONFIRMED', 'CANCELLED']

export default function Reservations() {
  const [reservations, setReservations] = useState([])
  const [tables, setTables] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [showForm, setShowForm] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const [resData, tablesData] = await Promise.all([getReservations(), getTables()])
      resData.sort((a, b) => new Date(b.reservationTime) - new Date(a.reservationTime))
      setReservations(resData)
      setTables(tablesData)
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      await createReservation(
        {
          customerName: form.customerName,
          customerPhone: form.customerPhone,
          numberOfGuests: parseInt(form.numberOfGuests, 10),
          reservationTime: form.reservationTime,
        },
        form.tableId
      )
      setForm(emptyForm)
      setShowForm(false)
      await load()
    } catch (err) {
      setError(extractErrorMessage(err, 'Kama guulaysan in la sameeyo ballan-qaadka.'))
    } finally {
      setSaving(false)
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      await updateReservationStatus(id, status)
      await load()
    } catch (err) {
      setError(extractErrorMessage(err))
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Ma hubtaa inaad tirtirto ballan-qaadkan?')) return
    try {
      await deleteReservation(id)
      await load()
    } catch (err) {
      setError(extractErrorMessage(err, 'Kama guulaysan in la tirtiro ballan-qaadka.'))
    }
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="page-eyebrow">Miisaska</span>
          <h1>Ballan-qaadyada</h1>
          <p className="page-sub">Diiwaan geli macaamiisha soo dalbaday miis marka hore.</p>
        </div>
        <button className="btn btn-fire" onClick={() => setShowForm((s) => !s)}>
          + Ballan-qaad cusub
        </button>
      </div>

      {error && <div className="form-error">{error}</div>}

      {showForm && (
        <div className="panel" style={{ marginBottom: 24 }}>
          <form onSubmit={handleSubmit}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="customerName">Magaca macmiilka</label>
                <input id="customerName" name="customerName" value={form.customerName} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="customerPhone">Telefoonka</label>
                <input id="customerPhone" name="customerPhone" value={form.customerPhone} onChange={handleChange} required />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="numberOfGuests">Tirada martida</label>
                <input
                  id="numberOfGuests"
                  name="numberOfGuests"
                  type="number"
                  min="1"
                  value={form.numberOfGuests}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="reservationTime">Waqtiga</label>
                <input
                  id="reservationTime"
                  name="reservationTime"
                  type="datetime-local"
                  value={form.reservationTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="tableId">Miiska</label>
              <select id="tableId" name="tableId" value={form.tableId} onChange={handleChange} required>
                <option value="" disabled>
                  Dooro miis
                </option>
                {tables.map((t) => (
                  <option key={t.id} value={t.id}>
                    Miis {t.tableNumber} — {t.capacity} qof ({t.status})
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="submit" className="btn btn-fire" disabled={saving}>
                Keydi ballan-qaadka
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>
                Ka noqo
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading-row">Waa la soo raray ballan-qaadyada…</div>
      ) : reservations.length === 0 ? (
        <div className="empty-state">
          <h3>Wali ballan-qaad lama diiwaan gelin</h3>
          <p>Isticmaal badhanka kore si aad u sameyso mid cusub.</p>
        </div>
      ) : (
        <div className="grid grid-cards">
          {reservations.map((r) => (
            <div key={r.id} className="panel stack">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ fontSize: 15, textTransform: 'none', letterSpacing: 0 }}>{r.customerName}</h3>
                  <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ink-dim)' }}>{r.customerPhone}</p>
                </div>
                <StatusBadge status={r.status} />
              </div>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-dim)' }}>
                Miis {r.table?.tableNumber} · {r.numberOfGuests} qof
              </p>
              <p style={{ margin: 0, fontSize: 13, fontFamily: 'var(--font-mono)' }}>
                {new Date(r.reservationTime).toLocaleString()}
              </p>
              <div style={{ display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
                <select
                  value={r.status}
                  onChange={(e) => handleStatusChange(r.id, e.target.value)}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--surface-line)',
                    color: 'var(--ink)',
                    borderRadius: 3,
                    padding: '6px 8px',
                    fontSize: 12,
                  }}
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(r.id)}>
                  Tirtir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

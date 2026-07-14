import { useEffect, useState } from 'react'
import { getTables, createTable, updateTableStatus, deleteTable } from '../api/tables'
import { extractErrorMessage } from '../api/client'

const STATUS_OPTIONS = ['AVAILABLE', 'OCCUPIED', 'RESERVED']

const emptyForm = { tableNumber: '', capacity: '' }

export default function Tables() {
  const [tables, setTables] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [showForm, setShowForm] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const data = await getTables()
      setTables(data.sort((a, b) => a.tableNumber - b.tableNumber))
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
      await createTable({
        tableNumber: parseInt(form.tableNumber, 10),
        capacity: parseInt(form.capacity, 10),
      })
      setForm(emptyForm)
      setShowForm(false)
      await load()
    } catch (err) {
      setError(extractErrorMessage(err, 'Kama guulaysan in la abuuro miiska.'))
    } finally {
      setSaving(false)
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      await updateTableStatus(id, status)
      await load()
    } catch (err) {
      setError(extractErrorMessage(err))
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Ma hubtaa inaad tirtirto miiskan?')) return
    try {
      await deleteTable(id)
      await load()
    } catch (err) {
      setError(extractErrorMessage(err, 'Kama guulaysan in la tirtiro miiska.'))
    }
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="page-eyebrow">Dhulka shaqada</span>
          <h1>Miisaska</h1>
          <p className="page-sub">Fiiri xaaladda miis kasta oo beddel isla markaana.</p>
        </div>
        <button className="btn btn-fire" onClick={() => setShowForm((s) => !s)}>
          + Ku dar miis
        </button>
      </div>

      {error && <div className="form-error">{error}</div>}

      {showForm && (
        <div className="panel" style={{ marginBottom: 24 }}>
          <form onSubmit={handleSubmit}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="tableNumber">Lambarka miiska</label>
                <input
                  id="tableNumber"
                  name="tableNumber"
                  type="number"
                  min="1"
                  value={form.tableNumber}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="capacity">Awoodda (immisa qof)</label>
                <input
                  id="capacity"
                  name="capacity"
                  type="number"
                  min="1"
                  value={form.capacity}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn btn-fire" disabled={saving}>
              Keydi miiska
            </button>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading-row">Waa la soo raray miisaska…</div>
      ) : tables.length === 0 ? (
        <div className="empty-state">
          <h3>Wali miisas lama abuurin</h3>
          <p>Isticmaal badhanka kore si aad ugu darto miiska ugu horeeya.</p>
        </div>
      ) : (
        <div className="floor">
          {tables.map((table) => (
            <div key={table.id} className={`table-tag is-${table.status.toLowerCase()}`}>
              <div className="ring">{table.tableNumber}</div>
              <div className="cap">{table.capacity} qof</div>
              <select
                className="status-select"
                value={table.status}
                onChange={(e) => handleStatusChange(table.id, e.target.value)}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <button
                className="btn btn-danger btn-sm"
                style={{ width: '100%', marginTop: 10 }}
                onClick={() => handleDelete(table.id)}
              >
                Tirtir
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

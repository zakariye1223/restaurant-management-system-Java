import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAvailableMenuItems } from '../api/menuItems'
import { getTables } from '../api/tables'
import { createOrder } from '../api/orders'
import { extractErrorMessage } from '../api/client'

export default function NewOrder() {
  const navigate = useNavigate()
  const [menuItems, setMenuItems] = useState([])
  const [tables, setTables] = useState([])
  const [tableId, setTableId] = useState('')
  const [cart, setCart] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const [items, allTables] = await Promise.all([getAvailableMenuItems(), getTables()])
        setMenuItems(items)
        setTables(allTables.filter((t) => t.status !== 'OCCUPIED').sort((a, b) => a.tableNumber - b.tableNumber))
      } catch (err) {
        setError(extractErrorMessage(err))
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const updateQty = (id, delta) => {
    setCart((prev) => {
      const next = { ...prev }
      const qty = (next[id] || 0) + delta
      if (qty <= 0) {
        delete next[id]
      } else {
        next[id] = qty
      }
      return next
    })
  }

  const cartLines = useMemo(
    () =>
      Object.entries(cart).map(([id, qty]) => {
        const item = menuItems.find((m) => String(m.id) === id)
        return { item, qty }
      }),
    [cart, menuItems]
  )

  const total = cartLines.reduce((sum, line) => sum + (line.item ? line.item.price * line.qty : 0), 0)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!tableId) {
      setError('Fadlan dooro miis.')
      return
    }
    if (cartLines.length === 0) {
      setError('Fadlan dooro ugu yaraan hal alaab.')
      return
    }
    setSaving(true)
    try {
      const payload = {
        tableId: Number(tableId),
        items: cartLines.map((line) => ({ menuItemId: line.item.id, quantity: line.qty })),
      }
      const order = await createOrder(payload)
      navigate('/orders', { state: { createdId: order.id } })
    } catch (err) {
      setError(extractErrorMessage(err, 'Kama guulaysan in la sameeyo dalabka.'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="page-eyebrow">Ticket cusub</span>
          <h1>Samee Dalab</h1>
          <p className="page-sub">Dooro miiska iyo alaabta, kadibna gudbi ticket-ka.</p>
        </div>
      </div>

      {error && <div className="form-error">{error}</div>}

      {loading ? (
        <div className="loading-row">Waa la soo raray menu-ga…</div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1.4fr) minmax(280px,1fr)',
            gap: 24,
            alignItems: 'flex-start',
          }}
        >
          <div>
            <div className="field" style={{ maxWidth: 280 }}>
              <label htmlFor="tableId">Miiska</label>
              <select id="tableId" value={tableId} onChange={(e) => setTableId(e.target.value)}>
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

            {menuItems.length === 0 ? (
              <div className="empty-state">
                <h3>Alaab lama helin</h3>
                <p>Ku dar alaab menu-ga marka hore.</p>
              </div>
            ) : (
              <div className="grid grid-cards">
                {menuItems.map((item) => {
                  const qty = cart[item.id] || 0
                  return (
                    <div key={item.id} className="menu-card">
                      <div
                        className="menu-card-media"
                        style={item.imageUrl ? { backgroundImage: `url(${item.imageUrl})` } : {}}
                      >
                        {!item.imageUrl && 'Sawir ma jiro'}
                      </div>
                      <div className="menu-card-body">
                        <div className="menu-card-top">
                          <h3>{item.name}</h3>
                          <span className="menu-card-price">${Number(item.price).toFixed(2)}</span>
                        </div>
                        <span className="menu-card-cat">{item.category?.name}</span>
                        <div className="menu-card-foot">
                          <button className="btn btn-ghost btn-sm" onClick={() => updateQty(item.id, -1)} disabled={qty === 0}>
                            −
                          </button>
                          <span style={{ fontFamily: 'var(--font-mono)', minWidth: 20, textAlign: 'center' }}>{qty}</span>
                          <button className="btn btn-fire btn-sm" onClick={() => updateQty(item.id, 1)}>
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          <div className="panel" style={{ position: 'sticky', top: 90 }}>
            <h3 style={{ fontSize: 15, marginBottom: 14 }}>Ticket-ka</h3>
            {cartLines.length === 0 ? (
              <p style={{ color: 'var(--ink-dim)', fontSize: 13 }}>Wali alaab lama dooran.</p>
            ) : (
              <ul className="stack" style={{ listStyle: 'none', padding: 0, margin: '0 0 16px' }}>
                {cartLines.map((line) => (
                  <li key={line.item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <span>
                      {line.qty}× {line.item.name}
                    </span>
                    <span>${(line.item.price * line.qty).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            )}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                borderTop: '1px solid var(--surface-line)',
                paddingTop: 12,
                marginBottom: 16,
                fontWeight: 600,
              }}
            >
              <span>Wadar</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="btn btn-fire" style={{ width: '100%' }} onClick={handleSubmit} disabled={saving}>
              {saving ? 'Waa la gudbinayaa…' : 'Gudbi ticket-ka'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

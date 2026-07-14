import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getOrders, updateOrderStatus, deleteOrder } from '../api/orders'
import { extractErrorMessage } from '../api/client'

const STATUS_FLOW = {
  PENDING: 'IN_PROGRESS',
  IN_PROGRESS: 'COMPLETED',
}

const STATUS_ACTION_LABEL = {
  PENDING: 'Bilow',
  IN_PROGRESS: 'Dhammayso',
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('OPEN')

  const load = async () => {
    setLoading(true)
    try {
      const data = await getOrders()
      data.sort((a, b) => new Date(b.orderTime) - new Date(a.orderTime))
      setOrders(data)
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleAdvance = async (order) => {
    const next = STATUS_FLOW[order.status]
    if (!next) return
    try {
      await updateOrderStatus(order.id, next)
      await load()
    } catch (err) {
      setError(extractErrorMessage(err))
    }
  }

  const handleCancel = async (order) => {
    if (!window.confirm('Ma hubtaa inaad joojiso dalabkan?')) return
    try {
      await updateOrderStatus(order.id, 'CANCELLED')
      await load()
    } catch (err) {
      setError(extractErrorMessage(err))
    }
  }

  const handleDelete = async (order) => {
    if (!window.confirm('Ma hubtaa inaad tirtirto dalabkan gebi ahaanba?')) return
    try {
      await deleteOrder(order.id)
      await load()
    } catch (err) {
      setError(extractErrorMessage(err, 'Kama guulaysan in la tirtiro dalabka.'))
    }
  }

  const visibleOrders = orders.filter((o) => {
    if (filter === 'ALL') return true
    if (filter === 'OPEN') return o.status === 'PENDING' || o.status === 'IN_PROGRESS'
    return o.status === filter
  })

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="page-eyebrow">Kitchen line</span>
          <h1>Dalabyada</h1>
          <p className="page-sub">Tickets-ka dalabyada sida ay u socdaan — sug, socda, dhammaaday.</p>
        </div>
        <Link to="/orders/new" className="btn btn-fire">
          + Dalab cusub
        </Link>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="toolbar">
        {['OPEN', 'ALL', 'COMPLETED', 'CANCELLED'].map((f) => (
          <button
            key={f}
            className={`btn btn-sm ${filter === f ? 'btn-fire' : 'btn-ghost'}`}
            onClick={() => setFilter(f)}
          >
            {f === 'OPEN' ? 'Furan' : f === 'ALL' ? 'Dhammaan' : f === 'COMPLETED' ? 'Dhammaaday' : 'La joojiyay'}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-row">Waa la soo raray dalabyada…</div>
      ) : visibleOrders.length === 0 ? (
        <div className="empty-state">
          <h3>Ticket lama arag</h3>
          <p>Falanqee shaandhad kale ama samee dalab cusub.</p>
        </div>
      ) : (
        <div className="rail">
          {visibleOrders.map((order) => (
            <div key={order.id} className={`ticket status-${order.status.toLowerCase()}`}>
              <div className="ticket-head">
                <div className="ticket-num">
                  <small>Ticket</small>#{String(order.id).padStart(4, '0')}
                </div>
                <div className="ticket-table">
                  Miiska
                  <b>{order.table?.tableNumber ?? '—'}</b>
                </div>
              </div>
              <ul className="ticket-items">
                {order.orderItems?.map((oi) => (
                  <li key={oi.id}>
                    <span>
                      <span className="qty">{oi.quantity}×</span>
                      {oi.menuItem?.name}
                    </span>
                    <span>${Number(oi.subtotal).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="ticket-total">
                <span>Wadar</span>
                <span>${Number(order.totalAmount).toFixed(2)}</span>
              </div>
              <div className="ticket-foot">
                <span className="ticket-time">
                  {order.orderTime && new Date(order.orderTime).toLocaleString()}
                </span>
                <div className="ticket-actions">
                  {STATUS_FLOW[order.status] && (
                    <button className="stamp-fire" onClick={() => handleAdvance(order)}>
                      {STATUS_ACTION_LABEL[order.status]}
                    </button>
                  )}
                  {(order.status === 'PENDING' || order.status === 'IN_PROGRESS') && (
                    <button className="stamp-danger" onClick={() => handleCancel(order)}>
                      Jooji
                    </button>
                  )}
                  {(order.status === 'COMPLETED' || order.status === 'CANCELLED') && (
                    <button onClick={() => handleDelete(order)}>Tirtir</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getOrders } from '../api/orders'
import { getTables } from '../api/tables'
import { getReservations } from '../api/reservations'
import { getMenuItems } from '../api/menuItems'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  const [counts, setCounts] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      const [orders, tables, reservations, menuItems] = await Promise.all([
        getOrders().catch(() => []),
        getTables().catch(() => []),
        getReservations().catch(() => []),
        getMenuItems().catch(() => []),
      ])
      if (cancelled) return
      setCounts({
        openOrders: orders.filter((o) => o.status === 'PENDING' || o.status === 'IN_PROGRESS').length,
        occupiedTables: tables.filter((t) => t.status === 'OCCUPIED').length,
        totalTables: tables.length,
        pendingReservations: reservations.filter((r) => r.status === 'PENDING').length,
        menuItems: menuItems.length,
      })
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="page-eyebrow">Xaaladda hadda</span>
          <h1>Ku soo dhawoow, {user?.username}</h1>
          <p className="page-sub">Halkan waa guudmarka bacaadka maanta.</p>
        </div>
      </div>

      <div className="tiles">
        <Link to="/orders" className="tile">
          <span className="tile-num">{counts ? counts.openOrders : '—'}</span>
          <span className="tile-label">Dalabyo furan</span>
        </Link>
        <Link to="/tables" className="tile">
          <span className="tile-num">
            {counts ? `${counts.occupiedTables}/${counts.totalTables}` : '—'}
          </span>
          <span className="tile-label">Miisaska la haystaa</span>
        </Link>
        <Link to="/reservations" className="tile">
          <span className="tile-num">{counts ? counts.pendingReservations : '—'}</span>
          <span className="tile-label">Ballan-qaadyo sugaya</span>
        </Link>
        <Link to="/menu" className="tile">
          <span className="tile-num">{counts ? counts.menuItems : '—'}</span>
          <span className="tile-label">Alaabta menu-ga</span>
        </Link>
      </div>

      <div className="panel">
        <h3 style={{ marginBottom: 10, fontSize: 15 }}>Tallaabo degdeg ah</h3>
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <Link to="/orders/new" className="btn btn-fire">
            Samee dalab cusub
          </Link>
          <Link to="/reservations" className="btn btn-ghost">
            Diiwaan geli ballan-qaad
          </Link>
          <Link to="/tables" className="btn btn-ghost">
            Eeg miisaska
          </Link>
        </div>
      </div>
    </div>
  )
}

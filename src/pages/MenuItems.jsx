import { useEffect, useState } from 'react'
import { getCategories } from '../api/categories'
import {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from '../api/menuItems'
import { extractErrorMessage } from '../api/client'

const emptyForm = {
  name: '',
  description: '',
  price: '',
  imageUrl: '',
  available: true,
  categoryId: '',
}

export default function MenuItems() {
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [filterCategory, setFilterCategory] = useState('all')
  const [showForm, setShowForm] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const [itemsData, catsData] = await Promise.all([getMenuItems(), getCategories()])
      setItems(itemsData)
      setCategories(catsData)
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: parseFloat(form.price),
        imageUrl: form.imageUrl,
        available: form.available,
      }
      if (editingId) {
        await updateMenuItem(editingId, payload, form.categoryId || undefined)
      } else {
        await createMenuItem(payload, form.categoryId)
      }
      resetForm()
      await load()
    } catch (err) {
      setError(extractErrorMessage(err, 'Kama guulaysan in la keydiyo alaabta.'))
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (item) => {
    setEditingId(item.id)
    setForm({
      name: item.name,
      description: item.description || '',
      price: item.price,
      imageUrl: item.imageUrl || '',
      available: item.available,
      categoryId: item.category?.id || '',
    })
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Ma hubtaa inaad tirtirto alaabtan?')) return
    try {
      await deleteMenuItem(id)
      await load()
    } catch (err) {
      setError(extractErrorMessage(err, 'Kama guulaysan in la tirtiro alaabta.'))
    }
  }

  const toggleAvailability = async (item) => {
    try {
      await updateMenuItem(
        item.id,
        {
          name: item.name,
          description: item.description,
          price: item.price,
          imageUrl: item.imageUrl,
          available: !item.available,
        },
        item.category?.id
      )
      await load()
    } catch (err) {
      setError(extractErrorMessage(err))
    }
  }

  const filteredItems =
    filterCategory === 'all'
      ? items
      : items.filter((i) => String(i.category?.id) === String(filterCategory))

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="page-eyebrow">Menu-ga</span>
          <h1>Alaabta Menu-ga</h1>
          <p className="page-sub">Maamul cuntada la bixiyo, qiimaha, iyo helitaanka.</p>
        </div>
        <button className="btn btn-fire" onClick={() => { resetForm(); setShowForm(true) }}>
          + Ku dar alaab cusub
        </button>
      </div>

      {error && <div className="form-error">{error}</div>}

      {showForm && (
        <div className="panel" style={{ marginBottom: 24 }}>
          <form onSubmit={handleSubmit}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="name">Magaca</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="price">Qiimaha</label>
                <input
                  id="price"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="description">Sharaxaad</label>
              <textarea id="description" name="description" rows={2} value={form.description} onChange={handleChange} />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="categoryId">Qaybta</label>
                <select id="categoryId" name="categoryId" value={form.categoryId} onChange={handleChange} required>
                  <option value="" disabled>
                    Dooro qayb
                  </option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="imageUrl">Sawir (URL)</label>
                <input id="imageUrl" name="imageUrl" value={form.imageUrl} onChange={handleChange} />
              </div>
            </div>
            <div className="field" style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <input
                type="checkbox"
                id="available"
                name="available"
                checked={form.available}
                onChange={handleChange}
                style={{ width: 'auto' }}
              />
              <label htmlFor="available" style={{ textTransform: 'none', letterSpacing: 0 }}>
                Waa la heli karaa hadda
              </label>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="submit" className="btn btn-fire" disabled={saving}>
                {editingId ? 'Cusboonaysii' : 'Keydi'}
              </button>
              <button type="button" className="btn btn-ghost" onClick={resetForm}>
                Ka noqo
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="toolbar">
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="all">Dhammaan qaybaha</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="loading-row">Waa la soo raray menu-ga…</div>
      ) : filteredItems.length === 0 ? (
        <div className="empty-state">
          <h3>Alaab lama helin</h3>
          <p>Isku day inaad beddesho shaandhada ama ku darto alaab cusub.</p>
        </div>
      ) : (
        <div className="grid grid-cards">
          {filteredItems.map((item) => (
            <div key={item.id} className={`menu-card ${!item.available ? 'availability-off' : ''}`}>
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
                <p className="menu-card-desc">{item.description || 'Sharaxaad lama qorin.'}</p>
                <div className="menu-card-foot">
                  <button className="btn btn-ghost btn-sm" onClick={() => toggleAvailability(item)}>
                    {item.available ? 'Ka dami' : 'Ku shid'}
                  </button>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => handleEdit(item)}>
                      Beddel
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>
                      Tirtir
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

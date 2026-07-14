import { useEffect, useState } from 'react'
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../api/categories'
import { extractErrorMessage } from '../api/client'

const emptyForm = { name: '', description: '' }

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const data = await getCategories()
      setCategories(data)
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

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      if (editingId) {
        await updateCategory(editingId, form)
      } else {
        await createCategory(form)
      }
      resetForm()
      await load()
    } catch (err) {
      setError(extractErrorMessage(err, 'Kama guulaysan in la keydiyo qaybta.'))
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (cat) => {
    setEditingId(cat.id)
    setForm({ name: cat.name, description: cat.description || '' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Ma hubtaa inaad tirtirto qaybtan?')) return
    try {
      await deleteCategory(id)
      await load()
    } catch (err) {
      setError(extractErrorMessage(err, 'Kama guulaysan in la tirtiro qaybta.'))
    }
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="page-eyebrow">Menu-ga</span>
          <h1>Qaybaha</h1>
          <p className="page-sub">Kala saar cuntada qaybo — cunto badh, cabitaano, macmacaan, iwm.</p>
        </div>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="panel" style={{ marginBottom: 24 }}>
        <form onSubmit={handleSubmit}>
          <div className="field-row">
            <div className="field">
              <label htmlFor="name">Magaca qaybta</label>
              <input id="name" name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="field">
              <label htmlFor="description">Sharaxaad</label>
              <input id="description" name="description" value={form.description} onChange={handleChange} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="submit" className="btn btn-fire" disabled={saving}>
              {editingId ? 'Cusboonaysii qaybta' : 'Ku dar qayb cusub'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-ghost" onClick={resetForm}>
                Ka noqo
              </button>
            )}
          </div>
        </form>
      </div>

      {loading ? (
        <div className="loading-row">Waa la soo raray qaybaha…</div>
      ) : categories.length === 0 ? (
        <div className="empty-state">
          <h3>Wali qaybo lama abuurin</h3>
          <p>Isticmaal foomka kore si aad ugu darto qaybta ugu horeysa.</p>
        </div>
      ) : (
        <div className="grid grid-cards">
          {categories.map((cat) => (
            <div key={cat.id} className="panel stack">
              <h3 style={{ fontSize: 15, textTransform: 'none', letterSpacing: 0 }}>{cat.name}</h3>
              <p style={{ color: 'var(--ink-dim)', fontSize: 13, margin: 0 }}>
                {cat.description || 'Sharaxaad lama qorin'}
              </p>
              <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                <button className="btn btn-ghost btn-sm" onClick={() => handleEdit(cat)}>
                  Wax ka beddel
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(cat.id)}>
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

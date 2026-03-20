import React, { useState, useEffect } from 'react'
import styles from '../styles/Modal.module.css'

const PRIORITIES = ['Critical', 'High', 'Medium', 'Low']
const TAGS = ['Feature', 'Bug', 'Design', 'Research', 'Testing', 'DevOps', 'Review', 'Backend', 'Setup', 'Maintenance', 'Other']

const DEFAULT_FORM = { title: '', desc: '', priority: 'Medium', tag: 'Feature' }

// Reusable Modal component — receives task data via props, no internal data-fetching
export default function Modal({ task, onSave, onClose, title = 'Edit Task' }) {
  const [form, setForm] = useState(DEFAULT_FORM)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (task) setForm({ title: task.title, desc: task.desc || '', priority: task.priority, tag: task.tag })
    else setForm(DEFAULT_FORM)
  }, [task])

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const validate = () => {
    const errs = {}
    if (!form.title.trim()) errs.title = 'Title is required'
    if (form.title.trim().length > 80) errs.title = 'Max 80 characters'
    return errs
  }

  const handleSave = () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    onSave({ ...form, title: form.title.trim(), desc: form.desc.trim() })
  }

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }))
  }

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h3>{title}</h3>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div className={styles.body}>
          <div className={styles.field}>
            <label>Task Title *</label>
            <input
              autoFocus
              placeholder="What needs to be done?"
              value={form.title}
              onChange={e => set('title', e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
            />
            {errors.title && <div className={styles.error}>{errors.title}</div>}
          </div>

          <div className={styles.field}>
            <label>Description</label>
            <textarea
              placeholder="Add more details..."
              value={form.desc}
              onChange={e => set('desc', e.target.value)}
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label>Priority</label>
              <select value={form.priority} onChange={e => set('priority', e.target.value)}>
                {PRIORITIES.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label>Tag</label>
              <select value={form.tag} onChange={e => set('tag', e.target.value)}>
                {TAGS.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          <button className={styles.saveBtn} onClick={handleSave}>Save Task</button>
        </div>
      </div>
    </div>
  )
}

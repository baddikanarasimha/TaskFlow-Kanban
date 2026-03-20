import React from 'react'
import styles from '../styles/TaskCard.module.css'

const PRIORITY_COLORS = {
  Critical: { bg: 'rgba(239,68,68,0.12)',  color: '#ef4444', border: 'rgba(239,68,68,0.25)' },
  High:     { bg: 'rgba(249,115,22,0.12)', color: '#f97316', border: 'rgba(249,115,22,0.25)' },
  Medium:   { bg: 'rgba(234,179,8,0.12)',  color: '#eab308', border: 'rgba(234,179,8,0.25)' },
  Low:      { bg: 'rgba(34,197,94,0.12)',  color: '#22c55e', border: 'rgba(34,197,94,0.25)' },
}

// Stateless presentational component — receives all data and handlers via props
export default function TaskCard({ task, colId, isDragging, isDragOver, onEdit, onDelete, onDragStart, onDragOver, onDrop, onDragEnd }) {
  const pc = PRIORITY_COLORS[task.priority] || PRIORITY_COLORS.Medium

  return (
    <div
      className={`${styles.card} ${isDragging ? styles.dragging : ''} ${isDragOver ? styles.dragOver : ''}`}
      draggable
      onDragStart={() => onDragStart(task.id, colId)}
      onDragOver={e => { e.preventDefault(); onDragOver(task.id, colId) }}
      onDrop={e => { e.preventDefault(); onDrop(colId, task.id) }}
      onDragEnd={onDragEnd}
    >
      <div className={styles.cardTop}>
        <span className={styles.title}>{task.title}</span>
        <div className={styles.actions}>
          <button className={styles.actionBtn} onClick={() => onEdit(task, colId)} title="Edit">✎</button>
          <button className={`${styles.actionBtn} ${styles.delete}`} onClick={() => onDelete(task.id, colId)} title="Delete">✕</button>
        </div>
      </div>

      {task.desc && <p className={styles.desc}>{task.desc}</p>}

      <div className={styles.cardBottom}>
        <span className={styles.tag}>{task.tag}</span>
        <span
          className={styles.priority}
          style={{ background: pc.bg, color: pc.color, border: `1px solid ${pc.border}` }}
        >
          {task.priority}
        </span>
      </div>
    </div>
  )
}

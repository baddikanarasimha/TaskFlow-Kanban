import React, { useState } from 'react'
import styles from '../styles/Column.module.css'
import TaskCard from './TaskCard'
import { useBoard } from '../context/BoardContext'

const PRIORITIES = ['Critical', 'High', 'Medium', 'Low']
const TAGS = ['Feature', 'Bug', 'Design', 'Research', 'Testing', 'DevOps', 'Review', 'Backend', 'Setup', 'Maintenance', 'Other']

let idCounter = Date.now()
const genId = () => `task-${++idCounter}`

// Stateful container — owns add-form visibility, inline form state, drag-over indicator
export default function Column({ column, tasks, onEditTask }) {
  const { dispatch, state } = useBoard()
  const [showAdd, setShowAdd] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newPriority, setNewPriority] = useState('Medium')
  const [newTag, setNewTag] = useState('Feature')
  const [isDragOver, setIsDragOver] = useState(false)

  const { dragState } = state

  const handleAddSubmit = () => {
    const title = newTitle.trim()
    if (!title) return
    dispatch({
      type: 'ADD_TASK',
      colId: column.id,
      task: { id: genId(), title, desc: '', priority: newPriority, tag: newTag },
    })
    setNewTitle(''); setShowAdd(false)
  }

  const handleDelete = (taskId, colId) => {
    if (window.confirm('Delete this task?')) {
      dispatch({ type: 'DELETE_TASK', colId, taskId })
    }
  }

  const handleDragStart = (taskId, fromCol) => {
    dispatch({ type: 'SET_DRAG', taskId, fromCol })
  }

  const handleDragOverCard = (overTaskId, overColId) => {
    if (!dragState.taskId || dragState.taskId === overTaskId) return
    if (dragState.fromCol === overColId) {
      const fromIndex = tasks.findIndex(t => t.id === dragState.taskId)
      const toIndex = tasks.findIndex(t => t.id === overTaskId)
      if (fromIndex !== -1 && toIndex !== -1 && fromIndex !== toIndex) {
        dispatch({ type: 'REORDER_TASK', colId: overColId, fromIndex, toIndex })
      }
    }
  }

  const handleDropOnColumn = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    if (!dragState.taskId) return
    if (dragState.fromCol !== column.id) {
      dispatch({ type: 'MOVE_TASK', fromCol: dragState.fromCol, toCol: column.id, taskId: dragState.taskId })
    }
    dispatch({ type: 'CLEAR_DRAG' })
  }

  const handleDropOnCard = (toColId, overTaskId) => {
    if (!dragState.taskId || dragState.fromCol === toColId) return
    const toIndex = tasks.findIndex(t => t.id === overTaskId)
    dispatch({ type: 'MOVE_TASK', fromCol: dragState.fromCol, toCol: toColId, taskId: dragState.taskId, toIndex })
    dispatch({ type: 'CLEAR_DRAG' })
  }

  const handleDragEnd = () => {
    dispatch({ type: 'CLEAR_DRAG' })
    setIsDragOver(false)
  }

  return (
    <div
      className={`${styles.column} ${isDragOver && dragState.taskId ? styles.dragOver : ''}`}
      onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDropOnColumn}
    >
      {/* Column Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.dot} style={{ background: column.color }}></div>
          <span className={styles.colTitle}>{column.title}</span>
          <span className={styles.count}>{tasks.length}</span>
        </div>
        <button className={styles.addBtn} onClick={() => setShowAdd(v => !v)} title="Add task">＋</button>
      </div>

      {/* Task List */}
      <div className={styles.taskList}>
        {tasks.length === 0 && !isDragOver ? (
          <div className={styles.emptyDrop}>Drop tasks here</div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              colId={column.id}
              isDragging={dragState.taskId === task.id}
              isDragOver={false}
              onEdit={onEditTask}
              onDelete={handleDelete}
              onDragStart={handleDragStart}
              onDragOver={handleDragOverCard}
              onDrop={handleDropOnCard}
              onDragEnd={handleDragEnd}
            />
          ))
        )}
      </div>

      {/* Inline Add Form */}
      {showAdd && (
        <div className={styles.addForm}>
          <input
            autoFocus
            placeholder="Task title..."
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleAddSubmit(); if (e.key === 'Escape') setShowAdd(false) }}
          />
          <div className={styles.addFormRow}>
            <select value={newPriority} onChange={e => setNewPriority(e.target.value)}>
              {PRIORITIES.map(p => <option key={p}>{p}</option>)}
            </select>
            <select value={newTag} onChange={e => setNewTag(e.target.value)}>
              {TAGS.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className={styles.addFormRow}>
            <button className={styles.submitBtn} onClick={handleAddSubmit}>Add Task</button>
            <button className={styles.cancelBtn} onClick={() => { setShowAdd(false); setNewTitle('') }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}

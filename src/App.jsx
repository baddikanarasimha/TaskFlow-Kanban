import React, { useState, useMemo } from 'react'
import { BoardProvider, useBoard } from './context/BoardContext'
import Column from './components/Column'
import Modal from './components/Modal'
import styles from './styles/App.module.css'

function Board() {
  const { state, dispatch } = useBoard()
  const { columns, tasks } = state

  const [editTarget, setEditTarget] = useState(null) // { task, colId }

  const totalTasks = useMemo(
    () => Object.values(tasks).reduce((sum, col) => sum + col.length, 0),
    [tasks]
  )
  const doneTasks = tasks['done']?.length ?? 0

  const handleEditTask = (task, colId) => setEditTarget({ task, colId })

  const handleSaveEdit = (updates) => {
    dispatch({ type: 'EDIT_TASK', colId: editTarget.colId, taskId: editTarget.task.id, updates })
    setEditTarget(null)
  }

  return (
    <div className={styles.app}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.brand}>
          <span className={styles.brandIcon}>⬛</span>
          <span className={styles.brandName}>TaskFlow</span>
        </div>
        <div className={styles.navStats}>
          <span>📋 {totalTasks} tasks</span>
          <span>✅ {doneTasks} done</span>
          <span>📊 {totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0}% complete</span>
        </div>
      </nav>

      {/* Board */}
      <div className={styles.boardWrapper}>
        <div className={styles.board}>
          {columns.map(col => (
            <Column
              key={col.id}
              column={col}
              tasks={tasks[col.id] || []}
              onEditTask={handleEditTask}
            />
          ))}
        </div>
      </div>

      <div className={styles.footer}>
        TaskFlow · Built with React.js + Context API + CSS Modules · Baddika Narasimha Rao
      </div>

      {/* Edit Modal */}
      {editTarget && (
        <Modal
          task={editTarget.task}
          title="Edit Task"
          onSave={handleSaveEdit}
          onClose={() => setEditTarget(null)}
        />
      )}
    </div>
  )
}

export default function App() {
  return (
    <BoardProvider>
      <Board />
    </BoardProvider>
  )
}

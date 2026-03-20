import React, { createContext, useContext, useReducer, useEffect } from 'react'

// ─── Initial Board State ──────────────────────────────────────────────────────
const INITIAL_STATE = {
  columns: [
    { id: 'backlog',     title: 'Backlog',     color: '#6e7681' },
    { id: 'todo',        title: 'To Do',       color: '#58a6ff' },
    { id: 'inprogress',  title: 'In Progress', color: '#f0883e' },
    { id: 'review',      title: 'In Review',   color: '#a371f7' },
    { id: 'done',        title: 'Done',        color: '#3fb950' },
  ],
  tasks: {
    backlog: [
      { id: 'b1', title: 'Research competitor dashboards', priority: 'Low', tag: 'Research', desc: 'Audit 3 competitor products for UX patterns.' },
      { id: 'b2', title: 'Set up CI/CD pipeline', priority: 'Medium', tag: 'DevOps', desc: 'GitHub Actions workflow for staging deployment.' },
    ],
    todo: [
      { id: 't1', title: 'Design login page mockup', priority: 'High', tag: 'Design', desc: 'Figma wireframes for the new auth flow.' },
      { id: 't2', title: 'Write unit tests for API', priority: 'Medium', tag: 'Testing', desc: 'Cover all endpoints with Jest tests.' },
      { id: 't3', title: 'Update dependencies', priority: 'Low', tag: 'Maintenance', desc: 'npm audit and upgrade outdated packages.' },
    ],
    inprogress: [
      { id: 'ip1', title: 'Build Kanban drag-and-drop', priority: 'High', tag: 'Feature', desc: 'HTML5 Drag API implementation across columns.' },
      { id: 'ip2', title: 'Fix mobile responsive layout', priority: 'Critical', tag: 'Bug', desc: 'Column overflow on screens below 768px.' },
    ],
    review: [
      { id: 'r1', title: 'Code review: auth module', priority: 'High', tag: 'Review', desc: 'Review PR #42 — JWT refresh token logic.' },
    ],
    done: [
      { id: 'd1', title: 'Project scaffolding', priority: 'Medium', tag: 'Setup', desc: 'Vite + React + Context API initial setup.' },
      { id: 'd2', title: 'Database schema design', priority: 'High', tag: 'Backend', desc: 'ERD for users, tasks, and boards tables.' },
    ],
  },
  dragState: { taskId: null, fromCol: null },
}

// ─── Reducer ──────────────────────────────────────────────────────────────────
function boardReducer(state, action) {
  switch (action.type) {

    case 'ADD_TASK': {
      const { colId, task } = action
      return {
        ...state,
        tasks: { ...state.tasks, [colId]: [task, ...state.tasks[colId]] },
      }
    }

    case 'DELETE_TASK': {
      const { colId, taskId } = action
      return {
        ...state,
        tasks: { ...state.tasks, [colId]: state.tasks[colId].filter(t => t.id !== taskId) },
      }
    }

    case 'EDIT_TASK': {
      const { colId, taskId, updates } = action
      return {
        ...state,
        tasks: {
          ...state.tasks,
          [colId]: state.tasks[colId].map(t => t.id === taskId ? { ...t, ...updates } : t),
        },
      }
    }

    case 'MOVE_TASK': {
      const { fromCol, toCol, taskId, toIndex } = action
      if (fromCol === toCol) return state
      const task = state.tasks[fromCol].find(t => t.id === taskId)
      if (!task) return state
      const newFrom = state.tasks[fromCol].filter(t => t.id !== taskId)
      const newTo = [...state.tasks[toCol]]
      const insertAt = toIndex !== undefined ? toIndex : newTo.length
      newTo.splice(insertAt, 0, task)
      return {
        ...state,
        tasks: { ...state.tasks, [fromCol]: newFrom, [toCol]: newTo },
      }
    }

    case 'REORDER_TASK': {
      const { colId, fromIndex, toIndex } = action
      const col = [...state.tasks[colId]]
      const [moved] = col.splice(fromIndex, 1)
      col.splice(toIndex, 0, moved)
      return { ...state, tasks: { ...state.tasks, [colId]: col } }
    }

    case 'SET_DRAG': {
      return { ...state, dragState: { taskId: action.taskId, fromCol: action.fromCol } }
    }

    case 'CLEAR_DRAG': {
      return { ...state, dragState: { taskId: null, fromCol: null } }
    }

    case 'LOAD': return action.state

    default: return state
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────
const BoardContext = createContext(null)

export function BoardProvider({ children }) {
  const [state, dispatch] = useReducer(boardReducer, INITIAL_STATE, (init) => {
    try {
      const saved = localStorage.getItem('taskflow-board')
      return saved ? { ...init, ...JSON.parse(saved), dragState: { taskId: null, fromCol: null } } : init
    } catch { return init }
  })

  // Persist to localStorage on every state change
  useEffect(() => {
    const { dragState, ...toSave } = state
    localStorage.setItem('taskflow-board', JSON.stringify(toSave))
  }, [state])

  return (
    <BoardContext.Provider value={{ state, dispatch }}>
      {children}
    </BoardContext.Provider>
  )
}

export function useBoard() {
  const ctx = useContext(BoardContext)
  if (!ctx) throw new Error('useBoard must be used within BoardProvider')
  return ctx
}

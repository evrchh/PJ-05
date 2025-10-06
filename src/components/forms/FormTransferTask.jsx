import { LIST_TYPES, LIST_COPY } from '../../config'
import css from './Forms.module.css'
import { useState } from 'react'

const FormTransferTask = ({ allTasks, setTasks, type, setShowForm }) => {
    const [selectedTaskId, setSelectedTaskId] = useState('')
    const allowedMoves = {
        [LIST_TYPES.READY]: [LIST_TYPES.BACKLOG],
        [LIST_TYPES.IN_PROGRESS]: [LIST_TYPES.READY],
        [LIST_TYPES.FINISHED]: [LIST_TYPES.IN_PROGRESS], 
        [LIST_TYPES.BACKLOG]: [],
    }
    const movableTasks = allTasks.filter(task =>
        allowedMoves[type]?.includes(task.status)
    )
    const handleChange = (e) => {
        setSelectedTaskId(e.target.value)
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        if (!selectedTaskId) return
            setTasks(prev =>
            prev.map(task =>
                task.id === selectedTaskId
                ? { ...task, status: type }
                : task
        ))
        setSelectedTaskId('')
        setShowForm(false)
    }


    return (
        <form className={css.form} onSubmit={handleSubmit}>
        <select
        className={css.input}
        value={selectedTaskId}
        onChange={handleChange}
        >
        <option value="">Select task</option>
        {movableTasks.map(task => (
          <option key={task.id} value={task.id}>
            {task.title}
          </option>
        ))}
        </select>
        <button className={css.submit} type="submit">
            Move
        </button>
        </form>
  )
}

export default FormTransferTask
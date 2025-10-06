import css from './TaskDetail.module.css'
import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'


const TaskDetail = ({ tasks, setTasks }) => {
	const { id } = useParams()
	const task = tasks.find(t => t.id === id)
	const [description, setDescription] = useState(
  		task ? (task.description || 'This task has no description') : ''
	)
	
	useEffect(() => {
  		if (task) {
    	setDescription(task.description || 'This task has no description')
  	}}, [task])

	const handleDescriptionChange = (e) => {
    	setDescription(e.target.value)
  	}

  	const handleBlur = () => {
    	if (!task) return
		setTasks(prevTasks => prevTasks.map(t =>
        	t.id === task.id ? { ...t, description } : t
      	))}


	return (
		<div className={css.wrapper}>
			<div className={css.header}>
				<h2 className={css.title}>{task ? task.title : 'Task not found'}</h2>
				<button className={css.closeButton} onClick={() => window.history.back()}>
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="40" height="40">
						<line x1="6" y1="6" x2="18" y2="18" stroke="black" strokeWidth="1" strokeLinecap="round"/>
    					<line x1="6" y1="18" x2="18" y2="6" stroke="black" strokeWidth="1" strokeLinecap="round"/>
					</svg>
				</button>
			</div>
				{task ? (
          			<>
            		<textarea
						className={css.textarea}
						value={description}
						onChange={handleDescriptionChange}
						onBlur={handleBlur}
            		/>
          			</>
				) : (
          			<p>Task with ID {id} not found.</p>
        		)}

		</div>
	)
}

export default TaskDetail
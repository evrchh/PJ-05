import css from './List.module.css'
import { useState } from 'react'
import FormAddNewTask from '../forms/FormAddNewTask'
import FormTransferTask from '../forms/FormTransferTask'
import { LIST_TYPES } from '../../config'
import { Link } from 'react-router-dom'

const List = props => {
	const { type, title, listTasks, addNewTask, allTasks } = props
	const [showForm, setShowForm] = useState(false)
	const backlogTasksCount = allTasks.filter(task => task.status === LIST_TYPES.BACKLOG).length

	const handleClick = () => {
		setShowForm(!showForm)
	}

	const previousColumn = {
		[LIST_TYPES.READY]: LIST_TYPES.BACKLOG,
		[LIST_TYPES.IN_PROGRESS]: LIST_TYPES.READY,
		[LIST_TYPES.FINISHED]: LIST_TYPES.IN_PROGRESS,
		[LIST_TYPES.BACKLOG]: [],
	}
	const prevColumn = previousColumn[type]
	const prevColumnTasksCount = prevColumn
  	? allTasks.filter(task => task.status === prevColumn).length
  	: Infinity
	const isDisabled = type !== LIST_TYPES.BACKLOG && prevColumnTasksCount === 0
	

	return (
		
		<div className={css.list}>
			<h2 className={css.listTitle}>{title}</h2>
			{listTasks.map(task => {
				return (
					<Link to={`/tasks/${task.id}`} key={task.id} className={css.taskLink}>
					<div className={css.task} key={task.id}> 
						{task.title}
					</div>
					</Link>
				)
			})}
			<button className={css.addButton} onClick={handleClick} disabled={isDisabled}>+ Add card</button>
			{type === LIST_TYPES.BACKLOG && showForm && <FormAddNewTask addNewTask={addNewTask} setShowForm={setShowForm}/>}
			{type !== LIST_TYPES.BACKLOG && showForm && <FormTransferTask 
				allTasks={props.allTasks}
				setTasks={props.setTasks}
				type={type}
    			setShowForm={setShowForm}
			/>}
		</div>
	)
}

export default List
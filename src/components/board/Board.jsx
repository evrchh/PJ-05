import css from './Board.module.css'
import { LIST_TYPES, LIST_COPY } from '../../config'
import List from '../list/List'

const Board = props => {
	const { tasks, setTasks } = props
	const addNewTask = (title) => {
			const newTask = {
				id: Date.now().toString(),
				title: title,
				status: LIST_TYPES.BACKLOG
			}
			setTasks(prev => [...prev, newTask])
		}
	return (
		<div className={css.board}>
			{Object.values(LIST_TYPES).map(type => {
				const listTasks = tasks.filter(task => task.status === type)
				return (
					<List
						key={type}
						type={type}
						title={LIST_COPY[type]}
						addNewTask={addNewTask}
						listTasks={listTasks}
						allTasks={tasks} 
      					setTasks={setTasks}
					/>
				)
			})}
		</div>
	)
}

export default Board
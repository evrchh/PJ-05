import css from './Footer.module.css'
import { LIST_TYPES } from '../../config'

const Footer = ({tasks}) => {
	const activeTasksCount = tasks.filter(task => task.status === LIST_TYPES.BACKLOG).length
	const finishedTasksCount = tasks.filter(task => task.status === LIST_TYPES.FINISHED).length
	return (
		<footer className={css.footer}>
			<div className={css.counts}>
				<span>Active tasks: {activeTasksCount}</span>
        		<span>Finished tasks: {finishedTasksCount}</span>
			</div>
			<div className={css.copy}>
				Created by <a href='https://github.com/evrchh' target='_blank' rel='noreferrer'>@evrchh</a>
			</div>
		</footer>
	)
}

export default Footer
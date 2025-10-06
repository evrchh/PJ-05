import css from './Main.module.css'
import Board from '../board/Board'
import { Routes, Route } from 'react-router-dom'
import TaskDetail from '../task-detail/TaskDetail'

const Main = props => {
	return (
		<main className={css.main}>
			<Routes>
				<Route path='/' element={<Board {...props} />} />
                <Route path='/tasks/:id' element={<TaskDetail {...props} />} />
			</Routes>
		</main>
	)
}

export default Main

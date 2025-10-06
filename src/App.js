import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import Main from './components/main/Main'
import ProfilDetail from './components/profil-detail/ProfilDetail'
import { useState, useEffect } from 'react'
import data from './mock.json'
import { BrowserRouter } from 'react-router-dom'

function App() {
	const [tasks, setTasks] = useState(() => {
    	const saved = localStorage.getItem('tasks')
    	return saved ? JSON.parse(saved) : data
  	})
	useEffect(() => {
    	localStorage.setItem('tasks', JSON.stringify(tasks))
  	}, [tasks])
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	

  return (
		<BrowserRouter>
			<div className='wrapper'>
				<Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
				{isMenuOpen && <ProfilDetail />}
				<Main tasks={tasks} setTasks={setTasks}/>
				<Footer tasks={tasks}/>
			</div>
		</BrowserRouter>
  )
}

export default App

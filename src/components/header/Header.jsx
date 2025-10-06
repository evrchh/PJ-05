import Avatar from '../../assets/avatar.svg'
import ArrowDown from '../../assets/arrow-down.svg'
import css from './Header.module.css'
import { useState } from 'react'

const Header = ({ isMenuOpen, setIsMenuOpen }) => {
  	const toggleMenu = () => {
    	setIsMenuOpen(prev => !prev)
  	}

	return (
		<header className={css.header}>
			<h1 className={css.title}>Awesome Kanban Board</h1>
			<button className={css.menu} onClick={toggleMenu}>
				<img className={css.avatar} src={Avatar} alt='' />
				<img className={`${css.arrow} ${isMenuOpen ? css.active : ''}`} src={ArrowDown} alt='' />
			</button>
		</header>
	)
}

export default Header
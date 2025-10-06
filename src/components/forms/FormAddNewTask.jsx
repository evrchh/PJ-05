
import css from './Forms.module.css'
import { useState } from 'react'

const FormAddNewTask = props => {
	const { addNewTask, setShowForm } = props
	const [values, setValues] = useState('')
	const [error, setError] = useState('')
	
	const handleSubmit = (e) => {
		e.preventDefault()
		if (values.trim()) {
			addNewTask(values);
			setError(''); 
			setShowForm(false);
    	} else {
        	setError('Please, fill the field'); 
    	}
		}
	
	
	const handleChange = (e) => {
		setValues(e.target.value)
	}

	return (
		<form className={css.form} onSubmit={handleSubmit} >
			<input
				className={css.input}
				id='taskTitle'
				name='title'
				type='text'
				placeholder='Task Title'
				value={values}
				onChange={handleChange}
			/>
			<button className={css.submit} type='submit'>Submit</button>
			{error && <p>{error}</p>}
		</form>
	)
}

export default FormAddNewTask
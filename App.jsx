import { useState, useEffect } from 'react'
import api from './services/api'

function App() {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')

  // GET (fetch datos)
  useEffect(() => {
    api.getAll().then(response => {
      setPersons(response.data)
    })
  }, [])

  // POST (crear dato)
  const addPerson = (event) => {
    event.preventDefault()

    const personObject = {
      name: newName
    }

    api.create(personObject).then(response => {
      setPersons(persons.concat(response.data))
      setNewName('')
    })
  }

  return (
    <div>
      <h2>Lista de Usuarios</h2>

      <form onSubmit={addPerson}>
        <input 
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>

      <ul>
        {persons.map(person => (
          <li key={person.id}>{person.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
``
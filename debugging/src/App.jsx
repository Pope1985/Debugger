import { useState } from 'react'
import './App.css'
import UserCard from './components/UserCard'
import TodoList from './components/TodoList'
import Counter from './components/Counter'
import Stats from './components/Stats'

function App() {
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    role: 'User'
  })

  // BUG: Stats is passed as a string instead of an object
  const stats = 'invalid-stats'

  return (
    <div className="app">
      <header>
        <h1>React Debugging Demo</h1>
        <p>Inspect components, state, and props using React DevTools</p>
      </header>
      <main className="container">
        <div className="column">
          <UserCard user={user} onUserChange={setUser} />
          <Counter initialValue={5} />
        </div>
        <div className="column">
          <TodoList />
          <Stats stats={stats} />
        </div>
      </main>
    </div>
  )
}

export default App

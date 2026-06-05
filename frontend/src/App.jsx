import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import AddTaskForm from './components/AddTaskForm'
import TaskList from './components/TaskList'
import UpdateTaskForm from './components/UpdateTaskForm'
import Signup from './components/Signup'
import Login from './components/Login'
import Protected from './components/Protected'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavBar/>
      <Routes>
        <Route path='/' element={<Protected><TaskList/></Protected>}/>
        <Route path='/add' element={<Protected><AddTaskForm/></Protected>}/>
        <Route path='/update/:id' element={<UpdateTaskForm/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/Login' element={<Login/>}/>

        


      </Routes>
    </>
  )
}

export default App

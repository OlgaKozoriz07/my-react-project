import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import Counter from './Counter'
//import InputMirror from './InputMirror'
import ToDoList from './ToDoList'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToDoList />
  </StrictMode>,
)

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PlantInfo from './pages/plantInfo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <PlantInfo/>
      </>
  )
}

export default App

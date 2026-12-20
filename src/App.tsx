import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Button } from '../components/ui/button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Button variant="default" size="default">Default Button</Button>
    </>
  )
}

export default App

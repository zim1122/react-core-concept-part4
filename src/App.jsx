import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Counter from './counter' 
import Batsman from './batsman'

function App() {
  function handleClick(){
    alert('I am clicked.')
  }

  const handleClick3=()=>{
    alert('Clicked 3')
  }

  return (
    <>
      
          <h1>Get started</h1>
          <Batsman></Batsman>
          <button onClick={handleClick()}></button>
          <button>Click Me</button>
          <button onClick={handleClick3()}></button>
          <button>Click Me3</button>
          <button onClick={() => alert('click 4')}>Click Me 4</button>
          <Counter></Counter>

    </>
  )
}

export default App
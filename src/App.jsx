import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Counter from './Counter' 
import Batsman from './Batsman'
import './App.css'

function App() {
  
  function handleClick(){
    alert('I am clicked')
  }

  const handleClick3 = () => {
    alert('clicked 3')
  }
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>

      {/* <button onclick="handleClick()"> Click me</button> */}
      <button onClick={handleClick}> Click me</button>
      <button onClick={function handleClick2(){
        alert('clicked 2')
      }}> click me 2</button>
      <button onClick={handleClick3}>Click me 3</button>
      <button onClick={() => alert('click 4')}>Click me 4</button>
        
    </>
  )
}

export default App

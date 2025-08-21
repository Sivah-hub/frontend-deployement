import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='main container'>
        <h1 className='heading'>Siva</h1>  
        <section className='about=me'>
          <h2>About me</h2>
          
          <p> My name is sivanandana ,I am a full stack devoloper.currently am studying in yenepoya university.</p>
          </section> 
      <section className='interesting-thing'>
        <h1> Interesting thing</h1>
        <p></p>
      </section>
        
      </div> 
    </>
  )
}

export default App

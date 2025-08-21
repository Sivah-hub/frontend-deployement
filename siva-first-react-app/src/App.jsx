import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='main container'>
        <h1 className='heading'>Hello,Siva</h1>  
        <section className='about=me'>
          <h2>About me</h2>
          
         <p> My name is sivanandana.and am currently persuing my btech degree at yenepoya university manglr.I am in second year now.am going to start my career on full stack devoloper.now am at the beginner stage . </p>
          </section> 
      <section className='interesting-thing'>
        <h1> What I love about programming </h1>
        <p> I love programming because it lets me turn ideas into reality. There’s something magical about starting with nothing but an empty screen and ending up with a working app or solution that actually does something useful. I enjoy the challenge of solving problems—debugging might be frustrating at times, but the moment everything finally works is incredibly satisfying. For me, programming is the perfect mix of logic and creativity; it’s like building with Lego blocks, but with infinite possibilities. It keeps me learning, thinking, and pushing my limits, and I love that what I create can help others and maybe even make their lives a little easier.</p>
      </section>
   <section className='My react-goals'>
    <h2>My React goals</h2>
    <p>Build reusable components for cleaner and faster development.

Master state and props to handle dynamic data effectively.

Create responsive, interactive UIs that work well across devices.</p>
   </section>
        
      </div> 
    </>
  )
}

export default App

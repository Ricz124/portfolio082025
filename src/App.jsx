import { useState } from 'react'
import "./nav.css"
import "./App.css"

function App() {

  return (
    <>
      <div className='navBar'>
        <div className='logo'>ricardo.portifolio</div>
        <div className='navContent'>
          <ul>
            <li><a href="#">Sobre</a></li>
            <li><a href="#">Projetos</a></li>
            <li><a href="#">Experiência</a></li>
            <li><a href="#">Contato</a></li>
          </ul>
        </div>
      </div>

      <div className='mainHero'>
        <div className='introHero'>
          <div className='nameHero'>
            <span className='name'>
              teste, <span className='myName'>Teste Testando</span>
            </span>
            <span className='desc'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, quod deserunt? Dignissimos laborum, qui officia vel id eaque repudiandae beatae? Aliquid, recusandae officiis ut nesciunt doloremque eius? Culpa, adipisci dicta.
            </span>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
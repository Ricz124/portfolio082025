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
        <div className='photoHero'>
          <div>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
        <div className='introHero'>
          <span className='nameHero'></span>
          <span className='descHero'></span>
          <div className='linksHero'>
            <ul>
              <li><a href="#"></a></li>
              <li><a href="#"></a></li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
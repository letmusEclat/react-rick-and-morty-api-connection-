import './App.css'
import Title from './components/Title.jsx'
import Button from './components/Button.jsx'
import Profile from './components/Profile.jsx'
import MisDatos from './components/misDatos.jsx'
import { PerfilProvider } from './context/PerfilContext.jsx'
import BotonRollPersonaje from './context/BotonRollPersonaje.jsx'
import { useState } from 'react'

function App() {
  const logeado = false;
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <>
      <PerfilProvider>
      <div className="app-layout">
        <Title></Title>
        <Profile></Profile>

        <div className="buttons-row">
          <Button count={count} onClick={handleClick}></Button>
          <Button count={count} onClick={handleClick}></Button>
          <BotonRollPersonaje></BotonRollPersonaje>
        </div>

        <div>
          {logeado && <MisDatos />}
        </div>
      </div>
      </PerfilProvider>
    </>
  )
}

export default App
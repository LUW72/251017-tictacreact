import logo from './logo.svg';
import './App.css';
import Jatekter from './components/JatekTer';
import {useState} from 'react';
import JatekAllapot from './components/JatekAllapot';
import JatekosNevek from './components/JatekosNevek';
import { useContext } from 'react';
import { LogicContext } from './contexts/logicContext';

function App() {

  const {lista, lepesSzam, allapot, katt} = useContext(LogicContext);

  return (
    <div className="App">
      <header className="App-header">
        {/* <JatekosNevek /> */}
        <JatekAllapot jatekos={allapot}/>
        <p>{lepesSzam}. lépés</p>
      </header>
      <article>
        <Jatekter lista={lista} katt={katt}/>
      </article>
    </div>
  );
}

export default App;

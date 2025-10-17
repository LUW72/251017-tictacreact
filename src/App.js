import logo from './logo.svg';
import './App.css';
import Jatekter from './components/JatekTer';
import {useState} from 'react';
import JatekAllapot from './components/JatekAllapot';
import JatekosNevek from './components/JatekosNevek';

function App() {

  const [lepesSzam, setLepesSzam] = useState(1);
  /* let lista = [  "O", "", "", 
                  "", "X", "",
                  "", "", ""]; */
  /* Állapotkezelés reacttal */
  /* useState hookokkal kezeljük az állapotot */
  const [lista, setLista] = useState([ "", "", "", 
                                       "", "", "",
                                       "", "", ""])
  /* Ez egy olyan fgv, aminek a visszatérési értéke egy kételemű lista
  a lista első elemének értéke a változó, a másik pedig a változót beállító fgv
  A változó értékét mindig cak a beállítófüggvényénm kseresztül változtathatjuk meg*/

  const [allapot, setAllapot] = useState("X")

  function katt(index) {
    console.log(index)

    /* statek változtatása 3 lépésből áll
    1) save the actual state
    2) modifying the varaiable
    3) refreshing the state with the new value */
    const tempLista = [...lista] //mert így nem a referenciaértéket adjuk át, hanem másolja

    //console.log(lista)
    let tempAllapot = allapot;
    tempLista[index] = allapot;
    let tempLepesSzam = lepesSzam;

    if(tempAllapot == "X")
    {
      setAllapot("O")
    }
    else
    {
      setAllapot("X")
    }
    tempLepesSzam++;
    setLepesSzam(tempLepesSzam);

    setLista([...tempLista])

  }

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

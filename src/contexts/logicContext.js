import { createContext } from "react";
import { useState } from 'react';

export const LogicContext = createContext("")

export const LogicProvider = ({ children }) => {


    const [lepesSzam, setLepesSzam] = useState(1);
    const [lista, setLista] = useState(["", "", "",
                                        "", "", "",
                                        "", "", ""])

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

        if (tempAllapot == "X") 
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

    return <LogicContext.Provider value={{lista, lepesSzam, allapot, katt}}>
        {children}
    </LogicContext.Provider>
}
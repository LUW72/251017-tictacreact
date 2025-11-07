import React from 'react'
import { LogicContext } from '../contexts/logicContext';
import { useContext } from 'react';

export default function Elem(props) 
{

  const {katt} = useContext(LogicContext);

    function kattint() {
        //console.log(props.adat.kattApp)

        katt(props.index);
    }

  return (
    <div className="mezo" onClick={kattint}>
      {props.adat}
    </div>
  )
}
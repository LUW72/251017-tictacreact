import React from 'react'

export default function Elem(props) 
{

    function katt() {
        //console.log(props.adat.kattApp)

        props.katt(props.index);
    }

  return (
    <div className="mezo" onClick={katt}>
      {props.adat}
    </div>
  )
}
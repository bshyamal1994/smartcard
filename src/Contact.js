import React, { useEffect, useState } from 'react'
import { useLocation,useParams } from 'react-router-dom'

function Contact(props) {
    const params = useParams();
    const useLoc = useLocation();
    const [inputa,setUnputa] = useState('')

    useEffect(()=>{
        props.sendData(inputa)
    },[inputa])
  return (
    <div>
        <h3>Contact</h3>
        <p>{props.parentData} </p>
        <hr />
        <input type='text' 
        value={inputa} onChange={(e)=>{setUnputa(e.target.value) }} />
    </div>
  )
}

export default Contact
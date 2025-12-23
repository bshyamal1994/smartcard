import React, { useEffect, useState } from 'react'
import { useSelector,useDispatch } from 'react-redux';
import { Add, Dec, incByVal } from './features/counterSlice';
import axios from 'axios';
function Test() {
  const dispatch = useDispatch();
  const count = useSelector((state)=>state.counter.value);
  const [inpv,setinpv] = useState(0)
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [contact,setContact] = useState('');
  const handalSubmit = (e) =>{
    e.preventDefault();
    axios.post('http://localhost:4000/add',{name:name,contact:contact,email:email} )
    .then((res)=>{
      console.log(res)
    })
  }
  //useEffect(()=>{console.log(count) },[])
  return (
    <div>
      <p>{count} </p>
      <button type='button' onClick={()=>{ dispatch(Add()) }} >Inc</button>
      <button type='button' onClick={()=>{ dispatch(Dec())}}>Dec</button>
      <div>
        <input type='number' value={inpv} onChange={(e)=>{ setinpv(e.target.value) }} />
        <button type='button' onClick={()=>{ dispatch(incByVal(inpv)) }}>Inc By Val</button>
      </div>

      <hr />
      <form method='post' onSubmit={handalSubmit}>
      <div>
        <p>Name</p>
        <input type='text' value={name} onChange={(e)=>{ setName(e.target.value) }} />
      </div>
      <div>
        <p>Email</p>
        <input type='text' value={email} onChange={(e)=>{ setEmail(e.target.value) }}/>
      </div>
      <div>
        <p>Contact</p>
        <input type='text' value={contact} onChange={(e)=>{ setContact(e.target.value) }}/>
      </div>
      <div>
        <button type='submit'>Submit</button>
      </div>
      </form>
    </div>
  )
}

export default Test
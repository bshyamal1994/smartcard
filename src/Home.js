import React, { useState } from 'react'
function Home() {
  const [cfData,setCfData] = useState({
    name:'',email:'',contact:'',photo:null
  })
  
  const handalSubmit =(e) =>{
    e.preventDefault();
  }
  return (
    <div>
      <h3>Home</h3>
      <h3>Contact form</h3>
      <form method='post' action='' onSubmit={handalSubmit}>
        <div>
          <label>Name</label>
          <input type='text' value={cfData.name} 
          onChange={(e)=>{setCfData((preData)=>({...preData, name:e.target.value}))  }} />
        </div>
        <div>
          <label>Email</label>
          <input type='text' value={cfData.email}
          onChange={(e)=>{ setCfData((preData)=>({...preData,email:e.target.value})) }} />
        </div>
        <div>
          <label>Contact</label>
          <input type='text' value={cfData.contact}
          onChange={(e)=>{ setCfData((preData)=>({...preData, contact:e.target.value})) }} />
        </div>
        <div>
          <label>Photo</label>
          <input type='file'
          onChange={(e)=>{ setCfData((preData)=>({...preData, photo: e.target.files[0]})) }} />
        </div>
        <div>
          <button type='submit'>Submit</button>
        </div>
      </form>
    </div>
  )
}

export default Home
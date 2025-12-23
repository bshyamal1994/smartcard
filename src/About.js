import axios from 'axios';
import React, { useState } from 'react'


function About() {
    const [fdata,setFdata] = useState({
        name:'',email:'',contact:'',file:null
    })
    const handalSubmit = (e)=>{
        e.preventDefault();
        //console.log(fdata);

        const formData = new FormData();
        formData.append('name',fdata.name);
        formData.append('email',fdata.email);
        formData.append('contact',fdata.contact);
        formData.append('photo',fdata.file);
        axios.post('http://localhost:4000/add',formData, {
            headers: {
              'Content-Type': 'multipart/form-data'
            }
          })

        
    }
  return (
    
    <div>
       <div>
        <form method='post' onSubmit={handalSubmit}>
            <div>
                <label>Name</label>
                <input type='text' value={fdata.name}
                onChange={(e)=>{setFdata((preData)=>({...preData,name:e.target.value}))}} />
            </div>
            <div>
                <label>Email</label>
                <input type='text' value={fdata.email}
                onChange={(e)=>{setFdata((predata)=>({...predata,email:e.target.value})) }} />
            </div>
            <div>
                <label>Contact</label>
                <input type='text' value={fdata.contact}
                onChange={(e)=>{setFdata((preData)=>({...preData,contact:e.target.value})) }} />
            </div>
            <div>
                <label>Photo</label>
                <input type='file' 
                onChange={(e)=>{setFdata((preData)=>({...preData,file: e.target.files[0]})) }} />
            </div>
            <div>
                <button type='submit'>
                    Save
                </button>
            </div>
        </form>
       </div>
    </div>
  )
}

export default About
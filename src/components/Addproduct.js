import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../App.css';


const Addproduct = () => {
    const [name,setname]=useState('')
    const [price,setprice]=useState('')
    const [category,setcat]=useState('')
    const [description,setdes]=useState('')
    const [photo,setphoto]=useState('')

    const nav=useNavigate()
        const add=async(e)=>{
        e.preventDefault()
        const res=await axios.post('http://localhost:4000/addp',{name,price,category,description,photo},{headers:{"Content-Type":"multipart/form-data"}})
        nav('/card')
    }

  return (
    <div >
        <form onSubmit={add}>
        Name:<input  type="text" onChange={(e)=>setname(e.target.value)}></input><br></br><br></br>
        Price:<input type="number" onChange={(e)=>setprice(e.target.value)}></input><br></br><br></br>
        Category:<input type="text" onChange={(e)=>setcat(e.target.value)}></input><br></br><br></br>
        Description:<input type="text" onChange={(e)=>setdes(e.target.value)}></input><br></br><br></br>
        Photo:<input type="file" onChange={(e)=>setphoto(e.target.files[0])}></input><br></br><br></br>
        <input type="submit" value="Add"></input>
    </form>
    </div>
  )
}

export default Addproduct
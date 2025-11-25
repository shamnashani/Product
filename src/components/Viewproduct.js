import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Viewproduct = () => {
    const [data,setdata]=useState([])
    const fetchdata=async()=>{
        const res=await axios.get('http://localhost:4000/view')
        setdata(res.data)
    }
    useEffect(()=>{
        fetchdata()

    },[])

  return (
    <div>
            <table border={'2'}>
            <tr>
                <th>Seller Name</th>
                <th>Product Name</th>
                <th>Price</th>
                <th>Photo</th>
                <th>Category</th>
                <th>Description</th>
            </tr>
            {data.map((item,index)=>(
            <tr key={index}>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td><img src={'http://localhost:4000/'+item.photo} style={{height:'30px', width:'30px'}}></img></td>
                <td>{item.category}</td>
                <td>{item.description}</td>
            </tr>
            ))}
        </table>
    </div>
  )
}

export default Viewproduct
import  { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { Link } from 'react-router-dom'

export const ViewUsers = () => {
    const[user,setUser]=useState({
        name:"",
        username:"",
        email:""
    })
const{name,username,email}=user;

let {id}=useParams();

const loadUser=async()=>{
    const result=await axios.get(`http://localhost:8080/user/${id}`,user);
    setUser(result.data);

}
useEffect(()=>{
    loadUser();
},[])
  return (
<div className="container">
        <div className="row">
          <div className="col-md-6 offset-md-3 border rounded p-4 mt-2 shadow">
            <h2 className="text-center m-4">User Details</h2></div>
            </div>
            <div className='card'>
                <div className='card-header'>
                    Details of user id: {id}
                </div>
                <ul className='list-group list group flush'>
                    <li className='list-group-item'>
                        <b>name:</b>
                        {name}
                    </li>  <li className='list-group-item'>
                        <b>username:</b>
                        {username}
                    </li>  <li className='list-group-item'>
                        <b>Email:</b>
                        {email}
                    </li>
                </ul>
                <Link to="/" className='btn btn-primary my-2 '>Back</Link>
            </div>
            </div>
  )
}

import axios from "axios";
import { useState,useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export const EditUsers = () => {

  let redirect=useNavigate();
  const {id}=useParams();

  const[users,setUsers]=useState({
    name:"",
    username:"",
    email:""
  }
  )
  useEffect(()=>{
    loaduser();
  },[]);

  const {name,username,email}=users
  const onInputchange=(e)=>{
    setUsers({...users,[e.target.name]:e.target.value})//in here name is the name given to the iput ex. name,username,email
  }
  const submitform=async(e)=>{
    e.preventDefault();
    await axios.put(`http://localhost:8080/users/update/${id}`,users);
    redirect("/");
  }
  const loaduser=async()=>{
      const results=await axios.get(`http://localhost:8080/user/${id}`);
      setUsers(results.data);

        }
  
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-md-6 offset-md-3 border rounded p-4 mt-2 shadow">
            <h2 className="text-center m-4">Register user</h2>
            <form onSubmit={(e)=>submitform(e)}>
            <div className="mb-3">
              <label htmlFor="Name" className="form-label"></label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                name="name"
                value={name}
                onChange={(e)=>onInputchange(e)}
              ></input>
            </div>
            <div className="mb-3">
              <label htmlFor="username" className="form-label"></label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your username"
                name="username"
                value={username}
                  onChange={(e)=>onInputchange(e)}
              ></input>
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label"></label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your email"
                name="email"
                value={email}
                  onChange={(e)=>onInputchange(e)}

              ></input>
            </div>
            <button type="submit"  className="btn btn-outline-primary">Submit</button>
            <Link to="/" className="btn btn-outline-danger mx-2">cancle</Link>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

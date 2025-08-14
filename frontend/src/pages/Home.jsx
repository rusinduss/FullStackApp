import { useEffect, useState } from "react";
import axios from "axios";
import {Link, useParams} from "react-router-dom";

function Home() {
  // eslint-disable-next-line no-unused-vars
  const {id}=useParams();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);
  const loadUsers = async () => {
    const result = await axios.get("http://localhost:8080/getusers");
    setUsers(result.data);
  };
  const deleteUser=async(id)=>{
    await axios.delete(`http://localhost:8080/${id}`);
    loadUsers();
  }
  return (
    <div className="container">
      <div className="py-4">
        <table className="table border shadow">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name</th>
              <th scope="col">Username</th>
              <th scope="col">Email</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <th scope="row">{index + 1}</th>
                <td>{user.name}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>
                  <Link to={`/user/${user.id}`} className="btn btn-primary mx-2">View</Link>
                   <Link  to={`/users/update/${user.id}`}   className="btn btn-outline-primary mx-2" >Edit</Link>
                    <button className="btn btn-danger mx-2" onClick={()=>deleteUser(user.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Home;

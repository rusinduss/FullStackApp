import "./App.css"
import Navbar from './layout/Navbar'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // For dropdowns, navbar toggler, etc.
import Home from "./pages/Home";
import {BrowserRouter as Router, Routes,Route} from "react-router-dom"
import { AddUsers } from "./users/AddUsers.jsx";
import { EditUsers } from "./users/EditUsers.jsx";
import { ViewUsers } from "./users/ViewUsers.jsx";

function App() {
 

  return (
    
      <div className='App'>
        <Router>
          <Navbar/>
          <Routes >
            <Route exact path="/" element={<Home/>}/>
            <Route exact path="/Adduser" element={<AddUsers/>}/>
            <Route exact path="/users/update/:id" element={<EditUsers/>}/>
            <Route exact path="/user/:id" element={<ViewUsers/>}/>
            
          </Routes>
       
        </Router>
        
        </div>
       
    
  )
}

export default App

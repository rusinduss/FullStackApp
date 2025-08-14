
import {Link} from "react-router-dom";

export default function Navbar() {
  return (
    
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary w-100">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Full stack app
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <Link className="btn btn-outline-light" to="/Adduser">Add user</Link>
        </div>
      </nav>
    
  );
}

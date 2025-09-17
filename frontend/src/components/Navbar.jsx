import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";
import myImage from "../assets/github-mark-white.svg"; 


const Navbar = () => {
  return (
    <nav>
      <Link to="/">
        <div>
          <img
            src={myImage}
            alt="GitLab Logo"
          />
          <h3>GitLab</h3>
        </div>
      </Link>
      <div>
        <Link to="/create">
          <p>Create a Repository</p>
        </Link>
        <Link to="/profile">
          <p>Profile</p>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
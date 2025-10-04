import React from "react";
import { Link } from "react-router-dom";
import logo from '../pages/jsm.png'
const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-danger">
        <div className="container-fluid">
          <Link className="navbar-brand nav-link active" to={"/"}>
            <img src={logo} class="img-rounded" alt="Cinque Terre" height={"30px"} width={"200px"}></img>
            <spam> | ᴡᴇ ᴅᴇʟɪᴠᴇʀ Qᴜᴀʟɪᴛʏ...</spam>
          </Link>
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
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/addProduct">
                  Add Product
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/customer">
                  Billing
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/history">
                  OrderHistory
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

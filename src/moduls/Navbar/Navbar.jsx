import React from 'react'
import "./Navbar.css"

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg custom-nav">
            <div className="container">
                <img className="navbar-brand" href="#" src='images/logo.png' />
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNavDropdown">
                    <ul className="navbar-nav mx-auto">
                        <li className="nav-item custom-nav-item mx-3">
                            <a className="nav-link active" aria-current="page" href="#">Home</a>
                        </li>
                        <li className="nav-item custom-nav-item mx-3">
                            <a className="nav-link" href="#">Services</a>
                        </li>
                        <li className="nav-item custom-nav-item mx-3">
                            <a className="nav-link" href="#">Portofolio</a>
                        </li>
                        <li className="nav-item custom-nav-item mx-3">
                            <a className="nav-link" href="#">Contact</a>
                        </li>
                        <li className="nav-item custom-nav-item mx-3">
                            <a className="nav-link" href="#">About</a>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>)
}

export default Navbar
import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import logo from '../src/assets/logo.jpg'

const Navbar = () => {
  return (
    <div className='nav-container'>
      <div className='logo-section'>
        <img src={logo} alt="Logo" />
      </div>

      <div className='menu-section'>
        <ul>
          <li>
            <NavLink to="/" className={({ isActive }) => (isActive ? 'active-link' : '')}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'active-link' : '')}>About</NavLink>
          </li>
          <li>
            <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active-link' : '')}>Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'active-link' : '')}>Login</NavLink>
          </li>
        </ul>
      </div>

      <div className="button-section">
        <button>Login</button>
      </div>
    </div>
  );
};

export default Navbar;

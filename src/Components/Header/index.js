import React from 'react';
import { Link } from 'react-router-dom';
import './index.css';  // Make sure to create this CSS file for styles

const HeaderR = () => (
  <header>
    <nav>
      <ul className="nav-menu">
        <li>
          <Link className="nav-link" to="/">Home</Link>
        </li>
        <li>
          <Link className="nav-link" to="/about">About</Link>
        </li>
        <li>
          <Link className="nav-link" to="/contact">Contact</Link>
        </li>
        <li>
          <Link className="nav-link" to="/blogslist">BlogsList</Link>
        </li>
        {/* <li>
          <Link className="nav-link" to="/blogs/:id">BlogItemsdetails</Link>
        </li> */}
        {/* <li>
          <Link className="nav-link" to="/blogitems">BlogItems</Link>
        </li> */}
      </ul>
    </nav>
  </header>
);

export default HeaderR;

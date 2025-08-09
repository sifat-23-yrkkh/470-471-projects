import React from 'react';
import { Link } from 'react-router-dom';

const NavAdmin = () => {
    return (
        <div>
            <ul className="uldesign">
                <li> 
                    <Link to="/admin-dashboard">Dashboard</Link>
                </li>
                <li> 
                    <Link to="/">Home</Link>
                </li>
               
                <li>
                <Link to="/add-event">Add Event</Link>
                </li>

                <li>
                <Link to="/view-order">view order</Link>
                </li>
            </ul>
            
        </div>
    );
};

export default NavAdmin;
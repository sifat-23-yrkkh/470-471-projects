import { Link, useNavigate } from 'react-router-dom';
import './Navigation.css';
import { useContext } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import { Dropdown, DropdownItem, DropdownToggle } from 'react-bootstrap';
import NavAdmin from '../Admin/NavAdmin';
import auth from '../../Firebase/Firebase.init';

const Navigation = () => {
  const navigate = useNavigate();
  const {logout} = useContext(AuthContext);
  const user = auth.currentUser;
  const customerEmail = user?.email;

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="nabar">
      <div>
        <img
          className="imgstyl"
          src="https://www.eventbookings.com/wp-content/uploads/2024/01/eb-logo-1200x675-1.jpg"
          alt="Logo not found"
        />
      </div>

      <ul className="uldesign">

                {!user ? (
            <li>
                <Link to="/">Home</Link>
            </li>
            ) : (
            customerEmail === "admin@gmail.com" ? (
                <>
                
                <NavAdmin />
                </>
            ) : (
                <>
                 <li>
                <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/viewEvent">Book Now</Link>
                </li>
                <li>
                    <Link to="/my-bookings">My-Event</Link>
                </li>
                <li>
                    <Link to="/addTocart">AddToCart</Link>
                </li>
                </>
            )
            )}


      </ul>

      <div>
        <ul className="uldesign">
          {!user ? (
            <>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/register">Register</Link>
              </li>
            </>
          ) : (
            <li className="dropdown">
              <Dropdown>
                    <DropdownToggle variant="success" id="dropdown-basic">
                        User
                    </DropdownToggle>

                    <Dropdown.Menu>
                        <DropdownItem href="/account">Account</DropdownItem>
                        <DropdownItem onClick={handleLogout} style={{ cursor: 'pointer' }}>logout</DropdownItem>
                        {/* <Dropdown.Item href="#/action-3">Something else</Dropdown.Item> */}
                    </Dropdown.Menu>
                </Dropdown>

            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navigation;

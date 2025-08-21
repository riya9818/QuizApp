import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext, type IAuthContext } from "../../App";
import "../styles/Navbar.css"; // Add this import
function Navbar() {
  const { isAuth, role, setAuthState } = useContext<IAuthContext>(AuthContext);

  const logoutHandler = () => {
    localStorage.removeItem("accessToken");
    window.location.reload();
  };

  // Add body class for padding when component mounts
  React.useEffect(() => {
    document.body.classList.add('with-navbar');
    return () => {
      document.body.classList.remove('with-navbar');
    };
  }, []);

  return (
    <div className="navbar-container">
      <nav className="navbar">
        {/* Brand/Logo Section */}
        <NavLink to="/" className="navbar-brand">
          <span className="logo-text">QuizApp</span>
        </NavLink>

        {/* Navigation Links */}
        <div className="navbar-links">
          <NavLink 
            to="/" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>
          
          <NavLink 
            to="/about" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            About
          </NavLink>

          {isAuth ? (
            <>
              <NavLink 
                to="/questionset/list" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Question Sets
              </NavLink>

              {role === "admin" && (
                <NavLink 
                  to="/admin/questionset/create" 
                  className={({ isActive }) => `nav-link admin-link ${isActive ? 'active' : ''}`}
                >
                  Create Set
                </NavLink>
              )}

              <NavLink 
                to="/profile" 
                className={({ isActive }) => `nav-link profile-link ${isActive ? 'active' : ''}`}
              >
                Profile
              </NavLink>
              
              <button onClick={logoutHandler} className="logout-btn">
                Sign Out
              </button>
            </>
          ) : (
            <div className="auth-buttons">
              <NavLink 
                to="/login" 
                className="auth-link"
              >
                Sign In
              </NavLink>
              
              <NavLink 
                to="/register" 
                className="auth-link register-btn"
              >
                Get Started
              </NavLink>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
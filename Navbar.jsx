import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "./authSlice";
import { auth } from "./firebase";

const Navbar = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const handleLogout = () => {
    auth.signOut(); //firebased function
    dispatch(logout());
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">
        XpressCart
      </Link>
      <div className="navbar-nav">
        <Link className="nav-link" to="/">
          Products
        </Link>
        <Link className="nav-link" to="/cart">
          Cart
        </Link>
        {isLoggedIn && (
          <Link className="nav-link" to="/order">
            My Order
          </Link>
        )}
      </div>
      <div className="d-flex">
        {isLoggedIn ? (
          <>
            <span className="navbar-text text-white me-2">
              Hi, {user.email}
            </span>
            <button
              className="btn btn-outline-light btn-sm"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline-light btn-sm me-2">
              Login
            </Link>
            <Link to="/register" className="btn btn-outline-light btn-sm me-2">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

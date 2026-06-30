import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaUserCircle,
  FaTachometerAlt,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  const cartItems =
    JSON.parse(localStorage.getItem("cart")) || [];

  const user = JSON.parse(localStorage.getItem("user"));

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-black text-white z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 h-20">

          <h1 className="text-2xl font-bold">
            SHELBY'S E-COM
          </h1>

          <div
            className="md:hidden text-2xl cursor-pointer"
            onClick={toggleMenu}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </div>

          <div className="hidden md:flex items-center gap-8">

            <Link to="/">Home</Link>

            <Link to="/products">Products</Link>

            <Link to="/about">About</Link>

            <Link to="/contact">Contact</Link>

            <Link
              to="/cart"
              className="flex items-center gap-1"
            >
              <FaShoppingCart />
              ({cartItems.length})
            </Link>
            <Link
  to="/wishlist"
  className="hover:text-cyan-400 duration-300"
>
  ❤️ Wishlist
</Link>

            {!user ? (
              <Link to="/login">
                Login
              </Link>
            ) : (
              <>
                {user.role === "admin" ? (
                  <Link
                    to="/admin"
                    className="flex items-center gap-2"
                  >
                    <FaTachometerAlt />
                    Dashboard
                  </Link>
                ) : (
                  <>
                    <Link to="/myorders">
                      My Orders
                    </Link>

                    <div className="flex items-center gap-2">
                      <FaUserCircle />
                      {user.name}
                    </div>
                  </>
                )}

                <button
                  onClick={logout}
                  className="flex items-center gap-2 text-red-400"
                >
                  <FaSignOutAlt />
                  Logout
                </button>
              </>
            )}
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden flex flex-col gap-5 px-6 pb-6 bg-black">

            <Link to="/">Home</Link>

            <Link to="/products">Products</Link>

            <Link to="/about">About</Link>

            <Link to="/contact">Contact</Link>

            <Link to="/cart">
              Cart ({cartItems.length})
            </Link>
            <Link
  onClick={toggleMenu}
  to="/wishlist"
>
  ❤️ Wishlist
</Link>

<Link to="/payments">
  Payments
</Link>

            {!user ? (
              <Link to="/login">
                Login
              </Link>
            ) : (
              <>
                {user.role === "admin" ? (
                  <Link to="/admin">
                    Dashboard
                  </Link>
                ) : (
                  <>
                    <Link to="/myorders">
                      My Orders
                    </Link>
                  </>
                )}

                <button
                  onClick={logout}
                  className="text-red-400"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        )}
      </nav>

      <div className="h-20"></div>
    </>
  );
}

export default Navbar;
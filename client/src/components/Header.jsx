import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Header = () => {
  const { userInfo, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);

  return (
    <header className="bg-gray-900 text-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-orange-500">
          Amazon Clone
        </Link>

        {/* Search Bar (placeholder) */}
        <div className="flex-1 max-w-lg mx-4">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-4 py-2 rounded-lg text-gray-900"
          />
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center space-x-4">
          {userInfo ? (
            <>
              <span className="hidden sm:block">Hello, {userInfo.name}</span>
              <Link to="/profile" className="hover:text-orange-500">
                Profile
              </Link>
              {userInfo.isAdmin && (
                <Link to="/admin/products" className="hover:text-orange-500">
                  Admin
                </Link>
              )}
              <Link to="/cart" className="hover:text-orange-500">
                Cart ({cartCount})
              </Link>
              <button
                onClick={logout}
                className="hover:text-orange-500 bg-transparent border-none cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-orange-500">
                Login
              </Link>
              <Link to="/register" className="hover:text-orange-500">
                Register
              </Link>
              <Link to="/cart" className="hover:text-orange-500">
                Cart ({cartCount})
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;

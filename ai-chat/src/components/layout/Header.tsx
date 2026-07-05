import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="flex items-center gap-5 p-4 bg-slate-800 text-white">
      <Link to="/">Home</Link>

      {user ? (
        <>
          <Link to="/chat">Chat</Link>

          <span>{user.email}</span>

          <button
            onClick={handleLogout}
            className="hover:text-red-400"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>

          <Link to="/register">Register</Link>
        </>
      )}
    </header>
  );
};

export default Header;
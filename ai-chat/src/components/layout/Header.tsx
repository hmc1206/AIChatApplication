import { Link } from "react-router-dom";

const Header = () => {
    return (
        <header className="flex gap-5 p-4 bg-slate-800 text-white">
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/chat">Chat</Link>
        </header>
    )
}

export default Header;
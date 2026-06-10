import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext"
export const Navbar = () => {
    const { user, logout } = useAuth()
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">ReactShop</Link>
                <div className="navbar-links">
                    <Link to="/" className="navbar-link">Home</Link>
                    <Link to="/checkout" className="navbar-link">Cart</Link>
                </div>
                <div className="navbar-auth">
                    {
                        user ? (
                            <div className="navbar-auth-links">
                                <span >{user.email}</span>
                                <button className="btn btn-secondary" onClick={logout}>Logout</button>
                            </div>
                        ) : (
                            <div className="navbar-user">
                                <Link to="/auth" className="btn btn-secondary">Login</Link>
                                <Link to="/auth" className="btn btn-primary">Register</Link>
                            </div>
                        )
                    }
                </div>
            </div>
        </nav>
    )
}

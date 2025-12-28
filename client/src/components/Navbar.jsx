import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaUser, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cart } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={{ background: 'var(--white)', padding: '1rem 2rem', boxShadow: 'var(--shadow)', position: 'sticky', top: 0, zIndex: 100 }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    SRU Canteen
                </Link>

                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>

                    {user?.role === 'admin' && (
                        <Link to="/admin" style={{ fontWeight: '500' }}>Dashboard</Link>
                    )}
                    {user?.role === 'user' && (
                        <Link to="/my-orders" style={{ fontWeight: '500' }}>My Orders</Link>
                    )}

                    <Link to="/cart" style={{ position: 'relative', fontSize: '1.2rem', color: 'var(--dark)' }}>
                        <FaShoppingCart />
                        {cart.length > 0 && (
                            <span style={{
                                position: 'absolute', top: '-8px', right: '-10px',
                                background: 'var(--primary)', color: 'white',
                                fontSize: '0.7rem', padding: '2px 6px', borderRadius: '50%'
                            }}>
                                {cart.length}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '0.9rem', color: 'gray' }}>Hello, {user.name}</span>
                            <button onClick={handleLogout} className="btn-outline" style={{ padding: '5px 10px', fontSize: '0.8rem' }}>
                                <FaSignOutAlt />
                            </button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <Link to="/login" className="btn btn-outline" style={{ padding: '8px 16px' }}>Login</Link>
                            <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px' }}>Sign Up</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

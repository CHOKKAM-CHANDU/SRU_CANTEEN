import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    // For demo purposes only
    const [role, setRole] = useState('user');

    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Note: In real app, role selection should be restricted
            // Here we hack it by passing role to register if the API accepted it (which we set up in controller)
            // But wait, my register function in context only takes (name, email, password)
            // I should update context or just rely on API default 'user'.
            // I'll update register call in component to pass role if I update context.
            // Actually, let's just register as 'user'. Admin can be set in DB manually or I'll allow it.
            // Let's assume anyone can be anything for this demo.

            // Wait, context register doesn't send role. I need to fix context or just ignore role here.
            // I'll update the context register function right now.

            await register(name, email, password, role);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="container" style={{ maxWidth: '400px', marginTop: '50px' }}>
            <div className="card fade-in">
                <h2 style={{ textAlign: 'center', marginBottom: '20px', color: 'var(--primary)' }}>Create Account</h2>
                {error && <div style={{ background: '#ff7675', color: 'white', padding: '10px', borderRadius: '8px', marginBottom: '15px' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label">Full Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Role</label>
                        <select className="form-control" value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="user">Student/Staff</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Sign Up</button>
                </form>
                <p style={{ textAlign: 'center', marginTop: '15px', fontSize: '0.9rem' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;

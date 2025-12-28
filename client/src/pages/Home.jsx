import { useEffect, useState } from 'react';
import api from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const [items, setItems] = useState([]);
    const [filteredItems, setFilteredItems] = useState([]);
    const { addToCart } = useCart();
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('All');

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const res = await api.get('/items');
                setItems(res.data);
                setFilteredItems(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchItems();
    }, []);

    useEffect(() => {
        let result = items;
        if (category !== 'All') {
            result = result.filter(item => item.category === category);
        }
        if (searchTerm) {
            result = result.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
        }
        setFilteredItems(result);
    }, [items, category, searchTerm]);

    const categories = ['All', 'Snacks', 'Main Course', 'Drinks'];

    if (loading) return <div className="container" style={{ textAlign: 'center', marginTop: '50px' }}>Loading menu...</div>;

    return (
        <div className="container" style={{ padding: '40px 20px' }}>
            <h1 className="fade-in" style={{ textAlign: 'center', marginBottom: '20px', color: 'var(--dark)' }}>Our Menu</h1>

            {/* Search and Filter Section */}
            <div className="fade-in" style={{ marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                <input
                    type="text"
                    placeholder="Search for food..."
                    className="form-control"
                    style={{ maxWidth: '400px' }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`btn ${category === cat ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => setCategory(cat)}
                            style={{ borderRadius: '20px', padding: '8px 20px' }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {filteredItems.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#636e72' }}>No items found.</div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
                    {filteredItems.map(item => (
                        <div key={item._id} className="card fade-in">
                            <div style={{ height: '200px', background: '#ecf0f1', borderRadius: '12px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {item.image ? (
                                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <span style={{ color: '#bdc3c7' }}>No Image</span>
                                )}
                            </div>

                            <div style={{ padding: '15px 0' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                    <h3 style={{ fontSize: '1.2rem' }}>{item.name}</h3>
                                    <span style={{ fontWeight: 'bold', color: 'var(--primary)', fontSize: '1.1rem' }}>₹{item.price}</span>
                                </div>
                                <p style={{ color: '#636e72', fontSize: '0.9rem', marginBottom: '15px', minHeight: '40px' }}>{item.description}</p>

                                {item.isAvailable ? (
                                    <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => addToCart(item)}>
                                        Add to Cart
                                    </button>
                                ) : (
                                    <button className="btn" style={{ width: '100%', background: '#b2bec3', color: 'white', cursor: 'not-allowed' }} disabled>
                                        Out of Stock
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;

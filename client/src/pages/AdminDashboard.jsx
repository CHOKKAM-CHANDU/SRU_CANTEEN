import { useEffect, useState } from 'react';
import api from '../api';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('orders');
    const [orders, setOrders] = useState([]);
    const [items, setItems] = useState([]);

    // New Item Form
    const [newItem, setNewItem] = useState({ name: '', price: '', category: '', description: '' });

    useEffect(() => {
        fetchOrders();
        fetchItems();

        socket.on('newOrder', (order) => {
            setOrders(prev => [order, ...prev]);
            alert('New Order Received!');
        });

        return () => {
            socket.off('newOrder');
        };
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await api.get('/orders');
            setOrders(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchItems = async () => {
        try {
            const res = await api.get('/items');
            setItems(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            const res = await api.put(`/orders/${id}/status`, { status });
            setOrders(prev => prev.map(o => o._id === id ? res.data : o));
        } catch (err) {
            console.error(err);
        }
    };

    const addItem = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/items', newItem);
            setItems([...items, res.data]);
            setNewItem({ name: '', price: '', category: '', description: '' });
            alert('Item added');
        } catch (err) {
            console.error(err);
        }
    };

    const toggleAvailability = async (id, currentStatus) => {
        // I didn't implement specialized toggle route, but update works
        try {
            const res = await api.put(`/items/${id}`, { isAvailable: !currentStatus });
            setItems(prev => prev.map(i => i._id === id ? res.data : i));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container" style={{ padding: '40px 20px' }}>
            <h1 style={{ marginBottom: '30px' }}>Admin Dashboard</h1>

            <div style={{ marginBottom: '30px', borderBottom: '2px solid var(--gray)' }}>
                <button
                    onClick={() => setActiveTab('orders')}
                    style={{ padding: '10px 20px', fontSize: '1.1rem', borderBottom: activeTab === 'orders' ? '3px solid var(--primary)' : 'none', fontWeight: activeTab === 'orders' ? 'bold' : 'normal', background: 'none' }}
                >
                    Live Orders
                </button>
                <button
                    onClick={() => setActiveTab('menu')}
                    style={{ padding: '10px 20px', fontSize: '1.1rem', borderBottom: activeTab === 'menu' ? '3px solid var(--primary)' : 'none', fontWeight: activeTab === 'menu' ? 'bold' : 'normal', background: 'none' }}
                >
                    Manage Menu
                </button>
            </div>

            {activeTab === 'orders' && (
                <div className="fade-in">
                    <div style={{ display: 'grid', gap: '20px' }}>
                        {orders.map(order => (
                            <div key={order._id} className="card" style={{ borderLeft: `5px solid ${order.status === 'pending' ? 'orange' : order.status === 'ready' ? 'green' : 'gray'}` }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div>
                                        <h3 style={{ fontSize: '1.1rem' }}>Order #{order._id.slice(-6).toUpperCase()}</h3>
                                        <p style={{ color: 'gray', fontSize: '0.9rem' }}>User: {order.user?.name || 'Unknown'}</p>
                                        <p style={{ fontWeight: 'bold' }}>Total: ₹{order.totalAmount}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <span style={{
                                            padding: '5px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold',
                                            background: order.status === 'pending' ? '#ffeaa7' : order.status === 'ready' ? '#55efc4' : '#dfe6e9',
                                            color: order.status === 'pending' ? '#d35400' : order.status === 'ready' ? '#00b894' : '#636e72'
                                        }}>
                                            {order.status.toUpperCase()}
                                        </span>
                                        <div style={{ marginTop: '10px', display: 'flex', gap: '5px' }}>
                                            {order.status !== 'completed' && (
                                                <>
                                                    {order.status === 'pending' && <button className="btn btn-outline" style={{ padding: '5px' }} onClick={() => updateStatus(order._id, 'preparing')}>Prepare</button>}
                                                    {order.status === 'preparing' && <button className="btn btn-outline" style={{ padding: '5px' }} onClick={() => updateStatus(order._id, 'ready')}>Ready</button>}
                                                    {order.status === 'ready' && <button className="btn btn-primary" style={{ padding: '5px' }} onClick={() => updateStatus(order._id, 'completed')}>Complete</button>}
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px dashed #dfe6e9' }}>
                                    {order.items.map((item, idx) => (
                                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                            <span>{item.quantity}x {item.name}</span>
                                            <span>₹{item.price * item.quantity}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'menu' && (
                <div className="fade-in">
                    <div className="card" style={{ marginBottom: '30px' }}>
                        <h3>Add New Item</h3>
                        <form onSubmit={addItem} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
                            <input className="form-control" placeholder="Item Name" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} required />
                            <input className="form-control" placeholder="Price" type="number" value={newItem.price} onChange={e => setNewItem({ ...newItem, price: e.target.value })} required />
                            <input className="form-control" placeholder="Category" value={newItem.category} onChange={e => setNewItem({ ...newItem, category: e.target.value })} required />
                            <input className="form-control" placeholder="Description" value={newItem.description} onChange={e => setNewItem({ ...newItem, description: e.target.value })} />
                            <button className="btn btn-primary" style={{ gridColumn: 'span 2' }}>Add Item</button>
                        </form>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                        {items.map(item => (
                            <div key={item._id} className="card" style={{ opacity: item.isAvailable ? 1 : 0.6, display: 'flex', flexDirection: 'column' }}>
                                <div style={{ height: '150px', background: '#ecf0f1', borderRadius: '8px', marginBottom: '15px', overflow: 'hidden' }}>
                                    {item.image ? (
                                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#bdc3c7' }}>No Image</div>
                                    )}
                                </div>

                                <div style={{ marginBottom: 'auto' }}>
                                    <h4 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{item.name}</h4>
                                    <p style={{ color: 'var(--primary)', fontWeight: 'bold' }}>₹{item.price}</p>
                                    <p style={{ color: 'gray', fontSize: '0.9rem' }}>{item.category}</p>
                                </div>

                                <button
                                    className={`btn ${item.isAvailable ? 'btn-outline' : 'btn-primary'}`}
                                    style={{ marginTop: '15px', width: '100%' }}
                                    onClick={() => toggleAvailability(item._id, item.isAvailable)}
                                >
                                    {item.isAvailable ? 'Mark Unavailable' : 'Mark Available'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;

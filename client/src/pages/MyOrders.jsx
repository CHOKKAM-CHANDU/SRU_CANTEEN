import { useEffect, useState } from 'react';
import api from '../api';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

const MyOrders = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();

        // Listen for updates
        socket.on('orderStatusUpdate', (updatedOrder) => {
            setOrders(prev => prev.map(o => o._id === updatedOrder._id ? updatedOrder : o));
        });

        return () => {
            socket.off('orderStatusUpdate');
        };
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await api.get('/orders/myorders');
            setOrders(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container" style={{ padding: '40px 20px' }}>
            <h1 className="fade-in" style={{ marginBottom: '30px' }}>My Orders</h1>

            {orders.length === 0 ? (
                <p>No orders found.</p>
            ) : (
                <div style={{ display: 'grid', gap: '20px' }}>
                    {orders.map(order => (
                        <div key={order._id} className="card fade-in">
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.2rem' }}>Order #{order._id.slice(-6).toUpperCase()}</h3>
                                    <span style={{ fontSize: '0.9rem', color: 'gray' }}>{new Date(order.createdAt).toLocaleString()}</span>
                                </div>
                                <div>
                                    <span style={{
                                        padding: '5px 15px', borderRadius: '20px', fontWeight: 'bold',
                                        background: order.status === 'pending' ? '#ffeaa7' : order.status === 'ready' ? '#55efc4' : order.status === 'completed' ? '#dfe6e9' : '#fab1a0',
                                        color: order.status === 'pending' ? '#d35400' : order.status === 'ready' ? '#00b894' : order.status === 'completed' ? '#636e72' : '#d63031'
                                    }}>
                                        {order.status.toUpperCase()}
                                    </span>
                                </div>
                            </div>

                            <div style={{ padding: '15px', background: '#f1f2f6', borderRadius: '8px' }}>
                                {order.items.map((item, idx) => (
                                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                        <span>{item.quantity}x {item.name}</span>
                                        <span>₹{item.price * item.quantity}</span>
                                    </div>
                                ))}
                                <div style={{ borderTop: '1px solid #dfe6e9', marginTop: '10px', paddingTop: '10px', textAlign: 'right', fontWeight: 'bold' }}>
                                    Total: ₹{order.totalAmount}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyOrders;

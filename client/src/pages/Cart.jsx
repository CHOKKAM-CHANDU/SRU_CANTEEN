import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useState } from 'react';
import PaymentModal from '../components/PaymentModal';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showPayment, setShowPayment] = useState(false);

    const handleCheckoutClick = () => {
        if (!user) return navigate('/login');
        setShowPayment(true);
    };

    const handlePaymentSuccess = async () => {
        setLoading(true);
        try {
            const orderData = {
                items: cart.map(item => ({
                    menuItem: item._id,
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                totalAmount: total
            };

            await api.post('/orders', orderData);
            clearCart();
            setShowPayment(false);
            navigate('/my-orders');
        } catch (err) {
            console.error(err);
            alert('Order failed');
            setShowPayment(false);
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) return (
        <div className="container" style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Your cart is empty</h2>
            <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => navigate('/')}>
                Browse Menu
            </button>
        </div>
    );

    return (
        <div className="container" style={{ padding: '40px 20px', maxWidth: '800px' }}>
            <h1 className="fade-in" style={{ marginBottom: '30px' }}>Your Cart</h1>
            <div className="card fade-in">
                {cart.map(item => (
                    <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--gray)', padding: '15px 0' }}>
                        <div>
                            <h3 style={{ fontSize: '1.1rem' }}>{item.name}</h3>
                            <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>₹{item.price}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <button className="btn btn-outline" style={{ padding: '5px 10px' }} onClick={() => updateQuantity(item._id, item.quantity - 1)}>-</button>
                                <span>{item.quantity}</span>
                                <button className="btn btn-outline" style={{ padding: '5px 10px' }} onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                            </div>
                            <button style={{ color: '#ff7675', background: 'none' }} onClick={() => removeFromCart(item._id)}>Remove</button>
                        </div>
                    </div>
                ))}

                <div style={{ marginTop: '30px', textAlign: 'right' }}>
                    <h2 style={{ marginBottom: '20px' }}>Total: ₹{total}</h2>
                    <button
                        className="btn btn-primary"
                        onClick={handleCheckoutClick}
                        disabled={loading}
                        style={{ padding: '12px 30px', fontSize: '1.1rem' }}
                    >
                        Checkout
                    </button>
                </div>
            </div>

            {showPayment && (
                <PaymentModal
                    total={total}
                    onClose={() => setShowPayment(false)}
                    onPaymentSuccess={handlePaymentSuccess}
                />
            )}
        </div>
    );
};

export default Cart;

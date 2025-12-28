import { useState } from 'react';
import { FaCreditCard, FaLock, FaCheckCircle } from 'react-icons/fa';

const PaymentModal = ({ total, onClose, onPaymentSuccess }) => {
    const [processing, setProcessing] = useState(false);
    const [success, setSuccess] = useState(false);

    const handlePay = (e) => {
        e.preventDefault();
        setProcessing(true);

        // Simulate payment delay
        setTimeout(() => {
            setProcessing(false);
            setSuccess(true);
            setTimeout(() => {
                onPaymentSuccess();
            }, 1000);
        }, 2000);
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center',
            zIndex: 1000, backdropFilter: 'blur(5px)'
        }}>
            <div className="card fade-in" style={{ width: '400px', background: 'white', position: 'relative' }}>
                {!success ? (
                    <>
                        <div style={{ borderBottom: '1px solid #dfe6e9', paddingBottom: '15px', marginBottom: '20px' }}>
                            <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <FaLock style={{ color: 'var(--primary)' }} /> Secure Payment
                            </h2>
                        </div>

                        <form onSubmit={handlePay}>
                            <div className="input-group">
                                <label className="input-label">Card Number</label>
                                <div style={{ position: 'relative' }}>
                                    <FaCreditCard style={{ position: 'absolute', left: '12px', top: '14px', color: '#b2bec3' }} />
                                    <input type="text" className="form-control" placeholder="0000 0000 0000 0000" style={{ paddingLeft: '40px' }} required maxLength="19" />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div className="input-group">
                                    <label className="input-label">Expiry</label>
                                    <input type="text" className="form-control" placeholder="MM/YY" required maxLength="5" />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">CVV</label>
                                    <input type="password" className="form-control" placeholder="123" required maxLength="3" />
                                </div>
                            </div>

                            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Total: ₹{total}</span>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button type="button" className="btn btn-outline" onClick={onClose} disabled={processing}>Cancel</button>
                                    <button type="submit" className="btn btn-primary" disabled={processing}>
                                        {processing ? 'Processing...' : 'Pay Now'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </>
                ) : (
                    <div style={{ textAlign: 'center', padding: '30px 0' }}>
                        <FaCheckCircle style={{ fontSize: '4rem', color: '#2ecc71', marginBottom: '20px' }} className="fade-in" />
                        <h2 style={{ color: 'var(--dark)' }}>Payment Successful!</h2>
                        <p style={{ color: 'gray' }}>Redirecting to your orders...</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PaymentModal;

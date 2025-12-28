let orders = [];

exports.createOrder = async (req, res) => {
    try {
        const { items, totalAmount } = req.body;

        // Find user name for mock populate (optional)
        // const user = ... (need to access authController users? simplistic way: just use req.user data)

        const newOrder = {
            _id: Date.now().toString(),
            user: { _id: req.user.id, name: 'Student', email: 'student@example.com' }, // Mock populated user
            items,
            totalAmount,
            status: 'pending',
            paymentStatus: 'paid',
            createdAt: new Date()
        };

        orders.unshift(newOrder); // Add to top

        const io = req.app.get('io');
        // Emit new order
        io.emit('newOrder', newOrder);

        res.status(201).json(newOrder);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getUserOrders = async (req, res) => {
    // In real app we match by ID, here we assume all orders for demo or match ID
    const myOrders = orders.filter(o => o.user._id === req.user.id);
    res.json(myOrders);
};

exports.getAllOrders = async (req, res) => {
    res.json(orders);
};

exports.updateOrderStatus = async (req, res) => {
    const { status } = req.body;
    const order = orders.find(o => o._id === req.params.id);
    if (order) {
        order.status = status;
        const io = req.app.get('io');
        io.emit('orderStatusUpdate', order); // Changed event name to match client
        res.json(order);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

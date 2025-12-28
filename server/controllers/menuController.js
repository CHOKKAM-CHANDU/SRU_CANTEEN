let items = [
    { _id: '1', name: 'Veg Burger', price: 50, category: 'Snacks', description: 'Fresh veggie patty', isAvailable: true, image: '/images/burger.png' },
    { _id: '2', name: 'Chicken Biryani', price: 150, category: 'Main Course', description: 'Authentic Hyderabadi style', isAvailable: true, image: '/images/biryani.png' },
    { _id: '3', name: 'Coke', price: 40, category: 'Drinks', description: 'Chilled', isAvailable: true, image: '/images/coke.png' }
];

exports.getAllItems = async (req, res) => {
    res.json(items);
};

exports.addItem = async (req, res) => {
    const newItem = { _id: Date.now().toString(), ...req.body, isAvailable: true };
    items.push(newItem);
    res.status(201).json(newItem);
};

exports.updateItem = async (req, res) => {
    const { id } = req.params;
    const index = items.findIndex(i => i._id === id);
    if (index !== -1) {
        items[index] = { ...items[index], ...req.body };
        res.json(items[index]);
    } else {
        res.status(404).json({ message: 'Item not found' });
    }
};

exports.deleteItem = async (req, res) => {
    items = items.filter(i => i._id !== req.params.id);
    res.json({ message: 'Item deleted' });
};

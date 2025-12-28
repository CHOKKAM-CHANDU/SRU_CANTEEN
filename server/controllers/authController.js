const jwt = require('jsonwebtoken');

// In-memory mock data
let users = [];

exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (users.find(u => u.email === email)) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const newUser = {
            _id: Date.now().toString(),
            name,
            email,
            password, // In real app, hash this!
            role: role || 'user'
        };
        users.push(newUser);

        console.log('--- Current Users in Memory ---');
        console.log(users);
        console.log('-------------------------------');

        res.status(201).json({ message: 'User created successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = users.find(u => u.email === email);

        if (!user || user.password !== password) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: '1d' }
        );

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

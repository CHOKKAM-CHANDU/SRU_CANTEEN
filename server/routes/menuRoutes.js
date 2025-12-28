const express = require('express');
const router = express.Router();
const { getAllItems, addItem, updateItem, deleteItem } = require('../controllers/menuController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', getAllItems);
router.post('/', protect, admin, addItem);
router.put('/:id', protect, admin, updateItem);
router.delete('/:id', protect, admin, deleteItem);

module.exports = router;

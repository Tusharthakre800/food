const express = require('express');
const orderController = require('../controller/order.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/order', authMiddleware.authusermiddleware, orderController.createOrder);
router.get('/order-list', authMiddleware.authusermiddleware, orderController.getOrderList);
router.post('/discount', authMiddleware.authusermiddleware, orderController.applyDiscountCode);
router.post('/order-cancel', authMiddleware.authusermiddleware, orderController.cancelOrder);

module.exports = router;

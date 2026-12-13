const orderModel = require('../models/order.model');
const orderCancelModel = require('../models/ordercancel.model');
const discountModel = require('../models/discount.model');

async function createOrder(req, res) {
    try {
        const { foodPartnerId, items, totalPrice, address } = req.body;
        const order = await orderModel.create({
            userId: req.user._id,
            foodPartnerId,
            items,
            totalPrice,
            address,
        });

        res.status(201).json({ message: 'Order placed successfully', order });
    } catch (error) {
        res.status(500).json({ message: 'Error placing order', error: error.message });
    }
}

async function getOrderList(req, res) {
    try {
        const orders = await orderModel.find({ userId: req.user._id })
            .populate('foodPartnerId', 'fullname');
        res.status(200).json({ message: 'Order list fetched successfully', orders });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching order list', error: error.message });
    }
}

async function applyDiscountCode(req, res) {
    try {
        const { discountCode, orderTotal } = req.body;
        const parsedOrderTotal = Number(orderTotal);

        if (discountCode === 'tusharthakre800') {
            if (!Number.isFinite(parsedOrderTotal) || parsedOrderTotal <= 0) {
                return res.status(400).json({ message: 'A valid order total is required' });
            }

            const discountPercent = Math.floor(Math.random() * 6) + 10;
            const discountAmount = Number(
                (parsedOrderTotal * discountPercent / 100).toFixed(2)
            );

            return res.status(200).json({
                message: 'Discount code applied successfully',
                discount: {
                    code: 'tusharthakre800',
                    discountPercent,
                    discountAmount,
                    minOrderAmount: 0
                }
            });
        }

        const discount = await discountModel.findOne({ code: discountCode });
        if (!discount) {
            return res.status(404).json({ message: 'Discount code not found' });
        }
        res.status(200).json({ message: 'Discount code applied successfully', discount });
    } catch (error) {
        res.status(500).json({ message: 'Error applying discount code', error: error.message });
    }
}

async function cancelOrder(req, res) {
    try {
        const { orderId, cancelReason } = req.body;
        const userId = req.user._id;

        if (!orderId || !cancelReason) {
            return res.status(400).json({ message: 'Order ID and cancellation reason are required' });
        }

        const order = await orderModel.findOne({ _id: orderId, userId });
        if (!order) {
            return res.status(404).json({ message: 'Order not found or unauthorized' });
        }

        if (order.status === 'cancelled') {
            return res.status(400).json({ message: 'Order is already cancelled' });
        }

        const cancellation = await orderCancelModel.create({
            orderId,
            userId,
            cancelReason
        });

        order.status = 'cancelled';
        await order.save();

        res.status(201).json({
            message: 'Order cancelled successfully',
            cancellation
        });
    } catch (error) {
        console.error("Error in cancelOrder:", error);
        res.status(500).json({ message: 'Error cancelling order', error: error.message });
    }
}

module.exports = {
    createOrder,
    getOrderList,
    applyDiscountCode,
    cancelOrder,
};

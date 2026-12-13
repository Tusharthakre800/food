const express = require('express');
const foodItemRoutes = require('./food-item.routes');
const interactionRoutes = require('./interaction.routes');
const orderRoutes = require('./order.routes');
const userRoutes = require('./user.routes');
const foodpartnerController = require('../controller/foodpartner.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

router.use('/', foodItemRoutes);
router.use('/', interactionRoutes);
router.use('/', orderRoutes);
router.use('/', userRoutes);

router.get(
    '/profile',
    authMiddleware.authfoodpartnermiddleware,
    foodpartnerController.getMyPartnerProfile
);

module.exports = router;

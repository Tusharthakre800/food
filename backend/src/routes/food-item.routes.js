const express = require('express');
const multer = require('multer');
const foodController = require('../controller/food.controller');
const authMiddleware = require('../middleware/auth.middleware');

const upload = multer({ storage: multer.memoryStorage() });
const router = express.Router();

router.post(
    '/',
    authMiddleware.authfoodpartnermiddleware,
    upload.single('video'),
    foodController.createFoodItem
);

router.post(
    '/create-food',
    authMiddleware.authfoodpartnermiddleware,
    upload.single('video'),
    foodController.createFoodItem
);

router.get('/', authMiddleware.authusermiddleware, foodController.getFoodItems);
router.get('/search', authMiddleware.authusermiddleware, foodController.searchFoodItems);

router.put(
    '/:id',
    authMiddleware.authfoodpartnermiddleware,
    upload.single('video'),
    foodController.updateFoodItem
);

router.delete(
    '/:id',
    authMiddleware.authfoodpartnermiddleware,
    foodController.deleteFoodItem
);

module.exports = router;

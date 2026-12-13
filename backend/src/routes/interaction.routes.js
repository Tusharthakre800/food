const express = require('express');
const interactionController = require('../controller/interaction.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/like', authMiddleware.authusermiddleware, interactionController.likeFoodItem);
router.post('/save', authMiddleware.authusermiddleware, interactionController.saveFood);
router.post('/comment', authMiddleware.authusermiddleware, interactionController.postComment);
router.get('/comments/:foodId', authMiddleware.authusermiddleware, interactionController.getComments);
router.get('/saved', authMiddleware.authusermiddleware, interactionController.getSavedFoodItems);

module.exports = router;

const express = require('express');
const multer = require('multer');
const userController = require('../controller/user.controller');
const authMiddleware = require('../middleware/auth.middleware');

const upload = multer({ storage: multer.memoryStorage() });
const router = express.Router();

router.get('/user/profile', authMiddleware.authusermiddleware, userController.getUserProfile);
router.post('/user/address', authMiddleware.authusermiddleware, userController.addAddress);
router.delete('/user/address/:addressId', authMiddleware.authusermiddleware, userController.deleteAddress);
router.patch(
    '/user/address/:addressId/default',
    authMiddleware.authusermiddleware,
    userController.setDefaultAddress
);
router.post(
    '/user/profile-pic',
    authMiddleware.authusermiddleware,
    upload.single('profilePic'),
    userController.updateProfilePic
);

module.exports = router;

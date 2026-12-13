const userModel = require('../models/user.model');
const orderModel = require('../models/order.model');
const saveModel = require('../models/save.model');
const storageService = require('../services/storage.service');

async function getUserProfile(req, res) {
    try {
        const userId = req.user._id;
        const user = await userModel.findById(userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const orderCount = await orderModel.countDocuments({ userId });
        const savedCount = await saveModel.countDocuments({ user: userId });

        res.status(200).json({
            message: 'User profile fetched successfully',
            user: {
                ...user.toObject(),
                orderCount,
                savedCount
            }
        });
    } catch (error) {
        console.error("Error in getUserProfile:", error);
        res.status(500).json({ message: 'Error fetching user profile', error: error.message });
    }
}

async function addAddress(req, res) {
    try {
        const userId = req.user._id;
        const { label, detail, isDefault } = req.body;

        if (!detail) {
            return res.status(400).json({ message: 'Address detail is required' });
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.addresses.length === 0 || isDefault === 'yes') {
            user.addresses.forEach(addr => addr.isDefault = 'no');
        }

        user.addresses.push({
            label: label || 'Home',
            detail,
            isDefault: user.addresses.length === 0 ? 'yes' : (isDefault || 'no')
        });
        await user.save();

        res.status(200).json({ message: 'Address added successfully', addresses: user.addresses });
    } catch (error) {
        res.status(500).json({ message: 'Error adding address', error: error.message });
    }
}

async function deleteAddress(req, res) {
    try {
        const userId = req.user._id;
        const { addressId } = req.params;
        const user = await userModel.findById(userId);

        if (!user) return res.status(404).json({ message: 'User not found' });

        const addressIndex = user.addresses.findIndex(
            addr => addr._id.toString() === addressId
        );
        if (addressIndex === -1) {
            return res.status(404).json({ message: 'Address not found' });
        }

        const wasDefault = user.addresses[addressIndex].isDefault === 'yes';
        user.addresses.splice(addressIndex, 1);

        if (wasDefault && user.addresses.length > 0) {
            user.addresses[0].isDefault = 'yes';
        }

        await user.save();
        res.status(200).json({ message: 'Address deleted successfully', addresses: user.addresses });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting address', error: error.message });
    }
}

async function setDefaultAddress(req, res) {
    try {
        const userId = req.user._id;
        const { addressId } = req.params;
        const user = await userModel.findById(userId);

        if (!user) return res.status(404).json({ message: 'User not found' });

        user.addresses.forEach(addr => {
            addr.isDefault = addr._id.toString() === addressId ? 'yes' : 'no';
        });

        await user.save();
        res.status(200).json({ message: 'Default address updated', addresses: user.addresses });
    } catch (error) {
        res.status(500).json({ message: 'Error updating default address', error: error.message });
    }
}

async function updateProfilePic(req, res) {
    try {
        const userId = req.user._id;
        if (!req.file) {
            return res.status(400).json({ message: 'No image file provided' });
        }

        const user = await userModel.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const uploadResult = await storageService.uploadFile(
            req.file.buffer,
            `profile_${userId}_${Date.now()}`
        );
        user.profilePic = uploadResult.secure_url;
        await user.save();

        res.status(200).json({
            message: 'Profile picture updated successfully',
            profilePic: user.profilePic
        });
    } catch (error) {
        console.error("Error updating profile pic:", error);
        res.status(500).json({ message: 'Error updating profile picture', error: error.message });
    }
}

module.exports = {
    getUserProfile,
    addAddress,
    deleteAddress,
    setDefaultAddress,
    updateProfilePic,
};

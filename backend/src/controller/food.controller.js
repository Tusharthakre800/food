const foodModel = require('../models/fooditem.model');
const likeModel = require('../models/like.model');
const saveModel = require('../models/save.model');
const storageService = require('../services/storage.service');
const { v4: uuidv4 } = require('uuid');

async function createFoodItem(req, res) {
    try {
        if (!req.foodPartner) {
            return res.status(401).json({ message: 'please login first' });
        }

        if (!req.file) {
            return res.status(400).json({ message: 'Please upload a video/image for the food item' });
        }

        const fileuploadresult = await storageService.uploadFile(req.file.buffer, uuidv4());
        const foodItem = await foodModel.create({
            name: req.body.name,
            price: req.body.price,
            video: fileuploadresult.url,
            description: req.body.description,
            category: req.body.category,
            foodPartnerId: req.foodPartner._id,
        });

        res.status(201).json({ message: 'food item created successfully', food: foodItem });
    } catch (error) {
        console.error("Error in createFoodItem:", error);
        res.status(500).json({ message: 'Error creating food item', error: error.message });
    }
}

async function getFoodItems(req, res) {
    try {
        const userId = req.user._id;
        const foodItems = await foodModel.find().lean();
        const userLikes = await likeModel.find({ userId });
        const likedFoodIds = new Set(userLikes.map(like => like.food.toString()));
        const userSaves = await saveModel.find({ user: userId });
        const savedFoodIds = new Set(userSaves.map(save => save.food.toString()));

        const foodItemsWithStatus = foodItems.map(item => ({
            ...item,
            isLiked: likedFoodIds.has(item._id.toString()),
            isSaved: savedFoodIds.has(item._id.toString())
        }));

        res.status(200).json({
            message: 'food items fetched successfully',
            foodItems: foodItemsWithStatus
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching food items', error: error.message });
    }
}

async function searchFoodItems(req, res) {
    try {
        const { q } = req.query;
        if (!q) {
            return res.status(400).json({ message: 'Search query is required' });
        }

        const userId = req.user ? req.user._id : null;
        const searchRegex = new RegExp(q, 'i');
        const foodItems = await foodModel.find({
            $or: [
                { name: searchRegex },
                { description: searchRegex },
                { category: searchRegex }
            ]
        }).lean();

        let results = foodItems;
        if (userId) {
            const userLikes = await likeModel.find({ userId });
            const likedFoodIds = new Set(userLikes.map(like => like.food.toString()));
            const userSaves = await saveModel.find({ user: userId });
            const savedFoodIds = new Set(userSaves.map(save => save.food.toString()));

            results = foodItems.map(item => ({
                ...item,
                isLiked: likedFoodIds.has(item._id.toString()),
                isSaved: savedFoodIds.has(item._id.toString())
            }));
        }

        res.status(200).json({
            message: `Found ${results.length} items matching "${q}"`,
            foodItems: results
        });
    } catch (error) {
        console.error("Error in searchFoodItems:", error);
        res.status(500).json({ message: 'Error searching food items', error: error.message });
    }
}

async function deleteFoodItem(req, res) {
    try {
        const { id } = req.params;
        const foodPartnerId = req.foodPartner._id;
        const foodItem = await foodModel.findById(id);

        if (!foodItem) {
            return res.status(404).json({ message: 'Food item not found' });
        }

        if (foodItem.foodPartnerId.toString() !== foodPartnerId.toString()) {
            return res.status(403).json({ message: 'Unauthorized action' });
        }

        await foodModel.findByIdAndDelete(id);
        res.status(200).json({ message: 'Food item deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting food item', error: error.message });
    }
}

async function updateFoodItem(req, res) {
    try {
        const { id } = req.params;
        const foodPartnerId = req.foodPartner._id;
        const foodItem = await foodModel.findById(id);

        if (!foodItem) {
            return res.status(404).json({ message: 'Food item not found' });
        }

        if (foodItem.foodPartnerId.toString() !== foodPartnerId.toString()) {
            return res.status(403).json({ message: 'Unauthorized action' });
        }

        const updates = {
            name: req.body.name,
            price: req.body.price,
            description: req.body.description,
            category: req.body.category,
        };

        if (req.file) {
            const fileuploadresult = await storageService.uploadFile(req.file.buffer, uuidv4());
            updates.video = fileuploadresult.url;
        }

        const updatedFood = await foodModel.findByIdAndUpdate(id, updates, { new: true });
        res.status(200).json({ message: 'Food item updated successfully', food: updatedFood });
    } catch (error) {
        res.status(500).json({ message: 'Error updating food item', error: error.message });
    }
}

module.exports = {
    createFoodItem,
    getFoodItems,
    searchFoodItems,
    deleteFoodItem,
    updateFoodItem,
};

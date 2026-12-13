const likeModel = require('../models/like.model');
const saveModel = require('../models/save.model');
const commentModel = require('../models/comment.model');
const foodModel = require('../models/fooditem.model');

async function likeFoodItem(req, res) {
    const { foodId } = req.body;
    const userId = req.user._id;
    const existingLike = await likeModel.findOne({ userId, food: foodId });

    if (existingLike) {
        await likeModel.deleteOne({ userId, food: foodId });
        await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: -1 } });
        return res.status(200).json({ message: 'food item unliked successfully' });
    }

    const like = await likeModel.create({ userId, food: foodId });
    await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: 1 } });
    res.status(201).json({ message: 'food item liked successfully', like });
}

async function saveFood(req, res) {
    const { foodId } = req.body;
    const userId = req.user;
    const existingSave = await saveModel.findOne({ user: userId, food: foodId });

    if (existingSave) {
        await saveModel.deleteOne({ user: userId, food: foodId });
        return res.status(200).json({ message: 'food item unsaved successfully' });
    }

    const save = await saveModel.create({ user: userId, food: foodId });
    res.status(201).json({ message: 'food item saved successfully', save });
}

async function postComment(req, res) {
    const { content, foodId } = req.body;
    const userId = req.user;
    const comment = await commentModel.create({
        content,
        user: userId,
        foodItem: foodId,
    });

    await foodModel.findByIdAndUpdate(foodId, { $inc: { commentCount: 1 } });
    await comment.populate('user', 'fullname profilePic');
    res.status(201).json({ message: 'comment posted successfully', comment });
}

async function getComments(req, res) {
    const { foodId } = req.params;
    const comments = await commentModel.find({ foodItem: foodId })
        .populate('user', 'fullname profilePic')
        .sort({ timestamp: -1 });
    res.status(200).json({ message: 'comments fetched successfully', comments });
}

async function getSavedFoodItems(req, res) {
    const userId = req.user._id;
    const savedItems = await saveModel.find({ user: userId }).populate('food').lean();
    const userLikes = await likeModel.find({ userId });
    const likedFoodIds = new Set(userLikes.map(like => like.food.toString()));

    const savedItemsWithStatus = savedItems.map(item => {
        if (item.food) {
            item.food.isLiked = likedFoodIds.has(item.food._id.toString());
            item.food.isSaved = true;
        }
        return item;
    });

    res.status(200).json({
        message: 'saved food items fetched successfully',
        savedItems: savedItemsWithStatus
    });
}

module.exports = {
    likeFoodItem,
    saveFood,
    postComment,
    getComments,
    getSavedFoodItems,
};

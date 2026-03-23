const express = require('express');
const Content = require('../models/Content');
const { protect, optionalAuth, premiumRequired } = require('../middleware/auth.middleware');

const router = express.Router();

// GET /api/content - Get all published content (with optional filters)
router.get('/', optionalAuth, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      type,
      category,
      featured,
      topRated,
      search,
      sort = '-createdAt'
    } = req.query;

    const query = { isPublished: true };
    if (type) query.type = type;
    if (category) query.categories = category;
    if (featured === 'true') query.isFeatured = true;
    if (topRated === 'true') query.isTopRated = true;
    if (search) query.$text = { $search: search };

    const total = await Content.countDocuments(query);
    const content = await Content.find(query)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('categories', 'name slug')
      .select('-photos.originalUrl'); // Never expose original URLs to non-premium

    // Transform: for free users, only expose blurred URLs
    const isPremium = req.user?.isPremiumActive();
    const transformed = content.map(item => transformContent(item, isPremium));

    res.json({
      content: transformed,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/content/featured
router.get('/featured', optionalAuth, async (req, res) => {
  try {
    const content = await Content.find({ isPublished: true, isFeatured: true })
      .sort('-createdAt')
      .limit(10)
      .populate('categories', 'name slug');

    const isPremium = req.user?.isPremiumActive();
    res.json(content.map(item => transformContent(item, isPremium)));
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/content/gallery - Art gallery
router.get('/gallery', optionalAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const content = await Content.find({ isPublished: true, type: 'photo_series' })
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('categories', 'name slug');

    const isPremium = req.user?.isPremiumActive();
    res.json(content.map(item => transformContent(item, isPremium)));
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/content/:id - Single content
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const content = await Content.findById(req.params.id)
      .populate('categories', 'name slug')
      .populate('creator', 'username displayName avatar');

    if (!content || !content.isPublished) {
      return res.status(404).json({ message: 'Content not found' });
    }

    // Increment views
    await Content.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });

    const isPremium = req.user?.isPremiumActive();
    res.json(transformContent(content, isPremium, true));
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/content/:id/like - Toggle like
router.post('/:id/like', protect, async (req, res) => {
  try {
    const user = req.user;
    const contentId = req.params.id;
    const isLiked = user.likedContent.includes(contentId);

    if (isLiked) {
      user.likedContent.pull(contentId);
      await Content.findByIdAndUpdate(contentId, { $inc: { likes: -1 } });
    } else {
      user.likedContent.push(contentId);
      await Content.findByIdAndUpdate(contentId, { $inc: { likes: 1 } });
    }

    await user.save();
    res.json({ liked: !isLiked });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Helper: transform content based on premium status
function transformContent(content, isPremium, includeAllPhotos = false) {
  const obj = content.toObject ? content.toObject() : content;
  
  if (obj.photos && obj.photos.length > 0) {
    const freeCount = obj.freePhotoCount || 4;
    
    obj.photos = obj.photos.map((photo, index) => {
      const isFreePhoto = index < freeCount;
      const canSeeOriginal = isPremium || isFreePhoto;
      
      return {
        ...photo,
        originalUrl: canSeeOriginal ? photo.originalUrl : null,
        blurredUrl: photo.blurredUrl,
        isLocked: !canSeeOriginal,
        index
      };
    });
  }

  return obj;
}

module.exports = router;

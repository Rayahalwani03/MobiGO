import Product from '../models/Product.model.js';

// Admin: Get all reviews across all products with analytics
export const getAllReviews = async (req, res) => {
  try {
    const products = await Product.find({ 'reviews.0': { $exists: true } })
      .populate('reviews.userId', 'username email profilePicture')
      .select('name images reviews ratings category')
      .sort({ 'ratings.count': -1 });

    const allReviews = [];
    let totalRating = 0;
    const ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    products.forEach((product) => {
      product.reviews.forEach((review) => {
        allReviews.push({
          _id: review._id,
          rating: review.rating,
          comment: review.comment,
          user: review.userId,
          productId: product._id,
          productName: product.name,
          productImage: product.images?.[0] || '',
          productCategory: product.category,
          createdAt: review.createdAt,
        });
        totalRating += review.rating;
        ratingDistribution[review.rating] = (ratingDistribution[review.rating] || 0) + 1;
      });
    });

    // Sort all reviews by date (newest first)
    allReviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const averageRating = allReviews.length > 0 ? (totalRating / allReviews.length).toFixed(1) : 0;

    res.status(200).json({
      totalReviews: allReviews.length,
      averageRating: Number(averageRating),
      ratingDistribution,
      totalProductsReviewed: products.length,
      reviews: allReviews,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getReviews = async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId).populate('reviews.userId', 'username profilePicture');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(product.reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const { productId } = req.params;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const existingReview = product.reviews.find(
      (review) => review.userId.toString() === req.user._id.toString()
    );

    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this product' });
    }

    product.reviews.push({
      userId: req.user._id,
      rating,
      comment: comment || '',
    });

    await product.save();
    await product.populate('reviews.userId', 'username profilePicture');

    res.status(201).json(product.reviews[product.reviews.length - 1]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const { id } = req.params;

    const product = await Product.findOne({ 'reviews._id': id });
    if (!product) {
      return res.status(404).json({ message: 'Review not found' });
    }

    const review = product.reviews.id(id);
    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (rating) {
      if (rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'Rating must be between 1 and 5' });
      }
      review.rating = rating;
    }

    if (comment !== undefined) {
      review.comment = comment;
    }

    await product.save();
    await product.populate('reviews.userId', 'username profilePicture');

    res.status(200).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findOne({ 'reviews._id': id });
    if (!product) {
      return res.status(404).json({ message: 'Review not found' });
    }

    const review = product.reviews.id(id);
    if (review.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    product.reviews.pull(id);
    await product.save();

    res.status(200).json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

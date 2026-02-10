import Wishlist from '../models/Wishlist.model.js';

export const getWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ userId: req.user._id }).populate(
      'products.productId',
      'name price images brand model ratings stock category'
    );

    if (!wishlist) {
      wishlist = await Wishlist.create({ userId: req.user._id, products: [] });
    }

    res.status(200).json(wishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ message: 'Product ID is required' });
    }

    let wishlist = await Wishlist.findOne({ userId: req.user._id });

    if (!wishlist) {
      wishlist = await Wishlist.create({
        userId: req.user._id,
        products: [{ productId }],
      });
    } else {
      const exists = wishlist.products.some(
        (item) => item.productId.toString() === productId
      );

      if (exists) {
        return res.status(400).json({ message: 'Product already in wishlist' });
      }

      wishlist.products.push({ productId });
      await wishlist.save();
    }

    wishlist = await Wishlist.findOne({ userId: req.user._id }).populate(
      'products.productId',
      'name price images brand model ratings stock category'
    );

    res.status(200).json(wishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;

    const wishlist = await Wishlist.findOne({ userId: req.user._id });

    if (!wishlist) {
      return res.status(404).json({ message: 'Wishlist not found' });
    }

    wishlist.products = wishlist.products.filter(
      (item) => item.productId.toString() !== productId
    );

    await wishlist.save();

    const updated = await Wishlist.findOne({ userId: req.user._id }).populate(
      'products.productId',
      'name price images brand model ratings stock category'
    );

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

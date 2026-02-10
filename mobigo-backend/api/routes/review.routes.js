import express from 'express';
import {
  getAllReviews,
  getReviews,
  createReview,
  updateReview,
  deleteReview,
} from '../controllers/review.controller.js';
import { protect, admin } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/admin/all', protect, admin, getAllReviews);
router.get('/:productId', getReviews);
router.post('/:productId', protect, createReview);
router.put('/:id', protect, updateReview);
router.delete('/:id', protect, deleteReview);

export default router;

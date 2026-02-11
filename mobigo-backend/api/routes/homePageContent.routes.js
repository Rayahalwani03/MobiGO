import express from 'express';
import {
  getHomePageContent,
  updateCarouselSlides,
  updateCategoryImages,
  updateHomePageContent,
} from '../controllers/homePageContent.controller.js';
import { protect, admin } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public route - get home page content
router.get('/', getHomePageContent);

// Admin routes - update home page content
router.put('/', protect, admin, updateHomePageContent);
router.put('/carousel', protect, admin, updateCarouselSlides);
router.put('/categories', protect, admin, updateCategoryImages);

export default router;

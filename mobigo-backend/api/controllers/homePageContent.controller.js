import HomePageContent from '../models/HomePageContent.model.js';

// Get home page content
export const getHomePageContent = async (req, res) => {
  try {
    const content = await HomePageContent.getSingleton();
    res.status(200).json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update carousel slides
export const updateCarouselSlides = async (req, res) => {
  try {
    const { slides } = req.body;
    
    if (!Array.isArray(slides)) {
      return res.status(400).json({ message: 'Slides must be an array' });
    }

    const content = await HomePageContent.getSingleton();
    content.carouselSlides = slides;
    await content.save();

    res.status(200).json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update category images
export const updateCategoryImages = async (req, res) => {
  try {
    const { categories } = req.body;
    
    if (!Array.isArray(categories)) {
      return res.status(400).json({ message: 'Categories must be an array' });
    }

    const content = await HomePageContent.getSingleton();
    content.categoryImages = categories;
    await content.save();

    res.status(200).json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update entire home page content
export const updateHomePageContent = async (req, res) => {
  try {
    const { carouselSlides, categoryImages } = req.body;

    const content = await HomePageContent.getSingleton();
    
    if (carouselSlides !== undefined) {
      if (!Array.isArray(carouselSlides)) {
        return res.status(400).json({ message: 'Carousel slides must be an array' });
      }
      content.carouselSlides = carouselSlides;
    }
    
    if (categoryImages !== undefined) {
      if (!Array.isArray(categoryImages)) {
        return res.status(400).json({ message: 'Category images must be an array' });
      }
      content.categoryImages = categoryImages;
    }

    await content.save();
    res.status(200).json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

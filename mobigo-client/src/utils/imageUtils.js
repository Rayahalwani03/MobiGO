/**
 * Generate responsive Unsplash image URL with modern formats and optimized sizes
 * @param {string} baseUrl - Base Unsplash URL
 * @param {Object} options - Options for image generation
 * @param {number} options.maxWidth - Maximum width needed (default: 1920)
 * @param {number} options.quality - Quality 1-100 (default: 75)
 * @param {string} options.format - Preferred format: 'avif', 'webp', 'auto' (default: 'auto')
 * @returns {string} Optimized image URL
 */
export const optimizeUnsplashImage = (baseUrl, options = {}) => {
  const { maxWidth = 1920, quality = 65, format = 'auto' } = options; // Reduced quality for mobile
  
  // Parse existing query params
  try {
    const url = new URL(baseUrl);
    
    // Remove existing size/quality params
    url.searchParams.delete('w');
    url.searchParams.delete('q');
    url.searchParams.delete('fm');
    url.searchParams.delete('auto');
    url.searchParams.delete('fit');
    
    // Add optimized params for modern formats and better compression
    url.searchParams.set('w', maxWidth.toString());
    url.searchParams.set('q', quality.toString());
    url.searchParams.set('auto', 'format'); // Auto-select best format (AVIF/WebP)
    url.searchParams.set('fit', 'crop');
    
    if (format !== 'auto') {
      url.searchParams.set('fm', format);
    }
    
    return url.toString();
  } catch (e) {
    // If URL parsing fails, return as-is (for non-Unsplash URLs)
    return baseUrl;
  }
};

/**
 * Generate srcset for responsive images
 * @param {string} baseUrl - Base Unsplash URL
 * @param {Array<number>} widths - Array of widths for srcset
 * @param {number} quality - Quality 1-100 (default: 75)
 * @param {string} format - Preferred format: 'avif', 'webp', 'auto' (default: 'auto')
 * @returns {string} srcset string
 */
export const generateSrcset = (baseUrl, widths, quality = 65, format = 'auto') => {
  // Adjust quality based on width (smaller images can use lower quality)
  return widths
    .map((width) => {
      const adjustedQuality = width <= 640 ? quality - 5 : quality; // Lower quality for mobile
      const url = optimizeUnsplashImage(baseUrl, { maxWidth: width, quality: adjustedQuality, format });
      return `${url} ${width}w`;
    })
    .join(', ');
};

/**
 * Generate sizes attribute for responsive images
 * @param {Object} breakpoints - Breakpoint sizes
 * @returns {string} sizes string
 */
export const generateSizes = (breakpoints = {}) => {
  const defaults = {
    mobile: '100vw',
    tablet: '768px',
    desktop: '1920px',
  };
  const sizes = { ...defaults, ...breakpoints };
  
  return `(max-width: 640px) ${sizes.mobile}, (max-width: 1024px) ${sizes.tablet}, ${sizes.desktop}`;
};

/**
 * Get optimized image dimensions for common use cases
 */
export const IMAGE_SIZES = {
  hero: {
    // Mobile-first: smaller widths for mobile, larger for desktop
    widths: [375, 640, 768, 1024, 1280, 1920],
    sizes: '(max-width: 375px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 90vw, 1920px',
    aspectRatio: { width: 1920, height: 1080 },
  },
  category: {
    widths: [160, 240, 320, 480, 640, 800],
    sizes: '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 320px',
    aspectRatio: { width: 800, height: 800 },
  },
  product: {
    widths: [160, 240, 320, 480, 640, 800],
    sizes: '(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 320px',
    aspectRatio: { width: 800, height: 800 },
  },
};

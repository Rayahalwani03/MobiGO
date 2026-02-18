import { useState, useEffect } from 'react';
import AdminLayout from '../../components/shared/AdminLayout';
import Button from '../../components/shared/Button';
import Input from '../../components/shared/Input';
import Select from '../../components/shared/Select';
import Loading from '../../components/shared/Loading';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { FiEdit, FiTrash2, FiPlus, FiX, FiImage, FiArrowUp, FiArrowDown } from 'react-icons/fi';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Static categories list
const STATIC_CATEGORIES = [
  { name: 'Mobile Phones', value: 'smartphone', link: '/products?category=smartphone' },
  { name: 'Phone Cases', value: 'case', link: '/products?category=case' },
  { name: 'Chargers & Power', value: 'charger', link: '/products?category=charger' },
  { name: 'Cables', value: 'cable', link: '/products?category=cable' },
  { name: 'Audio', value: 'audio', link: '/products?category=audio' },
  { name: 'Screen Protection', value: 'screen', link: '/products?category=screen' },
  { name: 'Smart Accessories', value: 'smart', link: '/products?category=smart' },
  { name: 'Storage & SIM', value: 'storage', link: '/products?category=storage' },
];

const HomePageContent = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('carousel'); // 'carousel' or 'categories'
  const [carouselSlides, setCarouselSlides] = useState([]);
  const [categoryImages, setCategoryImages] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    image: '',
    title: '',
    subtitle: '',
    cta: '',
    link: '',
    name: '',
    subcategories: '',
  });

  useEffect(() => {
    fetchHomePageContent();
  }, []);

  const fetchHomePageContent = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/homepage`, { withCredentials: true });
      setCarouselSlides(data.carouselSlides || []);
      setCategoryImages(data.categoryImages || []);
      setLoading(false);
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('Failed to fetch home page content:', error);
      }
      // Use default values if API fails
      setCarouselSlides([
        {
          image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1920&q=80',
          title: 'Latest Smartphones',
          subtitle: 'Discover the newest models from top brands',
          cta: 'Shop Phones',
          link: '/products?category=smartphone',
        },
        {
          image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=1920&q=80',
          title: 'Premium Accessories',
          subtitle: 'Cases, chargers, and more for your devices',
          cta: 'Browse Accessories',
          link: '/products?category=accessory',
        },
        {
          image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=1920&q=80',
          title: 'Deals of the Week',
          subtitle: 'Save big on selected products',
          cta: 'View Deals',
          link: '/products',
        },
      ]);
      // Initialize with static categories if empty
      const defaultCategories = STATIC_CATEGORIES.map(cat => ({
        ...cat,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
        subcategories: []
      }));
      setCategoryImages(defaultCategories);
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await axios.put(
        `${API_URL}/homepage`,
        {
          carouselSlides: carouselSlides,
          categoryImages: categoryImages,
        },
        { withCredentials: true }
      );
      toast.success('Home page content updated successfully');
      setShowModal(false);
      resetForm();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update home page content');
    }
  };

  const openAddModal = (type, index = null) => {
    setEditingIndex(index);
    if (type === 'carousel') {
      if (index !== null) {
        const slide = carouselSlides[index];
        setFormData({
          image: slide.image,
          title: slide.title,
          subtitle: slide.subtitle,
          cta: slide.cta,
          link: slide.link,
          name: '',
          subcategories: '',
        });
      } else {
        resetForm();
      }
    } else {
      if (index !== null) {
        const category = categoryImages[index];
        setFormData({
          image: category.image,
          name: category.name,
          link: category.link,
          subcategories: category.subcategories.join(', '),
          title: '',
          subtitle: '',
          cta: '',
        });
      } else {
        // For new category, find which static categories are not yet added
        const existingCategoryNames = categoryImages.map(c => c.name);
        const availableCategories = STATIC_CATEGORIES.filter(c => !existingCategoryNames.includes(c.name));
        if (availableCategories.length > 0) {
          setFormData({
            image: '',
            name: availableCategories[0].name,
            link: availableCategories[0].link,
            subcategories: '',
            title: '',
            subtitle: '',
            cta: '',
          });
        } else {
          resetForm();
        }
      }
    }
    setShowModal(true);
  };

  const handleAddOrUpdate = () => {
    if (activeTab === 'carousel') {
      const slide = {
        image: formData.image,
        title: formData.title,
        subtitle: formData.subtitle,
        cta: formData.cta,
        link: formData.link,
        order: editingIndex !== null ? carouselSlides[editingIndex].order : carouselSlides.length,
      };
      if (editingIndex !== null) {
        const updated = [...carouselSlides];
        updated[editingIndex] = slide;
        setCarouselSlides(updated);
      } else {
        setCarouselSlides([...carouselSlides, slide]);
      }
    } else {
      const selectedCategory = STATIC_CATEGORIES.find(c => c.name === formData.name);
      const category = {
        name: formData.name,
        image: formData.image,
        link: selectedCategory?.link || formData.link,
        subcategories: formData.subcategories.split(',').map(s => s.trim()).filter(s => s),
      };
      if (editingIndex !== null) {
        const updated = [...categoryImages];
        updated[editingIndex] = category;
        setCategoryImages(updated);
      } else {
        setCategoryImages([...categoryImages, category]);
      }
    }
    setShowModal(false);
    resetForm();
  };

  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      if (activeTab === 'carousel') {
        setCarouselSlides(carouselSlides.filter((_, i) => i !== index));
      } else {
        setCategoryImages(categoryImages.filter((_, i) => i !== index));
      }
    }
  };

  const moveItem = (index, direction) => {
    if (activeTab === 'carousel') {
      const updated = [...carouselSlides];
      const newIndex = direction === 'up' ? index - 1 : index + 1;
      if (newIndex >= 0 && newIndex < updated.length) {
        [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
        setCarouselSlides(updated);
      }
    } else {
      const updated = [...categoryImages];
      const newIndex = direction === 'up' ? index - 1 : index + 1;
      if (newIndex >= 0 && newIndex < updated.length) {
        [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
        setCategoryImages(updated);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      image: '',
      title: '',
      subtitle: '',
      cta: '',
      link: '',
      name: '',
      subcategories: '',
    });
    setEditingIndex(null);
  };

  if (loading) {
    return (
      <AdminLayout>
        <Loading />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Home Page Content
        </h1>
        <Button onClick={handleSave}>
          Save All Changes
        </Button>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-1 mb-6">
        <div className="flex space-x-1">
          <button
            onClick={() => setActiveTab('carousel')}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'carousel'
                ? 'bg-[#3B82F6] text-white'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            Carousel Slides
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'categories'
                ? 'bg-[#3B82F6] text-white'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            Category Images
          </button>
        </div>
      </div>

      {/* Carousel Slides Tab */}
      {activeTab === 'carousel' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {carouselSlides.length} slide{carouselSlides.length !== 1 ? 's' : ''}
            </p>
            <Button onClick={() => openAddModal('carousel')} variant="secondary">
              <FiPlus className="inline mr-2" />
              Add Slide
            </Button>
          </div>

          <div className="space-y-4">
            {carouselSlides.map((slide, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4"
              >
                <div className="flex gap-4">
                  <div className="w-32 h-20 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 flex-shrink-0">
                    <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{slide.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{slide.subtitle}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">CTA: {slide.cta} → {slide.link}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => moveItem(index, 'up')}
                      disabled={index === 0}
                      className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 disabled:opacity-30"
                    >
                      <FiArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moveItem(index, 'down')}
                      disabled={index === carouselSlides.length - 1}
                      className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 disabled:opacity-30"
                    >
                      <FiArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openAddModal('carousel', index)}
                      className="p-2 text-[#3B82F6] hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg"
                    >
                      <FiEdit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {carouselSlides.length === 0 && (
              <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                No carousel slides. Click "Add Slide" to create one.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Category Images Tab */}
      {activeTab === 'categories' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {categoryImages.length} categor{categoryImages.length !== 1 ? 'ies' : 'y'}
            </p>
            <Button onClick={() => openAddModal('categories')} variant="secondary">
              <FiPlus className="inline mr-2" />
              Add Category
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categoryImages.map((category, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4"
              >
                <div className="flex gap-4">
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 flex-shrink-0">
                    <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1 truncate">{category.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mb-2 truncate">{category.link}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                      {category.subcategories.length} subcategor{category.subcategories.length !== 1 ? 'ies' : 'y'}
                    </p>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <button
                      onClick={() => moveItem(index, 'up')}
                      disabled={index === 0}
                      className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 disabled:opacity-30"
                    >
                      <FiArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moveItem(index, 'down')}
                      disabled={index === categoryImages.length - 1}
                      className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 disabled:opacity-30"
                    >
                      <FiArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openAddModal('categories', index)}
                      className="p-2 text-[#3B82F6] hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg"
                    >
                      <FiEdit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {categoryImages.length === 0 && (
              <p className="col-span-2 text-center text-gray-500 dark:text-gray-400 py-8">
                No category images. Click "Add Category" to create one.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {editingIndex !== null ? 'Edit' : 'Add'} {activeTab === 'carousel' ? 'Carousel Slide' : 'Category'}
              </h2>
              <button
                onClick={() => { setShowModal(false); resetForm(); }}
                className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleAddOrUpdate(); }} className="space-y-4">
              {activeTab === 'carousel' ? (
                <>
                  <Input
                    label="Image URL"
                    name="image"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    required
                  />
                  <Input
                    label="Title"
                    name="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                  <Input
                    label="Subtitle"
                    name="subtitle"
                    value={formData.subtitle}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                    required
                  />
                  <Input
                    label="CTA Button Text"
                    name="cta"
                    value={formData.cta}
                    onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
                    required
                  />
                  <Input
                    label="Link"
                    name="link"
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    placeholder="/products?category=smartphone"
                    required
                  />
                </>
              ) : (
                <>
                  <Select
                    label="Category"
                    value={formData.name}
                    onChange={(e) => {
                      const selectedCategory = STATIC_CATEGORIES.find(c => c.name === e.target.value);
                      setFormData({ 
                        ...formData, 
                        name: e.target.value,
                        link: selectedCategory?.link || formData.link
                      });
                    }}
                    options={editingIndex !== null 
                      ? [{ name: formData.name, value: formData.name }]
                      : STATIC_CATEGORIES
                          .filter(cat => !categoryImages.some(existing => existing.name === cat.name))
                          .map(cat => ({ name: cat.name, value: cat.name }))
                    }
                    placeholder="Select a category"
                    required
                    disabled={editingIndex !== null}
                  />
                  {editingIndex === null && STATIC_CATEGORIES.filter(cat => 
                    !categoryImages.some(existing => existing.name === cat.name)
                  ).length === 0 && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      All categories have been added
                    </p>
                  )}
                  <Input
                    label="Image URL"
                    name="image"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    required
                  />
                  <Input
                    label="Subcategories (comma-separated)"
                    name="subcategories"
                    value={formData.subcategories}
                    onChange={(e) => setFormData({ ...formData, subcategories: e.target.value })}
                    placeholder="Smartphones, Budget phones, Flagship phones"
                  />
                </>
              )}

              <div className="flex space-x-4 pt-4">
                <Button type="submit">{editingIndex !== null ? 'Update' : 'Add'}</Button>
                <Button type="button" variant="secondary" onClick={() => { setShowModal(false); resetForm(); }}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default HomePageContent;

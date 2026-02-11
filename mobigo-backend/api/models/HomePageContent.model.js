import mongoose from 'mongoose';

const carouselSlideSchema = new mongoose.Schema({
  image: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: true,
  },
  cta: {
    type: String,
    required: true,
  },
  link: {
    type: String,
    required: true,
  },
  order: {
    type: Number,
    default: 0,
  },
});

const categoryImageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  link: {
    type: String,
    required: true,
  },
  subcategories: {
    type: [String],
    default: [],
  },
});

const homePageContentSchema = new mongoose.Schema(
  {
    carouselSlides: {
      type: [carouselSlideSchema],
      default: [],
    },
    categoryImages: {
      type: [categoryImageSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Ensure only one document exists
homePageContentSchema.statics.getSingleton = async function () {
  let content = await this.findOne();
  if (!content) {
    content = await this.create({
      carouselSlides: [],
      categoryImages: [],
    });
  }
  return content;
};

const HomePageContent = mongoose.model('HomePageContent', homePageContentSchema);

export default HomePageContent;

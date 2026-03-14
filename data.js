/**
 * CityGuide - Dummy Business Data
 * This file contains sample business listings for demonstration purposes.
 * In production, this data would come from a backend API or database.
 */

const businessData = [
  {
    id: 1,
    name: "Brew & Bean Coffee House",
    category: "Coffee Shop",
    categoryIcon: "☕",
    address: "123 Main Street, Downtown",
    city: "Springfield",
    zipCode: "12345",
    phone: "(555) 123-4567",
    email: "hello@brewandbean.com",
    website: "https://brewandbean.com",
    description: "A cozy neighborhood coffee shop serving artisanal espresso drinks, fresh pastries, and light bites. Our beans are ethically sourced and roasted locally. Perfect spot for remote work or catching up with friends.",
    rating: 4.8,
    reviewCount: 156,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
    hours: {
      monday: "7:00 AM - 8:00 PM",
      tuesday: "7:00 AM - 8:00 PM",
      wednesday: "7:00 AM - 8:00 PM",
      thursday: "7:00 AM - 8:00 PM",
      friday: "7:00 AM - 9:00 PM",
      saturday: "8:00 AM - 9:00 PM",
      sunday: "8:00 AM - 6:00 PM"
    },
    features: ["WiFi", "Outdoor Seating", "Pet Friendly", "Takeout"],
    dateAdded: "2026-03-01"
  },
  {
    id: 2,
    name: "The Book Nook",
    category: "Bookstore",
    categoryIcon: "📚",
    address: "456 Oak Avenue, Arts District",
    city: "Springfield",
    zipCode: "12345",
    phone: "(555) 234-5678",
    email: "info@booknook.com",
    website: "https://thebooknook.com",
    description: "An independent bookstore featuring curated selections of fiction, non-fiction, and local authors. We host weekly book clubs, author readings, and children's storytime every Saturday morning.",
    rating: 4.9,
    reviewCount: 203,
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800",
    hours: {
      monday: "10:00 AM - 7:00 PM",
      tuesday: "10:00 AM - 7:00 PM",
      wednesday: "10:00 AM - 7:00 PM",
      thursday: "10:00 AM - 8:00 PM",
      friday: "10:00 AM - 8:00 PM",
      saturday: "9:00 AM - 9:00 PM",
      sunday: "11:00 AM - 5:00 PM"
    },
    features: ["Events", "Gift Cards", "Special Orders", "Reading Nook"],
    dateAdded: "2026-02-28"
  },
  {
    id: 3,
    name: "Green Thumb Garden Center",
    category: "Garden & Home",
    categoryIcon: "🌿",
    address: "789 Elm Boulevard, Westside",
    city: "Springfield",
    zipCode: "12346",
    phone: "(555) 345-6789",
    email: "grow@greenthumb.com",
    website: "https://greenthumbgc.com",
    description: "Your one-stop shop for all gardening needs. We offer a wide selection of plants, seeds, tools, and expert advice. Our knowledgeable staff can help you create the garden of your dreams.",
    rating: 4.6,
    reviewCount: 89,
    image: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=800",
    hours: {
      monday: "8:00 AM - 6:00 PM",
      tuesday: "8:00 AM - 6:00 PM",
      wednesday: "8:00 AM - 6:00 PM",
      thursday: "8:00 AM - 6:00 PM",
      friday: "8:00 AM - 6:00 PM",
      saturday: "8:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM"
    },
    features: ["Delivery", "Workshops", "Landscaping", "Plant Care"],
    dateAdded: "2026-02-25"
  },
  {
    id: 4,
    name: "Artisan Bread Co.",
    category: "Bakery",
    categoryIcon: "🥖",
    address: "321 Pine Street, Old Town",
    city: "Springfield",
    zipCode: "12345",
    phone: "(555) 456-7890",
    email: "fresh@artisanbread.com",
    website: "https://artisanbreadco.com",
    description: "Traditional European-style bakery crafting fresh sourdough, baguettes, and pastries daily using time-honored techniques. Everything is made from scratch with organic flour and natural ingredients.",
    rating: 4.9,
    reviewCount: 312,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800",
    hours: {
      monday: "Closed",
      tuesday: "6:00 AM - 3:00 PM",
      wednesday: "6:00 AM - 3:00 PM",
      thursday: "6:00 AM - 3:00 PM",
      friday: "6:00 AM - 3:00 PM",
      saturday: "7:00 AM - 4:00 PM",
      sunday: "7:00 AM - 2:00 PM"
    },
    features: ["Fresh Daily", "Custom Cakes", "Catering", "Gluten-Free Options"],
    dateAdded: "2026-03-05"
  },
  {
    id: 5,
    name: "FitLife Yoga Studio",
    category: "Health & Fitness",
    categoryIcon: "🧘",
    address: "555 Wellness Way, North Hills",
    city: "Springfield",
    zipCode: "12347",
    phone: "(555) 567-8901",
    email: "namaste@fitlifeyoga.com",
    website: "https://fitlifeyoga.com",
    description: "A welcoming yoga studio offering classes for all levels from beginner to advanced. We specialize in Vinyasa, Hatha, and Restorative yoga. First class is always free for new students.",
    rating: 4.7,
    reviewCount: 127,
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800",
    hours: {
      monday: "6:00 AM - 9:00 PM",
      tuesday: "6:00 AM - 9:00 PM",
      wednesday: "6:00 AM - 9:00 PM",
      thursday: "6:00 AM - 9:00 PM",
      friday: "6:00 AM - 7:00 PM",
      saturday: "8:00 AM - 5:00 PM",
      sunday: "8:00 AM - 5:00 PM"
    },
    features: ["All Levels", "Private Sessions", "Mats Provided", "Showers"],
    dateAdded: "2026-03-08"
  },
  {
    id: 6,
    name: "Vintage Finds Boutique",
    category: "Retail",
    categoryIcon: "👗",
    address: "888 Fashion Lane, Downtown",
    city: "Springfield",
    zipCode: "12345",
    phone: "(555) 678-9012",
    email: "style@vintagefinds.com",
    website: "https://vintagefindsboutique.com",
    description: "Curated vintage clothing and accessories from the 1960s to 1990s. Our carefully selected pieces bring unique style to your wardrobe. New arrivals weekly!",
    rating: 4.5,
    reviewCount: 78,
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800",
    hours: {
      monday: "11:00 AM - 6:00 PM",
      tuesday: "11:00 AM - 6:00 PM",
      wednesday: "11:00 AM - 6:00 PM",
      thursday: "11:00 AM - 7:00 PM",
      friday: "11:00 AM - 7:00 PM",
      saturday: "10:00 AM - 8:00 PM",
      sunday: "12:00 PM - 5:00 PM"
    },
    features: ["Unique Pieces", "Alterations", "Gift Wrapping", "Layaway"],
    dateAdded: "2026-03-10"
  },
  {
    id: 7,
    name: "Tech Repair Hub",
    category: "Services",
    categoryIcon: "🔧",
    address: "999 Circuit Drive, Tech Park",
    city: "Springfield",
    zipCode: "12348",
    phone: "(555) 789-0123",
    email: "fix@techrepairhub.com",
    website: "https://techrepairhub.com",
    description: "Expert repair services for smartphones, tablets, laptops, and computers. Fast turnaround, affordable prices, and a 90-day warranty on all repairs. Free diagnostics!",
    rating: 4.8,
    reviewCount: 245,
    image: "https://images.unsplash.com/photo-1597872250990-8f6152b79f31?w=800",
    hours: {
      monday: "9:00 AM - 7:00 PM",
      tuesday: "9:00 AM - 7:00 PM",
      wednesday: "9:00 AM - 7:00 PM",
      thursday: "9:00 AM - 7:00 PM",
      friday: "9:00 AM - 7:00 PM",
      saturday: "10:00 AM - 5:00 PM",
      sunday: "Closed"
    },
    features: ["Same-Day Service", "Data Recovery", "Screen Repair", "Battery Replacement"],
    dateAdded: "2026-03-12"
  },
  {
    id: 8,
    name: "The Corner Bistro",
    category: "Restaurant",
    categoryIcon: "🍽️",
    address: "111 Food Court, Midtown",
    city: "Springfield",
    zipCode: "12345",
    phone: "(555) 890-1234",
    email: "eat@cornerbistro.com",
    website: "https://cornerbistro.com",
    description: "Farm-to-table bistro serving seasonal American cuisine with a focus on local ingredients. Our menu changes monthly to showcase the best of what local farmers have to offer.",
    rating: 4.6,
    reviewCount: 189,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
    hours: {
      monday: "11:00 AM - 10:00 PM",
      tuesday: "11:00 AM - 10:00 PM",
      wednesday: "11:00 AM - 10:00 PM",
      thursday: "11:00 AM - 10:00 PM",
      friday: "11:00 AM - 11:00 PM",
      saturday: "10:00 AM - 11:00 PM",
      sunday: "10:00 AM - 9:00 PM"
    },
    features: ["Reservations", "Outdoor Patio", "Full Bar", "Private Events"],
    dateAdded: "2026-03-11"
  }
];

// Categories available for filtering
const categories = [
  { name: "All", icon: "🏪" },
  { name: "Coffee Shop", icon: "☕" },
  { name: "Bookstore", icon: "📚" },
  { name: "Garden & Home", icon: "🌿" },
  { name: "Bakery", icon: "🥖" },
  { name: "Health & Fitness", icon: "🧘" },
  { name: "Retail", icon: "👗" },
  { name: "Services", icon: "🔧" },
  { name: "Restaurant", icon: "🍽️" }
];

/**
 * Get all businesses
 * @returns {Array} Array of all business objects
 */
function getAllBusinesses() {
  return businessData;
}

/**
 * Get business by ID
 * @param {number} id - Business ID
 * @returns {Object|null} Business object or null if not found
 */
function getBusinessById(id) {
  return businessData.find(business => business.id === id) || null;
}

/**
 * Filter businesses by category
 * @param {string} category - Category name to filter by
 * @returns {Array} Filtered array of businesses
 */
function filterByCategory(category) {
  if (category === "All") {
    return businessData;
  }
  return businessData.filter(business => business.category === category);
}

/**
 * Search businesses by name or description
 * @param {string} query - Search query
 * @returns {Array} Filtered array of businesses
 */
function searchBusinesses(query) {
  const searchTerm = query.toLowerCase().trim();
  if (!searchTerm) {
    return businessData;
  }
  return businessData.filter(business => 
    business.name.toLowerCase().includes(searchTerm) ||
    business.description.toLowerCase().includes(searchTerm) ||
    business.category.toLowerCase().includes(searchTerm)
  );
}

/**
 * Get newest businesses (sorted by date added)
 * @param {number} limit - Maximum number of businesses to return
 * @returns {Array} Array of newest businesses
 */
function getNewestBusinesses(limit = 4) {
  return [...businessData]
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
    .slice(0, limit);
}

/**
 * Get businesses by rating (highest first)
 * @param {number} limit - Maximum number of businesses to return
 * @returns {Array} Array of top-rated businesses
 */
function getTopRatedBusinesses(limit = 4) {
  return [...businessData]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    businessData,
    categories,
    getAllBusinesses,
    getBusinessById,
    filterByCategory,
    searchBusinesses,
    getNewestBusinesses,
    getTopRatedBusinesses
  };
}

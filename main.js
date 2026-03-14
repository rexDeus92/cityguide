/**
 * CityGuide - Main JavaScript
 * Handles navigation, form validation, search filtering, and dynamic content
 */

// ============================================
// DOM ELEMENTS & STATE
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initHomePage();
  initListingPage();
  initSubmitPage();
  initHeaderSearch();
});

// ============================================
// NAVIGATION
// ============================================

/**
 * Initialize mobile navigation toggle
 */
function initNavigation() {
  const navToggle = document.querySelector('.nav-toggle');
  const headerNav = document.querySelector('.header-nav');

  if (navToggle && headerNav) {
    navToggle.addEventListener('click', () => {
      headerNav.classList.toggle('active');
      navToggle.classList.toggle('active');
    });

    // Close nav when clicking outside
    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !headerNav.contains(e.target)) {
        headerNav.classList.remove('active');
        navToggle.classList.remove('active');
      }
    });
  }
}

// ============================================
// HEADER SEARCH (Global)
// ============================================

/**
 * Initialize header search functionality
 */
function initHeaderSearch() {
  const headerSearchInput = document.querySelector('.header-search input');
  
  if (headerSearchInput) {
    headerSearchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const query = headerSearchInput.value.trim();
        if (query) {
          // Redirect to home page with search query
          window.location.href = `index.html?search=${encodeURIComponent(query)}`;
        }
      }
    });
  }
}

// ============================================
// HOME PAGE FUNCTIONALITY
// ============================================

/**
 * Initialize home page features
 */
function initHomePage() {
  // Only run on home page
  if (!document.querySelector('.hero-search')) return;

  const searchInput = document.querySelector('.hero-search input');
  const categoryItems = document.querySelectorAll('.category-item');
  const businessGrid = document.querySelector('.business-grid');

  // Handle search input
  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query && businessGrid) {
          filterBusinesses(query, null);
        }
      }
    });

    // Check for URL search parameter on page load
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    if (searchQuery && searchInput) {
      searchInput.value = searchQuery;
      filterBusinesses(searchQuery, null);
    }
  }

  // Handle category clicks
  categoryItems.forEach(item => {
    item.addEventListener('click', () => {
      const category = item.dataset.category;
      const categoryName = item.querySelector('.category-name')?.textContent;
      
      // Update search input
      if (searchInput) {
        searchInput.value = '';
      }
      
      filterBusinesses(null, category);
      
      // Scroll to results
      const resultsSection = document.querySelector('.newest-additions');
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/**
 * Filter and display businesses based on search or category
 * @param {string|null} searchQuery - Search term
 * @param {string|null} category - Category to filter by
 */
function filterBusinesses(searchQuery, category) {
  const businessGrid = document.querySelector('.business-grid');
  if (!businessGrid) return;

  let filtered = [...businessData];

  // Apply category filter
  if (category && category !== 'All') {
    filtered = filtered.filter(b => b.category === category);
  }

  // Apply search filter
  if (searchQuery) {
    const query = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(b => 
      b.name.toLowerCase().includes(query) ||
      b.description.toLowerCase().includes(query) ||
      b.category.toLowerCase().includes(query)
    );
  }

  // Update section title
  const sectionTitle = document.querySelector('.newest-additions h2');
  if (sectionTitle) {
    if (searchQuery) {
      sectionTitle.textContent = `Search Results for "${searchQuery}"`;
    } else if (category && category !== 'All') {
      sectionTitle.textContent = `${category} Businesses`;
    } else {
      sectionTitle.textContent = 'Newest Additions';
    }
  }

  // Render results
  if (filtered.length === 0) {
    businessGrid.innerHTML = `
      <div class="no-results" style="grid-column: 1 / -1;">
        <div class="no-results-icon">🔍</div>
        <h3>No businesses found</h3>
        <p>Try adjusting your search or category filter</p>
      </div>
    `;
  } else {
    businessGrid.innerHTML = filtered.map(business => createBusinessCard(business)).join('');
  }
}

/**
 * Render newest businesses on home page
 */
function renderNewestBusinesses() {
  const businessGrid = document.querySelector('.business-grid');
  if (!businessGrid) return;

  const newest = getNewestBusinesses(8);
  businessGrid.innerHTML = newest.map(business => createBusinessCard(business)).join('');
}

/**
 * Create HTML for a business card
 * @param {Object} business - Business object
 * @returns {string} HTML string
 */
function createBusinessCard(business) {
  const stars = generateStars(business.rating);
  
  return `
    <a href="listing_result.html?id=${business.id}" class="business-card">
      <img src="${business.image}" alt="${business.name}" class="business-card-image" 
           onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 200%22><rect fill=%22%23E0E0E0%22 width=%22400%22 height=%22200%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%23999%22 font-size=%2224%22>${business.categoryIcon} ${business.category}</text></svg>'">
      <div class="business-card-content">
        <span class="business-card-category">${business.categoryIcon} ${business.category}</span>
        <h3>${business.name}</h3>
        <p class="business-card-address">📍 ${business.address}</p>
        <div class="business-card-rating">
          <span class="stars">${stars}</span>
          <span class="rating-count">(${business.reviewCount})</span>
        </div>
      </div>
    </a>
  `;
}

/**
 * Generate star rating HTML
 * @param {number} rating - Rating value (0-5)
 * @returns {string} HTML string with stars
 */
function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  let stars = '';
  
  for (let i = 0; i < fullStars; i++) {
    stars += '★';
  }
  if (hasHalfStar) {
    stars += '½';
  }
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars += '☆';
  }
  
  return stars;
}

// ============================================
// LISTING PAGE FUNCTIONALITY
// ============================================

/**
 * Initialize listing result page
 */
function initListingPage() {
  // Only run on listing page
  const listingTitle = document.querySelector('.listing-title');
  if (!listingTitle) return;

  const urlParams = new URLSearchParams(window.location.search);
  const businessId = parseInt(urlParams.get('id'));

  if (businessId) {
    loadBusinessListing(businessId);
  } else {
    // Redirect to home if no ID provided
    window.location.href = 'index.html';
  }
}

/**
 * Load and display business details
 * @param {number} id - Business ID
 */
function loadBusinessListing(id) {
  const business = getBusinessById(id);
  
  if (!business) {
    document.querySelector('.listing-main').innerHTML = `
      <div class="no-results" style="grid-column: 1 / -1;">
        <div class="no-results-icon">😕</div>
        <h3>Business not found</h3>
        <p>The listing you're looking for doesn't exist.</p>
        <a href="index.html" class="submit-btn" style="display: inline-flex; margin-top: 1rem;">
          ← Back to Home
        </a>
      </div>
    `;
    return;
  }

  // Update page title
  document.title = `${business.name} - CityGuide`;

  // Populate hero section
  document.querySelector('.listing-title').textContent = business.name;
  document.querySelector('.listing-category-badge').innerHTML = 
    `${business.categoryIcon} ${business.category}`;

  // Populate main content
  const detailsContainer = document.querySelector('.listing-details');
  if (detailsContainer) {
    detailsContainer.innerHTML = `
      <img src="${business.image}" alt="${business.name}" class="listing-image-large"
           onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 800 400%22><rect fill=%22%23E0E0E0%22 width=%22800%22 height=%22400%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%23999%22 font-size=%2232%22>${business.categoryIcon} ${business.name}</text></svg>'">
      
      <div class="rating-large">
        <span class="rating-number">${business.rating}</span>
        <div>
          <span class="rating-stars-large">${generateStars(business.rating)}</span>
          <div class="rating-total">${business.reviewCount} reviews</div>
        </div>
      </div>

      <p class="listing-description">${business.description}</p>

      <div class="listing-features">
        ${business.features.map(feature => `
          <div class="feature-item">
            <span class="feature-icon">✓</span>
            <span>${feature}</span>
          </div>
        `).join('')}
      </div>

      <div class="feature-item" style="margin-top: 1rem;">
        <span class="feature-icon">📍</span>
        <span>${business.address}, ${business.city} ${business.zipCode}</span>
      </div>
    `;
  }

  // Populate sidebar
  const sidebar = document.querySelector('.listing-sidebar');
  if (sidebar) {
    sidebar.innerHTML = `
      <div class="sidebar-card">
        <h3>🕐 Opening Hours</h3>
        <table class="hours-table">
          <tr><td>Monday</td><td>${business.hours.monday}</td></tr>
          <tr><td>Tuesday</td><td>${business.hours.tuesday}</td></tr>
          <tr><td>Wednesday</td><td>${business.hours.wednesday}</td></tr>
          <tr><td>Thursday</td><td>${business.hours.thursday}</td></tr>
          <tr><td>Friday</td><td>${business.hours.friday}</td></tr>
          <tr><td>Saturday</td><td>${business.hours.saturday}</td></tr>
          <tr><td>Sunday</td><td>${business.hours.sunday}</td></tr>
        </table>
      </div>

      <div class="sidebar-card">
        <h3>📞 Contact</h3>
        <div class="contact-buttons">
          <a href="tel:${business.phone}" class="contact-btn contact-btn-primary">
            📞 ${business.phone}
          </a>
          <a href="mailto:${business.email}" class="contact-btn contact-btn-secondary">
            ✉️ Email
          </a>
          <a href="${business.website}" target="_blank" rel="noopener" class="contact-btn contact-btn-secondary">
            🌐 Visit Website
          </a>
        </div>
      </div>
    `;
  }
}

// ============================================
// SUBMIT LISTING PAGE FUNCTIONALITY
// ============================================

/**
 * Initialize submit listing page
 */
function initSubmitPage() {
  const submitForm = document.querySelector('.submit-form');
  if (!submitForm) return;

  const form = submitForm.querySelector('form');
  if (!form) return;

  // Add form submission handler
  form.addEventListener('submit', handleFormSubmit);

  // Add real-time validation
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        validateField(input);
      }
    });
  });

  // Populate category dropdown
  const categorySelect = form.querySelector('#category');
  if (categorySelect && categories) {
    categories.forEach(cat => {
      const option = document.createElement('option');
      option.value = cat.name;
      option.textContent = `${cat.icon} ${cat.name}`;
      categorySelect.appendChild(option);
    });
  }
}

/**
 * Handle form submission
 * @param {Event} e - Submit event
 */
function handleFormSubmit(e) {
  e.preventDefault();

  const form = e.target;
  let isValid = true;

  // Validate all fields
  const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
  inputs.forEach(input => {
    if (!validateField(input)) {
      isValid = false;
    }
  });

  if (isValid) {
    // Show success message
    const formData = new FormData(form);
    const businessData = Object.fromEntries(formData.entries());
    
    console.log('Form submitted successfully:', businessData);
    // In production, you would send this to your backend API
    
    showSuccessMessage(form);
  }
}

/**
 * Validate a single form field
 * @param {HTMLElement} field - Form field element
 * @returns {boolean} Whether field is valid
 */
function validateField(field) {
  const value = field.value.trim();
  const name = field.name;
  let isValid = true;
  let errorMessage = '';

  // Clear previous error state
  field.classList.remove('error');
  const errorEl = field.parentElement.querySelector('.error-message');
  if (errorEl) errorEl.classList.remove('show');

  // Required field validation
  if (field.required && !value) {
    isValid = false;
    errorMessage = 'This field is required';
  }

  // Email validation
  if (name === 'email' && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      isValid = false;
      errorMessage = 'Please enter a valid email address';
    }
  }

  // Phone validation (basic)
  if (name === 'phone' && value) {
    const phoneRegex = /^[\d\s\-\(\)\+]+$/;
    if (!phoneRegex.test(value)) {
      isValid = false;
      errorMessage = 'Please enter a valid phone number';
    }
  }

  // URL validation
  if (name === 'website' && value) {
    try {
      new URL(value.startsWith('http') ? value : `https://${value}`);
    } catch {
      isValid = false;
      errorMessage = 'Please enter a valid website URL';
    }
  }

  // Minimum length validation
  if (name === 'description' && value && value.length < 20) {
    isValid = false;
    errorMessage = 'Description must be at least 20 characters';
  }

  // Update UI
  if (!isValid) {
    field.classList.add('error');
    if (errorEl) {
      errorEl.textContent = errorMessage;
      errorEl.classList.add('show');
    }
  }

  return isValid;
}

/**
 * Show success message after form submission
 * @param {HTMLElement} form - Form element
 */
function showSuccessMessage(form) {
  const successDiv = document.querySelector('.form-success');
  if (successDiv) {
    form.style.display = 'none';
    successDiv.classList.add('show');
    
    // Scroll to top of form
    successDiv.scrollIntoView({ behavior: 'smooth' });
  }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format phone number for display
 * @param {string} phone - Raw phone number
 * @returns {string} Formatted phone number
 */
function formatPhone(phone) {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
}

/**
 * Get current day of week
 * @returns {string} Current day name
 */
function getCurrentDay() {
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  return days[new Date().getDay()];
}

/**
 * Check if business is currently open
 * @param {Object} hours - Business hours object
 * @returns {boolean} Whether business is open
 */
function isBusinessOpen(hours) {
  const now = new Date();
  const day = getCurrentDay();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTime = currentHour + currentMinute / 60;

  const todayHours = hours[day];
  if (!todayHours || todayHours === 'Closed') {
    return false;
  }

  // Parse hours (simplified - assumes format like "9:00 AM - 5:00 PM")
  // In production, use a proper time parsing library
  return true; // Placeholder
}

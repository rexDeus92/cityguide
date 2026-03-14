# CityGuide 🏙️

[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-181717?style=for-the-badge&logo=github)](https://rexdeus92.github.io/cityguide)

A modern, responsive directory website for local small businesses. Built with vanilla HTML5, CSS3, and JavaScript.

**🌐 Live Demo:** [https://rexdeus92.github.io/cityguide](https://rexdeus92.github.io/cityguide)

## Features

- **🏠 Home Page**: Search and browse local businesses by category
- **📋 Business Listings**: Detailed business profiles with hours, contact info, and ratings
- **✏️ Submit Listing**: Multi-step form with client-side validation
- **📱 Fully Responsive**: Works on desktop, tablet, and mobile devices
- **🔍 Live Search**: Filter businesses by name, category, or description
- **🎨 Modern UI**: Clean design with friendly orange (#F39C12) color scheme

## Project Structure

```
cityguide/
├── index.html          # Home page with search and category browsing
├── listing_result.html # Business detail page
├── submit_listing.html # Business submission form
├── main.css            # Main stylesheet with responsive design
├── main.js             # JavaScript for interactivity and validation
├── data.js             # Dummy business data and utility functions
├── icons/              # Directory for SVG icons (optional)
└── README.md           # This file
```

## Quick Start

1. **Clone or download** this project to your local machine
2. **Open `index.html`** in any modern web browser
3. **Navigate** through the pages to explore the features

### Using a Local Server (Recommended)

For the best experience, serve the files using a local development server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (npx)
npx serve .

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Pages Overview

### 1. Home Page (`index.html`)

- Hero section with prominent search bar
- Category icons for quick filtering (Coffee, Restaurants, Retail, Books, etc.)
- "Newest Additions" section displaying recent business listings
- Business cards with ratings, addresses, and category badges

### 2. Listing Result Page (`listing_result.html`)

- Large hero image with business name overlay
- Full business description and features
- Operating hours table
- Contact buttons (Call, Email, Visit Website)
- Rating display with star visualization
- Related businesses section

### 3. Submit Listing Page (`submit_listing.html`)

- Multi-section form with organized fields:
  - Business Information (name, category, description)
  - Location & Address
  - Contact Information
  - Business Hours
  - Features & Amenities
- Real-time form validation
- Success confirmation message

## JavaScript Features

### Search & Filtering
- Search businesses by name, description, or category
- Filter by clicking category icons
- URL parameter support for search queries

### Form Validation
- Required field validation
- Email format validation
- Phone number validation
- URL validation
- Minimum character count for descriptions
- Real-time error feedback

### Dynamic Content
- Business data loaded from `data.js`
- Star rating generation
- Related businesses suggestions
- Responsive navigation toggle

## Customization

### Changing Colors

Edit the CSS variables in `main.css`:

```css
:root {
  --primary-color: #F39C12;    /* Main orange color */
  --primary-dark: #D68910;     /* Hover states */
  --primary-light: #F9E79F;    /* Accent backgrounds */
  --text-dark: #2C3E50;        /* Primary text */
  --text-light: #7F8C8D;       /* Secondary text */
}
```

### Adding New Businesses

Edit the `businessData` array in `data.js`:

```javascript
{
  id: 9,
  name: "Your Business Name",
  category: "Category",
  categoryIcon: "🏪",
  address: "123 Street Name",
  city: "City",
  zipCode: "12345",
  phone: "(555) 000-0000",
  email: "email@example.com",
  website: "https://example.com",
  description: "Business description...",
  rating: 5.0,
  reviewCount: 0,
  image: "URL to image",
  hours: { /* ... */ },
  features: ["Feature 1", "Feature 2"],
  dateAdded: "2026-03-13"
}
```

### Adding New Categories

1. Add to the `categories` array in `data.js`
2. Add corresponding category item in `index.html`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus states for all interactive elements
- Alt text for images with fallbacks

## Future Enhancements

- [ ] Backend API integration
- [ ] User authentication
- [ ] Business owner dashboard
- [ ] Review and rating system
- [ ] Map integration
- [ ] Image upload functionality
- [ ] Email notifications
- [ ] Admin moderation panel

## License

This project is open source and available for personal and commercial use.

## Credits

Built with ❤️ for local small businesses everywhere.

---

**CityGuide** - Connecting you with the best local small businesses in your city.

git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/rexDeus92/cityguide.git
git push -u origin main
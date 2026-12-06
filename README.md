# LagosRealty - Real Estate Website

A professional, fully responsive frontend website for a Nigerian real estate company built with modern web technologies.

## Project Overview

LagosRealty is a comprehensive real estate website featuring property listings, search functionality, detailed property pages, company information, and contact forms. The design is tailored for the Nigerian market with local context and cultural relevance.

##  Features

### Pages
- **Home Page** (`index.html`)
  - Hero section with property search
  - Featured properties showcase
  - Popular locations across Nigeria
  - Statistics counter
  - Services overview
  - How it works section
  - Client testimonials
  - Team/agents showcase
  - Call-to-action sections

- **Properties Page** (`properties.html`)
  - Advanced filtering system (location, price, type, bedrooms, etc.)
  - Dynamic property cards
  - Sorting options
  - Grid/list view toggle
  - Pagination
  - Real-time search

- **Property Detail Page** (`property-detail.html`)
  - Image gallery with thumbnails
  - Tabbed content (Overview, Features, Location)
  - Property specifications
  - Contact agent sidebar
  - Similar properties
  - Inquiry form

- **About Us Page** (`about.html`)
  - Company story and history
  - Mission, vision & values
  - Statistics & achievements
  - Leadership team
  - Why choose us section

- **Contact Page** (`contact.html`)
  - Comprehensive contact form
  - Contact information card
  - Branch office locations
  - FAQ accordion section
  - Embedded Google Maps location map

### Design Features
- **Color Scheme**: Deep green (#0A4A2E), Gold (#C9A84C), White/Light grays
- **Typography**: Playfair Display (headings), Inter (body text)
- **Fully Responsive**: Works on desktop, tablet, and mobile
- **Modern UI/UX**: Smooth animations, transitions, and micro-interactions
- **Accessibility**: Semantic HTML, ARIA labels, proper contrast ratios

### Interactive Features
- Sticky navigation that changes on scroll
- Mobile hamburger menu
- Property wishlist (localStorage)
- Image gallery with navigation
- Tabbed content sections
- Search and filter functionality
- Counter animations on scroll
- Scroll-to-top button
- WhatsApp floating button
- Toast notifications
- Reveal animations on scroll

## File Structure

```
real estate/
├── index.html              # Home page
├── properties.html         # Property listings
├── property-detail.html    # Single property details
├── about.html             # About us page
├── contact.html           # Contact page
├── README.md              # This file
│
├── styles/
│   ├── main.css           # Core styles, variables, utilities
│   ├── components.css     # Component-specific styles
│   ├── luxury.css         # Editorial homepage design system
│   └── refined.css        # Shared visual refinements for interior pages
│
├── js/
│   ├── main.js           # Main JavaScript functionality
│   ├── luxury.js          # Homepage interactions and property search
│   └── properties.js      # Properties page filters and rendering
│
└── images/               # Image assets folder (empty - add your images here)
```

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code recommended)
- Optional: A local web server

### Installation

1. **Extract or navigate to the project folder**
   ```
   cd "c:\Users\HomePC\Desktop\real estate"
   ```

2. **Open in a browser**
   - Simply double-click `index.html` to open in your default browser
   - OR use a local web server for best results

3. **Using a local web server (recommended)**
   
   **Option A: VS Code Live Server**
   - Install "Live Server" extension in VS Code
   - Right-click `index.html` and select "Open with Live Server"
   
   **Option B: Python**
   ```bash
   # Python 3
   python -m http.server 8000
   ```
   Then visit: `http://localhost:8000`
   
   **Option C: Node.js**
   ```bash
   npx serve
   ```

## Customization Guide

### Changing Colors
Edit the CSS variables in `styles/main.css` (lines 11-29):
```css
:root {
  --primary: #0A4A2E;        /* Main green color */
  --accent: #C9A84C;         /* Gold/accent color */
  --text-dark: #1a1a1a;      /* Dark text */
  /* ... more variables */
}
```

### Changing Company Name
1. Find and replace "LagosRealty" with your company name
2. Update the diamond mark and wordmark in navigation
3. Update footer copyright and company details

### Adding Your Own Images

**Property Images:**
- Replace the Unsplash URLs in HTML files with your own image URLs
- Recommended size: 800x600px minimum
- Format: JPG or WebP for best performance

**Logo:**
- Replace the `.lux-logo__mark` diamond with your logo image
- Or keep the diamond mark and update its styling

### Modifying Property Data
Edit the `propertiesData` array in `js/properties.js` (starting at line 8) to add/modify properties:
```javascript
{
  id: 1,
  title: 'Your Property Title',
  location: 'Location, City',
  price: 85000000,
  type: 'sale', // or 'rent'
  category: 'house', // or 'apartment', 'land', 'commercial'
  bedrooms: 5,
  bathrooms: 4,
  area: 450,
  featured: true,
  image: 'your-image-url.jpg',
  agent: 'Agent Name'
}
```

### Phone Numbers & Contact Info
Update throughout all HTML files:
- Phone: `+234 802 245 8511`
- Email: `enniewealth209@gmail.com`
- WhatsApp: Update the href in WhatsApp float button
- Addresses: Update in footer and contact page

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1024px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Custom Properties, Animations
- **JavaScript (ES6+)**: Vanilla JS, no frameworks
- **Font Awesome 6.5.0**: Icons
- **Google Fonts**: Playfair Display, Inter

### CSS Architecture
- CSS Custom Properties for theming
- BEM-inspired naming convention
- Mobile-first responsive design
- Utility classes for common patterns

### JavaScript Features
- Modular code organization
- Event delegation
- IntersectionObserver for scroll animations
- LocalStorage for wishlist
- Responsive navigation
- Form validation

## Adding New Pages

1. Create a new HTML file (e.g., `blog.html`)
2. Copy the structure from an existing page
3. Update the navigation links in all pages
4. Update the footer
5. Add page-specific styles if needed

## SEO & Performance Tips

1. **Images:**
   - Add `loading="lazy"` to images (already added to property cards)
   - Optimize images before uploading (compress to WebP format)
   - Use descriptive alt text

2. **Meta Tags:**
   - Update meta descriptions in each HTML file
   - Add Open Graph tags for social sharing

3. **Performance:**
   - Minify CSS and JS for production
   - Use a CDN for Font Awesome (already implemented)
   - Consider using a build tool (Webpack, Vite) for optimization

## Known Limitations

1. **Backend Integration Needed:**
   - Contact forms currently use JavaScript simulation
   - No actual email sending (needs backend)
   - Property data is hardcoded in JavaScript

2. **Image Placeholders:**
   - Using Unsplash URLs
   - Replace with actual property images

3. **Map Integration:**
   - The Contact page embeds a Google Maps location map
   - The property-detail location tab remains a placeholder
   - Confirm office and property locations before launch

## Future Enhancements

- Backend integration (Node.js/PHP)
- Database for properties (MySQL/MongoDB)
- User authentication & saved searches
- Admin dashboard for property management
- Real-time chat with agents
- Property comparison feature
- Mortgage calculator
- Email newsletter integration
- Blog section
- Multi-language support (English/Yoruba/Igbo/Hausa)

## License

This is a demonstration project. Feel free to use and modify for your real estate business.

##  Support

For customization help or questions:
- Review the inline code comments
- Check browser console for any errors
- Ensure all file paths are correct

## Credits

- Design & Development: Professional standard frontend
- Icons: Font Awesome
- Fonts: Google Fonts
- Sample Images: Unsplash (replace with your own)

---

**Made with for the Nigerian Real Estate Market**

Last Updated: December 2026

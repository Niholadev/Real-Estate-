/* =============================================
   LAGOSREALTY GROUP - Properties Page JavaScript
   ============================================= */

'use strict';

// Sample property data
const propertiesData = [
  {
    id: 1,
    title: '5 Bedroom Duplex in Lekki Phase 1',
    location: 'Lekki Phase 1, Lagos',
    price: 85000000,
    type: 'sale',
    category: 'house',
    bedrooms: 5,
    bathrooms: 4,
    area: 450,
    featured: true,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    agent: 'Adebayo Johnson'
  },
  {
    id: 2,
    title: '3 Bedroom Apartment in Ikoyi',
    location: 'Ikoyi, Lagos',
    price: 2500000,
    type: 'rent',
    category: 'apartment',
    bedrooms: 3,
    bathrooms: 2,
    area: 180,
    featured: false,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
    agent: 'Chioma Okafor'
  },
  {
    id: 3,
    title: '4 Bedroom Terrace in Victoria Island',
    location: 'Victoria Island, Lagos',
    price: 120000000,
    type: 'sale',
    category: 'house',
    bedrooms: 4,
    bathrooms: 5,
    area: 320,
    featured: true,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
    agent: 'Ibrahim Musa'
  },
  {
    id: 4,
    title: 'Luxury 2 Bedroom Flat in Banana Island',
    location: 'Banana Island, Lagos',
    price: 5000000,
    type: 'rent',
    category: 'apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 150,
    featured: false,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
    agent: 'Funmilayo Adeleke'
  },
  {
    id: 5,
    title: '6 Bedroom Mansion in Parkview Estate',
    location: 'Parkview Estate, Ikoyi',
    price: 350000000,
    type: 'sale',
    category: 'house',
    bedrooms: 6,
    bathrooms: 7,
    area: 650,
    featured: true,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    agent: 'Emeka Obi'
  },
  {
    id: 6,
    title: 'Modern 3 Bedroom Flat in Ajah',
    location: 'Ajah, Lagos',
    price: 1200000,
    type: 'rent',
    category: 'apartment',
    bedrooms: 3,
    bathrooms: 3,
    area: 160,
    featured: false,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    agent: 'Blessing Okoro'
  },
  {
    id: 7,
    title: '5 Bedroom Semi-Detached in Ikeja GRA',
    location: 'Ikeja GRA, Lagos',
    price: 95000000,
    type: 'sale',
    category: 'house',
    bedrooms: 5,
    bathrooms: 5,
    area: 400,
    featured: false,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
    agent: 'Adebayo Johnson'
  },
  {
    id: 8,
    title: '4 Bedroom Duplex in Ikate',
    location: 'Ikate, Lekki',
    price: 3500000,
    type: 'rent',
    category: 'house',
    bedrooms: 4,
    bathrooms: 4,
    area: 280,
    featured: false,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
    agent: 'Chioma Okafor'
  },
  {
    id: 9,
    title: 'Penthouse in Eko Atlantic City',
    location: 'Eko Atlantic, Lagos',
    price: 7500000,
    type: 'rent',
    category: 'apartment',
    bedrooms: 4,
    bathrooms: 4,
    area: 320,
    featured: true,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
    agent: 'Ibrahim Musa'
  },
  {
    id: 10,
    title: '5 Bedroom Villa in Maitama',
    location: 'Maitama, Abuja',
    price: 420000000,
    type: 'sale',
    category: 'house',
    bedrooms: 5,
    bathrooms: 6,
    area: 580,
    featured: true,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    agent: 'Adebayo Johnson'
  },
  {
    id: 11,
    title: '3 Bedroom Apartment in Maitama',
    location: 'Maitama, Abuja',
    price: 8500000,
    type: 'rent',
    category: 'apartment',
    bedrooms: 3,
    bathrooms: 3,
    area: 210,
    featured: false,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
    agent: 'Chioma Okafor'
  },
  {
    id: 12,
    title: '4 Bedroom Home in Old GRA',
    location: 'Old GRA, Port Harcourt',
    price: 160000000,
    type: 'sale',
    category: 'house',
    bedrooms: 4,
    bathrooms: 5,
    area: 420,
    featured: false,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
    agent: 'Emeka Obi'
  }
];

let filteredProperties = [...propertiesData];
let currentPage = 1;
const itemsPerPage = 6;

// DOM Elements
const propertiesGrid = document.getElementById('propertiesGrid');
const resultsCount = document.getElementById('resultsCount');
const sortSelect = document.getElementById('sortSelect');
const searchInput = document.getElementById('searchInput');
const locationFilter = document.getElementById('locationFilter');
const typeFilter = document.getElementById('typeFilter');
const categoryFilter = document.getElementById('categoryFilter');
const minPriceFilter = document.getElementById('minPriceFilter');
const maxPriceFilter = document.getElementById('maxPriceFilter');
const bedroomsFilter = document.getElementById('bedroomsFilter');
const filterBtn = document.getElementById('filterBtn');
const resetBtn = document.getElementById('resetBtn');
const paginationContainer = document.getElementById('pagination');
let searchMinPrice = null;
let searchMaxPrice = null;

// Format currency
function formatPrice(price, type) {
  const formatted = price.toLocaleString('en-NG');
  if (type === 'rent') {
    return `₦${formatted}/year`;
  }
  return `₦${formatted}`;
}

function renderPropertyDetail() {
  const propertyId = new URLSearchParams(window.location.search).get('id');
  const detailGrid = document.querySelector('.property-detail-grid');
  if (!propertyId || !detailGrid) return;

  const property = propertiesData.find(item => item.id === Number(propertyId));
  if (!property) {
    const message = document.createElement('p');
    message.textContent = 'This property could not be found.';
    const link = document.createElement('a');
    link.href = 'properties.html';
    link.textContent = 'Browse all properties';
    detailGrid.replaceChildren(message, link);
    return;
  }

  if (property.id === 1) return;

  document.title = `${property.title} | LagosRealty`;
  document.getElementById('detailTitle').textContent = property.title;
  document.getElementById('detailLocation').textContent = property.location;
  document.getElementById('detailPriceLabel').textContent = property.type === 'rent' ? 'Annual Rent' : 'Sale Price';
  document.getElementById('detailPrice').textContent = formatPrice(property.price, property.type);
  document.getElementById('detailTypeBadge').textContent = property.type === 'rent' ? 'For Rent' : 'For Sale';
  document.getElementById('detailTypeBadge').className = `badge badge-${property.type}`;
  document.getElementById('detailBedrooms').textContent = property.bedrooms;
  document.getElementById('detailBathrooms').textContent = property.bathrooms;
  document.getElementById('detailArea').textContent = `${property.area}m²`;
  const categoryLabels = {
    house: 'House / Duplex',
    apartment: 'Apartment / Flat',
    land: 'Land',
    commercial: 'Commercial'
  };
  document.getElementById('detailCategory').textContent = categoryLabels[property.category] || 'Property';
  document.getElementById('detailAgent').textContent = property.agent;
  document.querySelector('.sidebar-agent-img').textContent = property.agent.charAt(0);
  document.querySelector('.sidebar-agent .rating').hidden = true;
  document.getElementById('detailDescription').textContent =
    `${property.title} is located in ${property.location}. Contact our team to arrange a viewing and request verified property information.`;
  document.getElementById('detailDescriptionAdditional').hidden = true;

  const galleryMain = document.getElementById('galleryMain');
  galleryMain.src = property.image;
  galleryMain.alt = property.title;
  document.querySelector('.gallery-thumbs').hidden = true;
  document.querySelector('.gallery-nav').hidden = true;

  document.querySelectorAll('[data-detail-extra], .tab-btn[data-tab="features"], .tab-btn[data-tab="location"], #features, #location')
    .forEach(element => {
      element.hidden = true;
    });
}

// Render property card
function renderPropertyCard(property) {
  const badgeClass = property.type === 'sale' ? 'badge-sale' : 'badge-rent';
  const badgeText = property.type === 'sale' ? 'For Sale' : 'For Rent';
  const featuredClass = property.featured ? 'featured-card' : '';

  return `
    <div class="property-card ${featuredClass} reveal">
      <div class="property-card-image">
        <img src="${property.image}" alt="${property.title}" loading="lazy">
        <div class="card-badges">
          <span class="badge ${badgeClass}">${badgeText}</span>
          ${property.featured ? '<span class="badge badge-featured">Featured</span>' : ''}
        </div>
        <div class="card-actions">
          <button class="card-action-btn" data-id="${property.id}" title="Add to wishlist">
            <i class="far fa-heart"></i>
          </button>
          <button class="card-action-btn" title="Share">
            <i class="fas fa-share-alt"></i>
          </button>
        </div>
        <div class="property-card-price-overlay">
          <div class="price">${formatPrice(property.price, property.type)}</div>
        </div>
      </div>
      <div class="property-card-body">
        <h3><a href="property-detail.html?id=${property.id}">${property.title}</a></h3>
        <div class="property-location">
          <i class="fas fa-map-marker-alt"></i>
          <span>${property.location}</span>
        </div>
        <div class="property-features">
          <div class="property-feature">
            <i class="fas fa-bed"></i>
            <span>${property.bedrooms} Beds</span>
          </div>
          <div class="property-feature">
            <i class="fas fa-bath"></i>
            <span>${property.bathrooms} Baths</span>
          </div>
          <div class="property-feature">
            <i class="fas fa-ruler-combined"></i>
            <span>${property.area}m²</span>
          </div>
        </div>
        <div class="property-card-footer">
          <div class="agent-mini">
            <div class="agent-mini-avatar">${property.agent.charAt(0)}</div>
            <span class="agent-mini-name">${property.agent.split(' ')[0]}</span>
          </div>
          <a href="property-detail.html?id=${property.id}" class="view-btn">
            View Details <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  `;
}

// Render properties
function renderProperties() {
  if (!propertiesGrid) return;

  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const pageProperties = filteredProperties.slice(start, end);

  if (pageProperties.length === 0) {
    propertiesGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
        <i class="fas fa-home" style="font-size: 3rem; color: var(--mid-gray); margin-bottom: 16px; display: block;"></i>
        <h3 style="color: var(--text-mid); margin-bottom: 8px;">No properties found</h3>
        <p style="color: var(--text-light);">Try adjusting your filters or search criteria.</p>
      </div>
    `;
  } else {
    propertiesGrid.innerHTML = pageProperties.map(renderPropertyCard).join('');
  }

  // Re-init wishlist for newly rendered cards
  if (typeof initWishlist === 'function') initWishlist();

  // Re-init reveal animations
  if (typeof initRevealAnimations === 'function') {
    setTimeout(initRevealAnimations, 50);
  }
}

// Update results count
function updateResultsCount() {
  if (resultsCount) {
    resultsCount.innerHTML = `Showing <span>${filteredProperties.length}</span> properties`;
  }
}

// Render pagination
function renderPagination() {
  if (!paginationContainer) return;

  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  if (totalPages <= 1) {
    paginationContainer.innerHTML = '';
    return;
  }

  let html = '';

  // Previous
  html += `<button class="page-btn arrow" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}">
    <i class="fas fa-chevron-left"></i>
  </button>`;

  // Pages
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      html += `<span class="page-btn" style="cursor:default; border:none;">...</span>`;
    }
  }

  // Next
  html += `<button class="page-btn arrow" ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}">
    <i class="fas fa-chevron-right"></i>
  </button>`;

  paginationContainer.innerHTML = html;

  // Event listeners
  paginationContainer.querySelectorAll('.page-btn[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentPage = parseInt(btn.dataset.page);
      renderProperties();
      renderPagination();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

// Filter properties
function filterProperties() {
  let results = [...propertiesData];

  // Search
  const search = searchInput?.value.toLowerCase();
  if (search) {
    results = results.filter(p =>
      p.title.toLowerCase().includes(search) ||
      p.location.toLowerCase().includes(search)
    );
  }

  // Type
  const type = typeFilter?.value;
  if (type && type !== 'all') {
    results = results.filter(p => p.type === type);
  }

  // Category
  const category = categoryFilter?.value;
  if (category && category !== 'all') {
    results = results.filter(p => p.category === category);
  }

  // Location
  const location = locationFilter?.value;
  if (location && location !== 'all') {
    results = results.filter(p => p.location.includes(location));
  }

  // Price
  const minPrice = parseFloat(minPriceFilter?.value || searchMinPrice) || 0;
  const maxPrice = parseFloat(maxPriceFilter?.value || searchMaxPrice) || Infinity;
  results = results.filter(p => p.price >= minPrice && p.price <= maxPrice);

  // Bedrooms
  const bedrooms = bedroomsFilter?.value;
  if (bedrooms && bedrooms !== 'any') {
    const bedroomsNum = parseInt(bedrooms);
    results = results.filter(p => p.bedrooms >= bedroomsNum);
  }

  filteredProperties = results;
  currentPage = 1;
  updateResultsCount();
  renderProperties();
  renderPagination();
}

// Sort properties
function sortProperties() {
  if (!sortSelect) return;

  const sortBy = sortSelect.value;

  switch (sortBy) {
    case 'price-low':
      filteredProperties.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filteredProperties.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      filteredProperties.sort((a, b) => b.id - a.id);
      break;
    case 'bedrooms':
      filteredProperties.sort((a, b) => b.bedrooms - a.bedrooms);
      break;
    default:
      // featured first, then by id
      filteredProperties.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.id - b.id;
      });
  }

  renderProperties();
  renderPagination();
}

// Reset filters
function resetFilters() {
  if (searchInput) searchInput.value = '';
  if (locationFilter) locationFilter.value = 'all';
  if (typeFilter) typeFilter.value = 'all';
  if (categoryFilter) categoryFilter.value = 'all';
  if (minPriceFilter) minPriceFilter.value = '';
  if (maxPriceFilter) maxPriceFilter.value = '';
  if (bedroomsFilter) bedroomsFilter.value = 'any';
  searchMinPrice = null;
  searchMaxPrice = null;
  filterProperties();
}

function applySearchParams() {
  const params = new URLSearchParams(window.location.search);
  searchMinPrice = params.has('minPrice') ? Number(params.get('minPrice')) : null;
  searchMaxPrice = params.has('maxPrice') ? Number(params.get('maxPrice')) : null;
  if (searchInput) searchInput.value = params.get('q') || '';

  const type = params.get('type');
  if (typeFilter && ['sale', 'rent'].includes(type)) typeFilter.value = type;

  const category = params.get('category');
  if (categoryFilter && [...categoryFilter.options].some(option => option.value === category)) {
    categoryFilter.value = category;
  }

  const location = params.get('location');
  if (locationFilter && [...locationFilter.options].some(option => option.value === location)) {
    locationFilter.value = location;
  }

  if (minPriceFilter) minPriceFilter.value = params.get('minPrice') || '';
  if (maxPriceFilter) maxPriceFilter.value = params.get('maxPrice') || '';
}

// View toggle
function initViewToggle() {
  const viewBtns = document.querySelectorAll('.view-toggle-btn');
  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      if (btn.dataset.view === 'list') {
        propertiesGrid?.classList.add('list-view');
      } else {
        propertiesGrid?.classList.remove('list-view');
      }
    });
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  renderPropertyDetail();
  if (!propertiesGrid) return;

  applySearchParams();
  filterProperties();
  
  // Event listeners
  filterBtn?.addEventListener('click', filterProperties);
  resetBtn?.addEventListener('click', resetFilters);
  sortSelect?.addEventListener('change', sortProperties);
  
  // Real-time search
  searchInput?.addEventListener('input', () => {
    clearTimeout(searchInput.timeout);
    searchInput.timeout = setTimeout(filterProperties, 300);
  });

  initViewToggle();
});

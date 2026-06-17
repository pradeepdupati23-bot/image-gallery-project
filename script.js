const heroSlidesData = [
  {
    title: 'Nature',
    description: 'Experience calm panoramas and natural beauty in every collection.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Technology',
    description: 'Explore futuristic scenes and polished tech photography.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Travel',
    description: 'Find adventure through modern travel compositions.',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Food',
    description: 'Discover inviting food visuals with premium styling.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Animals',
    description: 'Engage with vivid portraits of wildlife and pets.',
    image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1400&q=80',
  },
];

const imagesPerCategory = 100;
const galleryItems = generateGalleryItems();

function generateGalleryItems() {
  // Generate 100 images for each of the 5 category titles, for 500 total gallery items.
  const categoryData = [
    {
      category: 'Nature',
      baseTitles: ['Misty Mountain', 'Golden Forest', 'Lagoon Calm', 'Wild Meadow', 'Sunset Pines', 'Coastal Cliffs', 'Bloom Field', 'Emerald Trail', 'Crystal Lake', 'Morning Dew'],
    },
    {
      category: 'Technology',
      baseTitles: ['Circuit Spectrum', 'Smart Workspace', 'Code in Motion', 'Cloud Setup', 'Server Glow', 'Modern Interface', 'Tech Desk', 'Digital Flow', 'AI Labs', 'Design Systems'],
    },
    {
      category: 'Travel',
      baseTitles: ['City Journey', 'Coastal Escape', 'Historic Streets', 'Summit View', 'Travel Journal', 'Island Drive', 'Ocean Breeze', 'Sunrise Tour', 'Skyline Watch', 'Road to Horizon'],
    },
    {
      category: 'Food',
      baseTitles: ['Colorful Feast', 'Sweet Bites', 'Chef Table', 'Fresh Market', 'Dinner Mood', 'Coffee Break', 'Delicious Spread', 'Gourmet Plate', 'Morning Pastry', 'Fresh Dessert'],
    },
    {
      category: 'Animals',
      baseTitles: ['Curious Fox', 'Wild Tiger', 'Blue Bird', 'Gentle Giant', 'Desert Camel', 'Puppy Portrait', 'Lion Gaze', 'Tropical Fish', 'Forest Deer', 'Ocean Turtle'],
    },
  ];

  return categoryData.flatMap(({ category, baseTitles }, categoryIndex) =>
    Array.from({ length: imagesPerCategory }, (_, index) => ({
      id: categoryIndex * imagesPerCategory + index + 1,
      title: `${baseTitles[index % baseTitles.length]} ${index + 1}`,
      category,
      image: `https://picsum.photos/seed/${encodeURIComponent(`${category}-${index + 1}`)}/900/900`,
    }))
  );
}

const categories = ['All', 'Nature', 'Technology', 'Travel', 'Food', 'Animals'];
let currentSlide = 0;
let activeFilter = 'All';
let activeSearch = '';
let lightboxIndex = 0;

const dom = {
  heroSlides: document.getElementById('heroSlides'),
  heroDots: document.getElementById('heroDots'),
  prevSlide: document.getElementById('prevSlide'),
  nextSlide: document.getElementById('nextSlide'),
  searchInput: document.getElementById('searchInput'),
  categoryButtons: document.getElementById('categoryButtons'),
  galleryGrid: document.getElementById('galleryGrid'),
  loader: document.getElementById('loader'),
  scrollTopBtn: document.getElementById('scrollTopBtn'),
  navToggle: document.getElementById('navToggle'),
  navMenu: document.getElementById('navMenu'),
  navLinks: document.querySelectorAll('.nav-link'),
  lightbox: document.getElementById('lightbox'),
  lightboxImage: document.getElementById('lightboxImage'),
  lightboxTitle: document.getElementById('lightboxTitle'),
  lightboxCategory: document.getElementById('lightboxCategory'),
  lightboxCount: document.getElementById('lightboxCount'),
  lightboxClose: document.getElementById('lightboxClose'),
  lightboxNext: document.getElementById('lightboxNext'),
  lightboxPrev: document.getElementById('lightboxPrev'),
  animatedSections: document.querySelectorAll('.animate'),
};

function createHeroSlides() {
  heroSlidesData.forEach((slide, index) => {
    const slideElement = document.createElement('div');
    slideElement.className = `hero-slide ${index === 0 ? 'active' : ''}`;
    slideElement.style.backgroundImage = `url('${slide.image}')`;
    slideElement.innerHTML = `
      <div class="hero-slide-copy">
        <span class="eyebrow">${slide.title}</span>
        <h2>${slide.title} Gallery</h2>
        <p>${slide.description}</p>
      </div>
    `;
    dom.heroSlides.appendChild(slideElement);

    const dot = document.createElement('button');
    dot.className = `hero-dot ${index === 0 ? 'active' : ''}`;
    dot.type = 'button';
    dot.setAttribute('aria-label', `Slide ${index + 1}`);
    dot.addEventListener('click', () => setSlide(index));
    dom.heroDots.appendChild(dot);
  });
}

function setSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = index;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function nextSlide() {
  setSlide((currentSlide + 1) % heroSlidesData.length);
}

function prevSlideFn() {
  setSlide((currentSlide - 1 + heroSlidesData.length) % heroSlidesData.length);
}

function initSlider() {
  createHeroSlides();
  dom.nextSlide.addEventListener('click', nextSlide);
  dom.prevSlide.addEventListener('click', prevSlideFn);
  setInterval(nextSlide, 4000);
}

function createCategoryButtons() {
  categories.forEach(category => {
    const button = document.createElement('button');
    button.className = `filter-button ${category === 'All' ? 'active' : ''}`;
    button.textContent = category;
    button.type = 'button';
    button.addEventListener('click', () => {
      activeFilter = category;
      document.querySelectorAll('.filter-button').forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      updateGallery();
    });
    dom.categoryButtons.appendChild(button);
  });
}

function createGalleryCard(item, index) {
  const card = document.createElement('article');
  card.className = 'gallery-card';
  card.innerHTML = `
    <img src="${item.image}" alt="${item.title}" loading="lazy" />
    <div class="gallery-meta">
      <span class="badge">${item.category}</span>
      <h3 class="gallery-title">${item.title}</h3>
    </div>
  `;
  card.addEventListener('click', () => openLightbox(index));
  return card;
}

function updateGallery() {
  const query = activeSearch.trim().toLowerCase();
  const filteredItems = galleryItems.filter(item => {
    const matchesCategory = activeFilter === 'All' || item.category === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(query) || item.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
  dom.galleryGrid.innerHTML = '';
  filteredItems.forEach((item, index) => dom.galleryGrid.appendChild(createGalleryCard(item, index)));
}

function initSearch() {
  dom.searchInput.addEventListener('input', event => {
    activeSearch = event.target.value;
    updateGallery();
  });
}

function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = +counter.dataset.target;
    const duration = 1800;
    const start = 0;
    const stepTime = Math.abs(Math.floor(duration / target));
    let value = start;
    const increment = target > start ? 1 : -1;
    const timer = setInterval(() => {
      value += increment;
      counter.textContent = value;
      if (value === target) clearInterval(timer);
    }, stepTime);
  });
}

function onScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.classList.contains('stat-card')) {
          animateCounters();
        }
      }
    });
  }, { threshold: 0.15 });
  dom.animatedSections.forEach(section => observer.observe(section));
}

function initScrollTop() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 450) dom.scrollTopBtn.classList.add('visible');
    else dom.scrollTopBtn.classList.remove('visible');
  });
  dom.scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initNavToggle() {
  dom.navToggle.addEventListener('click', () => {
    dom.navMenu.classList.toggle('open');
  });
  dom.navLinks.forEach(link => {
    link.addEventListener('click', () => dom.navMenu.classList.remove('open'));
  });
}

function openLightbox(index) {
  const filteredItems = galleryItems.filter(item => activeFilter === 'All' || item.category === activeFilter)
    .filter(item => item.title.toLowerCase().includes(activeSearch.trim().toLowerCase()) || item.category.toLowerCase().includes(activeSearch.trim().toLowerCase()));
  lightboxIndex = index;
  const item = filteredItems[lightboxIndex];
  if (!item) return;
  dom.lightboxImage.src = item.image;
  dom.lightboxImage.alt = item.title;
  dom.lightboxTitle.textContent = item.title;
  dom.lightboxCategory.textContent = item.category;
  dom.lightboxCount.textContent = `${lightboxIndex + 1} of ${filteredItems.length}`;
  dom.lightbox.classList.add('visible');
  dom.lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  dom.lightbox.classList.remove('visible');
  dom.lightbox.setAttribute('aria-hidden', 'true');
}

function changeLightbox(direction) {
  const filteredItems = galleryItems.filter(item => activeFilter === 'All' || item.category === activeFilter)
    .filter(item => item.title.toLowerCase().includes(activeSearch.trim().toLowerCase()) || item.category.toLowerCase().includes(activeSearch.trim().toLowerCase()));
  lightboxIndex = (lightboxIndex + direction + filteredItems.length) % filteredItems.length;
  openLightbox(lightboxIndex);
}

function initLightbox() {
  dom.lightboxClose.addEventListener('click', closeLightbox);
  dom.lightboxNext.addEventListener('click', () => changeLightbox(1));
  dom.lightboxPrev.addEventListener('click', () => changeLightbox(-1));
  dom.lightbox.addEventListener('click', event => {
    if (event.target === dom.lightbox) closeLightbox();
  });
  window.addEventListener('keydown', event => {
    if (!dom.lightbox.classList.contains('visible')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowRight') changeLightbox(1);
    if (event.key === 'ArrowLeft') changeLightbox(-1);
  });
}

function highlightActiveLink() {
  const sections = document.querySelectorAll('main section[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      dom.navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { threshold: 0.4 });
  sections.forEach(section => observer.observe(section));
}

function hideLoader() {
  dom.loader.style.opacity = '0';
  setTimeout(() => dom.loader.remove(), 600);
}

function init() {
  initSlider();
  createCategoryButtons();
  initSearch();
  updateGallery();
  onScrollAnimations();
  initScrollTop();
  initNavToggle();
  initLightbox();
  highlightActiveLink();
  window.addEventListener('load', hideLoader);
}

document.addEventListener('DOMContentLoaded', init);

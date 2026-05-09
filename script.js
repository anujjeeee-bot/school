const btn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

// Sidebar toggle (guarded so pages never crash)
if (btn && sidebar) {
  const sidebarLinks = sidebar.querySelectorAll("a");
  const submenuParents = sidebar.querySelectorAll(".has-submenu");
  const isMobileMenu = () => window.matchMedia("(max-width: 768px)").matches;

  const toggleSidebar = () => {
    btn.classList.toggle("active");
    sidebar.classList.toggle("active");
  };

  btn.addEventListener("click", toggleSidebar);

  sidebarLinks.forEach(link => {
    link.addEventListener("click", (event) => {
      const parentItem = link.parentElement;
      const opensSubmenu = parentItem && parentItem.classList.contains("has-submenu");

      if (opensSubmenu && isMobileMenu()) {
        event.preventDefault();
        parentItem.classList.toggle("submenu-open");
        return;
      }

      btn.classList.remove("active");
      sidebar.classList.remove("active");
      submenuParents.forEach(item => item.classList.remove("submenu-open"));
    });
  });

  document.addEventListener("click", (event) => {
    const clickedOutsideSidebar = !sidebar.contains(event.target) && !btn.contains(event.target);
    if (sidebar.classList.contains("active") && clickedOutsideSidebar) {
      btn.classList.remove("active");
      sidebar.classList.remove("active");
      submenuParents.forEach(item => item.classList.remove("submenu-open"));
    }
  });
}


/* Scroll Animation with Intersection Observer */
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with scroll animation classes
document.querySelectorAll(".scroll-animate, .scroll-zoom").forEach(el => {
  observer.observe(el);
});

/* Testimonials Carousel */
const testimonialCarousel = document.querySelector('.testimonial-carousel');
const testimonialDots = document.getElementById('testimonialDots');
const testimonialSlides = document.querySelectorAll('.testimonial-slide');

if (testimonialCarousel && testimonialSlides.length > 0) {
  // Create dots
  testimonialSlides.forEach((slide, index) => {
    const dot = document.createElement('div');
    dot.className = 'carousel-dot';
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      testimonialCarousel.scrollLeft = slide.offsetLeft - testimonialCarousel.offsetLeft;
      updateActiveDot();
    });
    testimonialDots.appendChild(dot);
  });

  // Update active dot on scroll (use positions relative to scroll container)
  const updateActiveDot = () => {
    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach(dot => dot.classList.remove('active'));

    if (!testimonialSlides.length) return;

    const firstSlideOffset = testimonialSlides[0].offsetLeft;

    let closestIndex = 0;
    let closestDistance = Infinity;

    testimonialSlides.forEach((slide, index) => {
      const slideLeft = slide.offsetLeft - firstSlideOffset;
      const viewportLeft = testimonialCarousel.scrollLeft;
      const distance = Math.abs(slideLeft - viewportLeft);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    if (dots[closestIndex]) dots[closestIndex].classList.add('active');
  };


  testimonialCarousel.addEventListener('scroll', () => {
    updateActiveDot();
  });
}

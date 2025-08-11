/**
* Template Name: Dewi
* Template URL: https://bootstrapmade.com/dewi-free-multi-purpose-html-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll(".navmenu a");
  
    navLinks.forEach(link => {
      link.addEventListener("click", function () {
        // Remove .active from all links
        navLinks.forEach(nav => nav.classList.remove("active"));
  
        // Add .active to the clicked link
        this.classList.add("active");
      });
    });
  });

   document.addEventListener('DOMContentLoaded', function() {
  const sdgCards = document.querySelectorAll('.sdg-card');
  
  sdgCards.forEach(card => {
    card.addEventListener('click', function() {
      // Remove active class from all cards
      sdgCards.forEach(c => c.classList.remove('active'));
      
      // Add active class to clicked card
      this.classList.add('active');
      
      const sdgNumber = this.getAttribute('data-sdg');
      loadSDGContent(sdgNumber);
    });
  });
  
  function loadSDGContent(sdgNumber) {
    const sdgContent = document.getElementById('sdgContent');
    const modalTitle = document.getElementById('sdgModalLabel');
    
    // Set modal title based on SDG
    const sdgTitles = {
      1: "No Poverty",
      2: "Zero Hunger",
      3: "Good Health and Well-being",
      4: "Quality Education",
      5: "Gender Equality",
      6: "Clean Water and Sanitation",
      7: "Affordable and Clean Energy",
      8: "Decent Work and Economic Growth",
      9: "Industry, Innovation and Infrastructure",
      10: "Reduced Inequalities",
      11: "Sustainable Cities and Communities",
      12: "Responsible Consumption and Production",
      13: "Climate Action",
      14: "Life Below Water",
      15: "Life on Land",
      16: "Peace, Justice and Strong Institutions",
      17: "Partnerships for the Goals"
    };
    
    // Set modal header color based on SDG
    const sdgColors = {
      1: '#e5243b', 2: '#DDA63A', 3: '#4C9F38', 4: '#C5192D',
      5: '#FF3A21', 6: '#26BDE2', 7: '#FCC30B', 8: '#A21942',
      9: '#FD6925', 10: '#DD1367', 11: '#FD9D24', 12: '#BF8B2E',
      13: '#3F7E44', 14: '#0A97D9', 15: '#56C02B', 16: '#00689D',
      17: '#19486A'
    };
    
    modalTitle.textContent = `SDG ${sdgNumber}: ${sdgTitles[sdgNumber]}`;
    document.querySelector('#sdgModal .modal-header').style.background = 
      `linear-gradient(135deg, ${sdgColors[sdgNumber]}, ${lightenColor(sdgColors[sdgNumber], 20)})`;
    
    // Sample projects data - replace with your actual data
    const projects = {
      1: [
        { 
          name: "Poverty Alleviation Program", 
          description: "Community-based initiatives to reduce poverty through skills training and microfinancing.",
          impact: "Helped 500 families increase their income by 30%"
        },
        { 
          name: "Food Bank Network", 
          description: "Establishing local food banks to support vulnerable populations.",
          impact: "Distributed 10,000 meals monthly"
        }
      ],
      2: [
        { 
          name: "Urban Farming Initiative", 
          description: "Teaching sustainable agriculture techniques in urban areas.",
          impact: "Trained 200 urban farmers"
        },
        { 
          name: "School Feeding Program", 
          description: "Providing nutritious meals to school children in underserved communities.",
          impact: "Served 1,000 children daily"
        }
      ],
      // Add projects for all SDGs...
      13: [
        { 
          name: "Climate Education Program", 
          description: "Raising awareness about climate change in local communities.",
          impact: "Educated 5,000 students"
        },
        { 
          name: "Tree Planting Initiative", 
          description: "Community-led reforestation projects.",
          impact: "Planted 10,000 trees"
        }
      ]
    };
    
    let html = `
      <div class="sdg-header mb-4" style="border-left: 5px solid ${sdgColors[sdgNumber]}; padding-left: 15px;">
        <h4 style="color: ${sdgColors[sdgNumber]}">${sdgTitles[sdgNumber]}</h4>
        <p class="text-muted">Explore our projects contributing to this Sustainable Development Goal</p>
      </div>
    `;
    
    if (projects[sdgNumber] && projects[sdgNumber].length > 0) {
      html += '<div class="row g-4">';
      projects[sdgNumber].forEach(project => {
        html += `
          <div class="col-lg-6">
            <div class="project-card" style="border-left-color: ${sdgColors[sdgNumber]}">
              <div class="card-body">
                <h5 class="card-title">${project.name}</h5>
                <p class="card-text">${project.description}</p>
                <div class="project-impact mt-3 p-3" style="background-color: ${lightenColor(sdgColors[sdgNumber], 90)}; border-left: 3px solid ${sdgColors[sdgNumber]}">
                  <strong>Impact:</strong> ${project.impact}
                </div>
              </div>
            </div>
          </div>
        `;
      });
      html += '</div>';
    } else {
      html += `
        <div class="alert alert-info">
          <i class="bi bi-info-circle"></i> No projects found for this SDG. Check back later for updates.
        </div>
      `;
    }
    
    sdgContent.innerHTML = html;
  }
  
  // Helper function to lighten colors
  function lightenColor(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return `#${(
      0x1000000 +
      (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 1 ? 0 : B) : 255)
    ).toString(16).slice(1)}`;
  }
});
})();


/**
 * Toolbox Application
 * Main entry point and router
 */

(function() {
  'use strict';

  // DOM Elements
  const sidebar = document.getElementById('sidebar');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const navLinks = document.querySelectorAll('.nav-link, [data-tool]');
  const toolViews = document.querySelectorAll('.tool-view');

  // Current tool state
  let currentTool = 'home';

  /**
   * Initialize the application
   */
  function init() {
    bindEvents();
    handleRoute();

    // Initialize URL decoder if we're on that page
    if (typeof UrlDecoder !== 'undefined') {
      UrlDecoder.init();
    }
  }

  /**
   * Bind all event listeners
   */
  function bindEvents() {
    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    sidebarOverlay.addEventListener('click', closeMobileMenu);

    // Navigation links
    navLinks.forEach(link => {
      link.addEventListener('click', handleNavClick);
    });

    // Handle browser back/forward
    window.addEventListener('popstate', handleRoute);

    // Close mobile menu on window resize if open
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        closeMobileMenu();
      }
    });
  }

  /**
   * Handle navigation link clicks
   * @param {Event} e
   */
  function handleNavClick(e) {
    const tool = e.currentTarget.dataset.tool;
    if (!tool) return;

    e.preventDefault();
    navigateToTool(tool);

    // Close mobile menu after navigation
    closeMobileMenu();
  }

  /**
   * Navigate to a specific tool
   * @param {string} tool
   */
  function navigateToTool(tool) {
    if (tool === currentTool) return;

    // Update URL hash
    window.history.pushState({ tool }, '', `#${tool}`);

    // Update view
    showTool(tool);

    // Update active nav state
    updateActiveNav(tool);

    currentTool = tool;
  }

  /**
   * Handle route changes (from URL hash or browser navigation)
   */
  function handleRoute() {
    const hash = window.location.hash.slice(1) || 'home';
    const tool = hash.split('?')[0]; // Remove query params if any

    if (tool !== currentTool) {
      showTool(tool);
      updateActiveNav(tool);
      currentTool = tool;
    }
  }

  /**
   * Show the specified tool view
   * @param {string} tool
   */
  function showTool(tool) {
    // Hide all views
    toolViews.forEach(view => {
      view.classList.add('hidden');
    });

    // Show the requested view
    const targetView = document.getElementById(`view-${tool}`);
    if (targetView) {
      targetView.classList.remove('hidden');

      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Update page title
      updatePageTitle(tool);
    } else {
      // Fallback to home if tool not found
      document.getElementById('view-home').classList.remove('hidden');
      updatePageTitle('home');
    }
  }

  /**
   * Update the active navigation state
   * @param {string} tool
   */
  function updateActiveNav(tool) {
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.dataset.tool === tool) {
        link.classList.add('active');
      }
    });
  }

  /**
   * Update the page title
   * @param {string} tool
   */
  function updatePageTitle(tool) {
    const toolNames = {
      'home': 'Home',
      'url-decoder': 'URL Decoder'
    };

    const toolName = toolNames[tool] || tool;
    document.title = tool === 'home'
      ? 'Toolbox - Handy Daily Tools'
      : `${toolName} - Toolbox`;
  }

  /**
   * Toggle mobile menu
   */
  function toggleMobileMenu() {
    const isOpen = sidebar.classList.toggle('open');
    mobileMenuToggle.setAttribute('aria-expanded', isOpen);
    sidebarOverlay.classList.toggle('active', isOpen);

    // Update toggle icon
    updateMenuIcon(isOpen);
  }

  /**
   * Close mobile menu
   */
  function closeMobileMenu() {
    sidebar.classList.remove('open');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    sidebarOverlay.classList.remove('active');
    updateMenuIcon(false);
  }

  /**
   * Update menu toggle icon
   * @param {boolean} isOpen
   */
  function updateMenuIcon(isOpen) {
    const svg = mobileMenuToggle.querySelector('svg');
    if (isOpen) {
      // X icon
      svg.innerHTML = `
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      `;
    } else {
      // Menu icon
      svg.innerHTML = `
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      `;
    }
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

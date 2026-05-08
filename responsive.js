/**
 * RESPONSIVE FUNCTIONALITY FOR GSA MASTER
 * Handles mobile menu, touch interactions, and responsive behaviors
 */

(function() {
    'use strict';

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initResponsive);
    } else {
        initResponsive();
    }

    function initResponsive() {
        console.log('🚀 Initializing responsive functionality...');
        console.log('📱 Screen width:', window.innerWidth);
        console.log('📱 Is mobile:', window.innerWidth <= 768);
        
        createMobileMenuToggle();
        createMobileOverlay();
        ensureSidebarClosed(); // Ensure sidebar starts closed on mobile
        handleMobileMenu();
        handleTableResponsiveness();
        handleTouchInteractions();
        handleOrientationChange();
        handleViewportResize();
        moveLangSwitcherToSidebar();
        updatePageTitle();
    }

    /**
     * Ensure sidebar is closed on mobile by default
     */
    function ensureSidebarClosed() {
        if (window.innerWidth <= 768) {
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                sidebar.classList.remove('mobile-open');
                console.log('✅ Sidebar closed on mobile');
            }
        }
    }

    /**
     * Create mobile menu toggle button
     */
    function createMobileMenuToggle() {
        // Check if already exists
        if (document.querySelector('.mobile-menu-toggle')) {
            console.log('✅ Mobile menu toggle already exists in HTML');
            return;
        }

        const toggle = document.createElement('button');
        toggle.className = 'mobile-menu-toggle';
        toggle.setAttribute('aria-label', 'Toggle Menu');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;
        
        // Insert at the beginning of body
        document.body.insertBefore(toggle, document.body.firstChild);
        
        console.log('✅ Mobile menu toggle created by JavaScript');
    }

    /**
     * Create mobile overlay
     */
    function createMobileOverlay() {
        // Check if already exists
        if (document.querySelector('.mobile-overlay')) {
            console.log('✅ Mobile overlay already exists in HTML');
            return;
        }

        const overlay = document.createElement('div');
        overlay.className = 'mobile-overlay';
        document.body.appendChild(overlay);
        
        console.log('✅ Mobile overlay created by JavaScript');
    }

    /**
     * Handle mobile menu interactions
     */
    function handleMobileMenu() {
        const toggle = document.querySelector('.mobile-menu-toggle');
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.querySelector('.mobile-overlay');

        if (!toggle || !sidebar || !overlay) return;

        // Toggle menu
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const isOpen = sidebar.classList.contains('mobile-open');
            
            console.log('🔘 Hamburger clicked! Current state:', isOpen ? 'OPEN' : 'CLOSED');
            
            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Close menu when clicking overlay
        overlay.addEventListener('click', closeMenu);

        // Close menu when clicking nav items
        const navItems = sidebar.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    closeMenu();
                }
            });
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && sidebar.classList.contains('mobile-open')) {
                closeMenu();
            }
        });

        function openMenu() {
            sidebar.classList.add('mobile-open');
            overlay.classList.add('active');
            toggle.classList.add('active');
            toggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
            console.log('📱 Mobile menu opened');
        }

        function closeMenu() {
            sidebar.classList.remove('mobile-open');
            overlay.classList.remove('active');
            toggle.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            console.log('📱 Mobile menu closed');
        }

        // Close menu when resizing to desktop
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }

    /**
     * Make tables responsive by adding data labels
     */
    function handleTableResponsiveness() {
        const tables = document.querySelectorAll('.modern-table');
        
        tables.forEach(table => {
            const headers = Array.from(table.querySelectorAll('th')).map(th => th.textContent.trim());
            const rows = table.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const cells = row.querySelectorAll('td');
                cells.forEach((cell, index) => {
                    if (headers[index]) {
                        cell.setAttribute('data-label', headers[index]);
                    }
                });
            });
        });

        // Re-run when new tables are added
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.addedNodes.length) {
                    mutation.addedNodes.forEach(function(node) {
                        if (node.nodeType === 1 && node.classList && node.classList.contains('modern-table')) {
                            handleTableResponsiveness();
                        }
                    });
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    /**
     * Handle touch interactions
     */
    function handleTouchInteractions() {
        // Prevent double-tap zoom on buttons
        const buttons = document.querySelectorAll('button, .btn, .nav-item');
        buttons.forEach(button => {
            button.addEventListener('touchend', function(e) {
                e.preventDefault();
                this.click();
            }, { passive: false });
        });

        // Add touch feedback
        document.addEventListener('touchstart', function(e) {
            if (e.target.matches('button, .btn, .nav-item, .level-folder-item')) {
                e.target.style.opacity = '0.7';
            }
        }, { passive: true });

        document.addEventListener('touchend', function(e) {
            if (e.target.matches('button, .btn, .nav-item, .level-folder-item')) {
                setTimeout(() => {
                    e.target.style.opacity = '';
                }, 100);
            }
        }, { passive: true });
    }

    /**
     * Handle orientation changes
     */
    function handleOrientationChange() {
        window.addEventListener('orientationchange', function() {
            // Close mobile menu on orientation change
            const sidebar = document.querySelector('.sidebar');
            const overlay = document.querySelector('.mobile-overlay');
            const toggle = document.querySelector('.mobile-menu-toggle');

            if (sidebar && overlay && toggle) {
                sidebar.classList.remove('mobile-open');
                overlay.classList.remove('active');
                toggle.classList.remove('active');
                document.body.style.overflow = '';
            }

            // Recalculate viewport height
            setTimeout(function() {
                const vh = window.innerHeight * 0.01;
                document.documentElement.style.setProperty('--vh', `${vh}px`);
            }, 100);
        });
    }

    /**
     * Handle viewport resize
     */
    function handleViewportResize() {
        // Set CSS custom property for viewport height (fixes mobile browser address bar issue)
        function setVH() {
            const vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }

        setVH();
        window.addEventListener('resize', setVH);

        // Debounce resize events
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                // Trigger custom resize event
                window.dispatchEvent(new Event('responsiveResize'));
            }, 250);
        });
    }

    /**
     * Utility: Check if device is mobile
     */
    window.isMobile = function() {
        return window.innerWidth <= 768;
    };

    /**
     * Utility: Check if device is tablet
     */
    window.isTablet = function() {
        return window.innerWidth > 768 && window.innerWidth <= 1024;
    };

    /**
     * Utility: Check if device is touch-enabled
     */
    window.isTouchDevice = function() {
        return ('ontouchstart' in window) || 
               (navigator.maxTouchPoints > 0) || 
               (navigator.msMaxTouchPoints > 0);
    };

    /**
     * Utility: Get viewport size
     */
    window.getViewportSize = function() {
        return {
            width: window.innerWidth,
            height: window.innerHeight
        };
    };

    /**
     * Move language switcher to sidebar on mobile
     */
    function moveLangSwitcherToSidebar() {
        if (window.innerWidth > 768) return;
        
        const langSwitcher = document.querySelector('.lang-switcher');
        const sidebar = document.querySelector('.sidebar');
        
        if (langSwitcher && sidebar && !sidebar.contains(langSwitcher)) {
            sidebar.appendChild(langSwitcher);
            console.log('✅ Language switcher moved to sidebar');
        }
    }

    /**
     * Update page title for mobile
     */
    function updatePageTitle() {
        const titleElement = document.querySelector('#current-view-title');
        if (titleElement) {
            const title = titleElement.textContent.trim();
            document.body.setAttribute('data-page-title', title);
            
            // Update when title changes
            const observer = new MutationObserver(function() {
                const newTitle = titleElement.textContent.trim();
                document.body.setAttribute('data-page-title', newTitle);
            });
            
            observer.observe(titleElement, {
                childList: true,
                characterData: true,
                subtree: true
            });
        }
    }

    // Log initialization
    console.log('✅ Responsive functionality initialized');
    console.log('📱 Device type:', window.isMobile() ? 'Mobile' : window.isTablet() ? 'Tablet' : 'Desktop');
    console.log('👆 Touch device:', window.isTouchDevice());

})();

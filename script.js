/* ═══════════════════════════════════════════════════════════════════ */
/*  GROUNDREALITY — Spatial Physics & Urban Microclimate Platform      */
/*  Interactive JavaScript Functionality                               */
/* ═══════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (window.lucide) {
        lucide.createIcons();
    }

    // 2. Navigation
    initNavigation();

    // 3. Scroll Reveal Animations
    initScrollAnimations();

    // 4. Counter Number Animations
    initCounters();

    // 5. Hero 3D Tilt Parallax on Scroll
    initHeroScrollAnimation();

    // 6. Apple-Style Sticky Scroll Showcase
    initScrollShowcase();

    // 7. Interactive Workbench Playground
    initWorkbench();

    // 8. Modular Suite Quote & License Builder
    initQuoteBuilder();

    // 9. Contact Form & Pilot Modal Handling
    initContactForm();
});

/* ═══════════════════════════════════════════ */
/*  1. NAVIGATION                              */
/* ═══════════════════════════════════════════ */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (!navbar) return;

    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navLinks.classList.toggle('active');
            navToggle.classList.toggle('active', isOpen);
            navToggle.classList.toggle('open', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        navLinks.querySelectorAll('.nav-link, a').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navToggle.classList.remove('open');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close mobile drawer when clicking outside
        document.addEventListener('click', (e) => {
            if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
                navToggle.classList.remove('active');
                navToggle.classList.remove('open');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Active Section Link Tracker
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 160;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                if (navLinks) {
                    navLinks.querySelectorAll('.nav-link').forEach(link => {
                        link.classList.remove('active-link');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active-link');
                        }
                    });
                }
            }
        });
    });
}

/* ═══════════════════════════════════════════ */
/*  2. SCROLL REVEAL ANIMATIONS                */
/* ═══════════════════════════════════════════ */
function initScrollAnimations() {
    const elements = document.querySelectorAll('[data-animate]');
    if (elements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════════════ */
/*  3. COUNTERS                                */
/* ═══════════════════════════════════════════ */
function initCounters() {
    const counterElements = document.querySelectorAll('.stat-number[data-count]');
    if (counterElements.length === 0) return;

    let hasStarted = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasStarted) {
                hasStarted = true;
                counterElements.forEach(el => {
                    const target = parseInt(el.getAttribute('data-count'), 10);
                    const duration = 1600;
                    const frameDuration = 1000 / 60;
                    const totalFrames = Math.round(duration / frameDuration);
                    let frame = 0;

                    const counter = setInterval(() => {
                        frame++;
                        const progress = frame / totalFrames;
                        const currentVal = Math.round(target * (progress * (2 - progress)));

                        el.textContent = currentVal;

                        if (frame === totalFrames) {
                            el.textContent = target;
                            clearInterval(counter);
                        }
                    }, frameDuration);
                });
            }
        });
    }, { threshold: 0.2 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

/* ═══════════════════════════════════════════ */
/*  4. HERO 3D TILT SCROLL ANIMATION           */
/* ═══════════════════════════════════════════ */
function initHeroScrollAnimation() {
    const dashboard = document.getElementById('heroDashboard');
    const heroSection = document.getElementById('hero');

    if (!dashboard || !heroSection) return;

    window.addEventListener('scroll', () => {
        if (window.innerWidth <= 1024) {
            dashboard.style.transform = '';
            return;
        }

        const scrollY = window.scrollY;
        const heroHeight = heroSection.offsetHeight || 750;
        const progress = Math.min(Math.max(scrollY / heroHeight, 0), 1);

        const rotX = 10 - (progress * 10);
        const rotY = -12 + (progress * 12);
        const rotZ = 3 - (progress * 3);
        const scale = 0.96 + (progress * 0.08);

        dashboard.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`;
    });
}

/* ═══════════════════════════════════════════ */
/*  5. APPLE-STYLE STICKY SCROLL SHOWCASE      */
/* ═══════════════════════════════════════════ */
function initScrollShowcase() {
    const containers = document.querySelectorAll('.scroll-showcase-container');
    if (containers.length === 0) return;

    containers.forEach(container => {
        const textBlocks = container.querySelectorAll('.feature-text-block');
        const menuItems = container.querySelectorAll('.menu-item');
        const mockScreens = container.querySelectorAll('.mock-screen');
        const urlBar = container.querySelector('#browser-url') || container.querySelector('.browser-url');
        const progressBar = container.querySelector('#scroll-progress-bar') || container.querySelector('.scroll-progress-bar');
        const defaultDomain = container.dataset.domain || 'groundreality.world';

        if (textBlocks.length === 0) return;

        // Click on sidebar menu item to scroll to that feature
        menuItems.forEach(item => {
            item.addEventListener('click', () => {
                const feature = item.dataset.menu;
                const targetBlock = container.querySelector(`.feature-text-block[data-feature="${feature}"]`);
                if (targetBlock) {
                    targetBlock.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });
        });

        let observer = null;

        function setupObserver() {
            if (observer) observer.disconnect();

            const isMobile = window.innerWidth <= 1024;
            const marginString = isMobile ? '-40% 0px -20% 0px' : '-25% 0px -25% 0px';

            const observerOptions = {
                root: null,
                rootMargin: marginString,
                threshold: 0.15
            };

            observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const feature = entry.target.dataset.feature;
                        if (!feature) return;

                        // 1. Highlight active text block inside this container
                        textBlocks.forEach(block => block.classList.remove('active'));
                        entry.target.classList.add('active');

                        // 2. Update address bar URL text for this container
                        if (urlBar) {
                            urlBar.textContent = `${defaultDomain}/${feature}`;
                        }

                        // 3. Highlight active menu item in this container's sidebar
                        menuItems.forEach(item => {
                            if (item.dataset.menu === feature) {
                                item.classList.add('active');
                            } else {
                                item.classList.remove('active');
                            }
                        });

                        // 4. Switch mock viewport screen inside this container
                        mockScreens.forEach(screen => {
                            if (screen.id === `screen-${feature}`) {
                                screen.classList.add('active');
                            } else {
                                screen.classList.remove('active');
                            }
                        });
                    }
                });
            }, observerOptions);

            textBlocks.forEach(block => observer.observe(block));
        }

        setupObserver();

        function updateScrollProgress() {
            if (window.innerWidth <= 1024 || !container || !progressBar) {
                if (progressBar) progressBar.style.height = '0%';
                return;
            }

            const rect = container.getBoundingClientRect();
            const containerHeight = container.offsetHeight;
            const viewportHeight = window.innerHeight;

            const scrolled = -rect.top;
            const totalHeight = containerHeight - viewportHeight;

            let percentage = 0;
            if (scrolled > 0 && totalHeight > 0) {
                percentage = Math.min((scrolled / totalHeight) * 100, 100);
            } else if (scrolled >= totalHeight) {
                percentage = 100;
            }

            progressBar.style.height = `${percentage}%`;
        }

        window.addEventListener('scroll', updateScrollProgress);
        
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                setupObserver();
                updateScrollProgress();
            }, 150);
        });
    });
}

/* ═══════════════════════════════════════════ */
/*  6. INTERACTIVE WORKBENCH PLAYGROUND        */
/* ═══════════════════════════════════════════ */
function initWorkbench() {
    const tabs = document.querySelectorAll('.workbench-tab');
    const label = document.getElementById('stage-active-label');
    const slider = document.getElementById('hourSlider');
    const hourVal = document.getElementById('hourValue');

    const tabLabels = {
        'tab-utci': 'Layer: Outdoor Thermal Comfort (UTCI Heatmap & MRT)',
        'tab-wind': 'Layer: Aerodynamic Wind CFD & Lawson Comfort Streamlines',
        'tab-solar': 'Layer: 3D Incident Solar Radiation & Perez Sky Shadows',
        'tab-h3': 'Layer: Uber H3 Hexagonal Urban Density & 15-Min Isochrones'
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;

            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            if (label && tabLabels[target]) {
                label.textContent = tabLabels[target];
            }

            document.querySelectorAll('.stage-view-item').forEach(item => {
                if (item.id === `view-${target}`) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
        });
    });

    if (slider && hourVal) {
        slider.addEventListener('input', (e) => {
            const val = e.target.value;
            hourVal.textContent = `${val.padStart(2, '0')}:00`;
        });
    }
}

/* ═══════════════════════════════════════════ */
/*  7. MODULAR SUITE QUOTE BUILDER             */
/* ═══════════════════════════════════════════ */
function initQuoteBuilder() {
    const cards = document.querySelectorAll('.module-card');
    const itemsList = document.getElementById('quoteItemsList');
    const totalAmount = document.getElementById('quoteTotalAmount');

    if (!itemsList || !totalAmount) return;

    function recalculate() {
        let total = 0;
        itemsList.innerHTML = '';

        cards.forEach(card => {
            if (card.classList.contains('selected')) {
                const name = card.querySelector('.module-name').textContent;
                const price = parseInt(card.dataset.price, 10) || 0;
                total += price;

                const li = document.createElement('li');
                li.className = 'quote-item-row';
                li.innerHTML = `
                    <span>${name}</span>
                    <span class="item-price">$${price}/mo</span>
                `;
                itemsList.appendChild(li);
            }
        });

        if (total === 0) {
            itemsList.innerHTML = '<li style="font-size: 13px; color: #94a3b8; text-align: center; padding: 20px 0;">Please select at least one engine module.</li>';
        }

        totalAmount.textContent = `$${total}`;
    }

    cards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('selected');
            recalculate();
        });
    });

    // Run initial calculation
    recalculate();
}

/* ═══════════════════════════════════════════ */
/*  8. CONTACT FORM & MODAL                    */
/* ═══════════════════════════════════════════ */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const modal = document.getElementById('confirmModal');
    const closeBtn = document.getElementById('closeModalBtn');

    if (!form || !modal) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        modal.classList.add('active');
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            form.reset();
        });
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            form.reset();
        }
    });
}

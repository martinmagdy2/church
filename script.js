// Global state
let activeSection = 'home';
let isLiveStreamActive = true;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
    initializeNavigation();
    initializeHero();
    initializeDailyVerse();
    initializeMassTimes();
    initializeServices();
    initializeIntersectionObserver();
    initializeHeaderScroll();
    initializeMobileMenu();
    initializeScrollButtons();
    updateCopyright();
    showLiveIndicator();
});

// Navigation
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link, .footer-link, [data-section]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const section = this.getAttribute('data-section') || 'home';
            switchSection(section);
        });
    });
}

function switchSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
        section.classList.add('hidden');
    });

    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.classList.remove('hidden');
    }

    // Update active section
    activeSection = sectionId;

    // Update navigation links
    updateActiveNavLinks(sectionId);

    // Close mobile menu
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.add('hidden');
    }
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    if (menuIcon) menuIcon.classList.remove('hidden');
    if (closeIcon) closeIcon.classList.add('hidden');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateActiveNavLinks(activeId) {
    // Update desktop nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === activeId) {
            link.classList.add('active');
        }
    });

    // Update mobile nav links
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === activeId) {
            link.classList.add('active');
        }
    });

    // Handle library dropdown active state
    const libraryDropdown = document.querySelector('[data-section="libraries"]');
    const libraryPages = [
        'libraries', 'library-demetrius', 'library-bimen',
        'coptic-language-demetrius', 'mass-demetrius', 'hymns-demetrius', 'sermons-demetrius',
        'sunday-gospels-demetrius', 'coptic-meditations-demetrius',
        'mass-bimen', 'hymns-bimen', 'sermons-bimen', 'shrine-bimen'
    ];
    if (libraryPages.includes(activeId)) {
        if (libraryDropdown && !libraryDropdown.classList.contains('active')) {
            libraryDropdown.classList.add('active');
        }
    }
}

// Hero animations
function initializeHero() {
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroButtons = document.querySelector('.hero-buttons');
        const heroScroll = document.querySelector('.hero-scroll');

        if (heroTitle) heroTitle.classList.add('visible');
        if (heroSubtitle) heroSubtitle.classList.add('visible');
        if (heroButtons) heroButtons.classList.add('visible');
        if (heroScroll) heroScroll.classList.add('visible');
    }, 100);
}

// Daily Verse
function initializeDailyVerse() {
    // Verse image is now displayed directly in HTML
    // No JavaScript needed for verse display
}

// Mass Times
function initializeMassTimes() {
    const massTimes = [
        { day: 'السبت', time: '٨:٠٠ صباحاً', location: 'الكنيسة المرقسية', hasMass: true },
        { day: 'الأحد', time: '٨:٠٠ صباحاً', location: 'الكنيسة المرقسية', hasMass: true },
        { day: 'الاثنين', time: '٨:٠٠ صباحاً', location: 'كنيسة مار جرجس', hasMass: true },
        { day: 'الثلاثاء', time: '٨:٠٠ صباحاً', location: 'الكنيسة المرقسية', hasMass: true },
        { day: 'الأربعاء', time: '٨:٠٠ صباحاً', location: 'كنيسة مار جرجس', hasMass: true },
        { day: 'الخميس', time: '٨:٠٠ صباحاً', location: 'الكنيسة المرقسية', hasMass: true },
        { day: 'الجمعة', time: '٨:٠٠ صباحاً', location: 'الكنيسة المرقسية', hasMass: true },
    ];

    const grid = document.getElementById('mass-times-grid');
    if (!grid) return;

    grid.innerHTML = massTimes.map((mass, index) => `
        <div class="transform transition-all duration-1000 mass-card" style="transition-delay: ${index * 100}ms;">
            <div class="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-amber-600">
                <div class="text-center">
                    <h3 class="text-2xl font-bold text-amber-900 mb-3">${mass.day}</h3>
                    <div class="w-16 h-1 bg-amber-600 mx-auto mb-6"></div>
                    <div class="space-y-4">
                        <div class="flex items-center justify-center text-gray-700">
                            <svg class="ml-2 text-amber-700 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            <span class="text-lg font-semibold">${mass.time}</span>
                        </div>
                        <div class="flex items-center justify-center text-gray-700">
                            <svg class="ml-2 text-amber-700 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            </svg>
                            <span class="text-base">${mass.location}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Services
function initializeServices() {
    const services = [
        {
            icon: `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>`,
            title: 'خدمة الشباب',
            description: 'برامج وأنشطة روحية واجتماعية للشباب'
        },
        {
            icon: `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>`,
            title: 'مدارس الأحد',
            description: 'تعليم الأطفال والناشئين أسس الإيمان المسيحي'
        },
        {
            icon: `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14v9.055"></path></svg>`,
            title: 'مدرسة الشمامسة',
            description: 'تدريب وتعليم الشمامسة على الخدمة الكنسية'
        },
        {
            icon: `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
            title: 'المسرح القبطي',
            description: 'عروض مسرحية تعبر عن التراث والثقافة القبطية'
        },
        {
            icon: `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>`,
            title: 'الكشافة',
            description: 'أنشطة كشفية وترفيهية للشباب والأطفال'
        },
        {
            icon: `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"></path></svg>`,
            title: 'الكورال',
            description: 'تعليم وحفظ الألحان القبطية الأصيلة'
        }
    ];

    const grid = document.getElementById('services-grid');
    const standaloneGrid = document.getElementById('services-standalone-grid');

    const serviceHTML = services.map((service, index) => `
        <div class="transform transition-all duration-1000 service-card" style="transition-delay: ${index * 100}ms;">
            <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-amber-600 group">
                <div class="text-amber-800 mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    ${service.icon}
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-3">${service.title}</h3>
                <p class="text-gray-600 leading-relaxed">${service.description}</p>
            </div>
        </div>
    `).join('');

    if (grid) grid.innerHTML = serviceHTML;
    if (standaloneGrid) standaloneGrid.innerHTML = serviceHTML;
}

// Intersection Observer for animations
function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Header scroll effect
function initializeHeaderScroll() {
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Mobile menu
function initializeMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');

            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                if (menuIcon) menuIcon.classList.add('hidden');
                if (closeIcon) closeIcon.classList.remove('hidden');
            } else {
                mobileMenu.classList.add('hidden');
                if (menuIcon) menuIcon.classList.remove('hidden');
                if (closeIcon) closeIcon.classList.add('hidden');
            }
        });
    }
}

// Scroll buttons
function initializeScrollButtons() {
    const scrollButtons = document.querySelectorAll('[data-scroll]');

    scrollButtons.forEach(button => {
        button.addEventListener('click', function () {
            const targetId = this.getAttribute('data-scroll');
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // Switch to home section first if not already there
                if (activeSection !== 'home') {
                    switchSection('home');
                    setTimeout(() => {
                        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 300);
                } else {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
}

// Copyright
function updateCopyright() {
    const copyright = document.getElementById('copyright');
    if (copyright) {
        const year = new Date().getFullYear();
        copyright.textContent = `© ${year} مطرانية ملوي وأنصنا والأشمونين. جميع الحقوق محفوظة.`;
    }
}

// Live indicator
function showLiveIndicator() {
    if (isLiveStreamActive) {
        const indicator = document.getElementById('live-indicator');
        const mobileIndicator = document.getElementById('mobile-live-indicator');

        if (indicator) indicator.classList.remove('hidden');
        if (mobileIndicator) mobileIndicator.classList.remove('hidden');
    }
}


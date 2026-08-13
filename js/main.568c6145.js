document.addEventListener('DOMContentLoaded', () => {

    /* --- MOBILE NAVIGATION DRAWER --- */
    const burgerBtn = document.getElementById('burgerBtn');
    const closeDrawer = document.getElementById('closeDrawer');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    function openNav() {
        mobileDrawer.classList.add('active');
        drawerOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeNav() {
        mobileDrawer.classList.remove('active');
        drawerOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (burgerBtn) burgerBtn.addEventListener('click', openNav);
    if (closeDrawer) closeDrawer.addEventListener('click', closeNav);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeNav);

    drawerLinks.forEach(link => {
        link.addEventListener('click', closeNav);
    });


    /* --- MENU CATEGORY TABS --- */
    const tabs = document.querySelectorAll('.menu-tab');
    const categories = document.querySelectorAll('.menu-category');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-target');

            // Remove active from tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add active to clicked tab
            tab.classList.add('active');

            // Hide all categories
            categories.forEach(cat => cat.classList.remove('active'));

            // Show target category
            const targetCat = document.getElementById(`cat-${target}`);
            if (targetCat) {
                targetCat.classList.add('active');
            }
        });
    });


    /* --- STICKY HEADER SCROLL SHADOW --- */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.06)';
        } else {
            header.style.boxShadow = 'none';
        }
    });


    /* --- SMOOTH SCROLL ANCHORS --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

});
/**
 * design_script.js
 * Contains custom interactions for the newly designed Appliance Repair Theme modules.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* 1. Sticky Navigation on Scroll */
    const siteHeader = document.getElementById('siteHeader');

    if (siteHeader) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                siteHeader.classList.add('scrolled');
            } else {
                siteHeader.classList.remove('scrolled');
            }
        });
    }

    /* 2. Mobile Menu Toggle & Vertical Dropdowns */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const desktopNav = document.querySelector('.desktop-nav');

    if (mobileMenuBtn && desktopNav) {
        mobileMenuBtn.addEventListener('click', () => {
            desktopNav.classList.toggle('active');

            // Toggle hamburger icon to X
            const icon = mobileMenuBtn.querySelector('i');
            if (desktopNav.classList.contains('active')) {
                icon.classList.remove('ph-list');
                icon.classList.add('ph-x');
            } else {
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
            }
        });

        // Handle mobile dropdown clicks
        const dropdownToggles = desktopNav.querySelectorAll('li > a i.ph-caret-down');
        dropdownToggles.forEach(toggle => {
            toggle.parentElement.addEventListener('click', (e) => {
                // Only act as accordion if we are in mobile view
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    const dropdown = toggle.parentElement.nextElementSibling;
                    if (dropdown && dropdown.classList.contains('dropdown')) {
                        dropdown.classList.toggle('open');
                        toggle.style.transform = dropdown.classList.contains('open') ? 'rotate(180deg)' : 'rotate(0)';
                    }
                }
            });
        });
    }

    /* 3. Smooth Scrolling for Anchor Links */
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            // If it's just "#", do nothing
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                // Add an offset for the fixed header
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    /* 4. Trigger Quote Button Demo */
    const quoteBtn = document.getElementById('quoteBtn');
    if (quoteBtn) {
        quoteBtn.addEventListener('click', () => {
            // Can open a modal or trigger CF7 form popup
            alert('This could trigger a lead capture form or popup modal!');
        });
    }

    /* 5. FAQ Accordion Logic */
    const faqItems = document.querySelectorAll('.faq-item');

    // Initially hide all answers unless they have an active class
    faqItems.forEach(item => {
        const content = item.querySelector('.faq-content');
        const icon = item.querySelector('.faq-header i');

        // Setup initial state
        if (content) {
            content.style.display = 'none';
        }

        const header = item.querySelector('.faq-header');
        if (header) {
            header.addEventListener('click', () => {
                const isOpen = content.style.display === 'block';

                // Close all others (optional accordion style)
                faqItems.forEach(otherItem => {
                    const otherContent = otherItem.querySelector('.faq-content');
                    const otherIcon = otherItem.querySelector('.faq-header i');
                    if (otherContent) otherContent.style.display = 'none';
                    if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
                });

                // Toggle current
                if (!isOpen) {
                    content.style.display = 'block';
                    if (icon) icon.style.transform = 'rotate(180deg)';
                }
            });
        }
    });

});

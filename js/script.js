document.addEventListener('DOMContentLoaded', function() {
    // ===== ELEMENTS =====
    const hamburger = document.getElementById('hamburger');
    const navWrapper = document.querySelector('.nav-wrapper');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav a');
    const backToTop = document.getElementById('backToTop');
    const progressBar = document.getElementById('progressBar');
    const countdownElements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    };
    const countdownContainer = document.getElementById('countdown');
    const scheduleItems = document.querySelectorAll('.schedule-item');
    const tabButtons = document.querySelectorAll('.tab-button');
    const day1 = document.getElementById('day1');
    const day2 = document.getElementById('day2');
    const downloadBtn = document.getElementById('downloadSchedule');
    const form = document.getElementById('registerForm');
    const fadeElements = document.querySelectorAll('.fade-in');
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

    // ===== HAMBURGER MENU =====
    if (hamburger && navWrapper) {
        hamburger.addEventListener('click', function() {
            navWrapper.classList.toggle('show');
            // Change icon between ☰ and ✕
            if (navWrapper.classList.contains('show')) {
                hamburger.innerHTML = '✕';
            } else {
                hamburger.innerHTML = '☰';
            }
        });
    }

    // ===== THEME TOGGLE =====
    if (themeToggle && themeIcon) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            } else {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
        });
    }

    // ===== SMOOTH SCROLL & CLOSE MOBILE MENU =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu if open
                if (navWrapper && navWrapper.classList.contains('show')) {
                    navWrapper.classList.remove('show');
                    hamburger.innerHTML = '☰';
                }
            }
        });
    });

    // ===== ACTIVE LINK HIGHLIGHTING ON SCROLL =====
    function highlightActiveLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', highlightActiveLink);

    // ===== PROGRESS BAR =====
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (progressBar) {
            progressBar.style.width = scrolled + '%';
        }
    });

    // ===== BACK TO TOP BUTTON =====
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ===== COUNTDOWN TIMER =====
    const eventDate = new Date('March 15, 2026 09:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eventDate - now;

        if (distance < 0) {
            if (countdownContainer) {
                countdownContainer.innerHTML = '<div class="countdown-message">🚀 Event has started!</div>';
            }
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (countdownElements.days) countdownElements.days.textContent = days < 10 ? '0' + days : days;
        if (countdownElements.hours) countdownElements.hours.textContent = hours < 10 ? '0' + hours : hours;
        if (countdownElements.minutes) countdownElements.minutes.textContent = minutes < 10 ? '0' + minutes : minutes;
        if (countdownElements.seconds) countdownElements.seconds.textContent = seconds < 10 ? '0' + seconds : seconds;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ===== CURRENT SESSION HIGHLIGHT =====
    function highlightCurrentSession() {
        scheduleItems.forEach(item => item.classList.remove('current'));
        const activeDay = document.querySelector('.schedule-content:not(.hidden)');
        if (!activeDay) return;
        const items = activeDay.querySelectorAll('.schedule-item');
        if (items.length >= 3) {
            items[2].classList.add('current');
        }
    }

    // ===== SCHEDULE TABS =====
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const day = this.getAttribute('data-day');
            if (day === 'day1') {
                day1.classList.remove('hidden');
                day2.classList.add('hidden');
            } else {
                day1.classList.add('hidden');
                day2.classList.remove('hidden');
            }
            highlightCurrentSession();
        });
    });

    // ===== DOWNLOAD SCHEDULE (dummy) =====
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            alert('Schedule PDF download would start here. (Demo)');
        });
    }

    // ===== FORM SUBMISSION =====
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for registering! We will send you a confirmation email shortly.');
            form.reset();
        });
    }

    // ===== SCROLL ANIMATIONS =====
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));
});
// Map fallback for offline
const mapIframe = document.querySelector('.venue-map iframe');
const mapFallback = document.querySelector('.map-fallback');

if (mapIframe) {
    mapIframe.onerror = function() {
        mapIframe.style.display = 'none';
        mapFallback.style.display = 'block';
    };
}
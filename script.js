// Countdown Timer
function initCountdown() {
    const minutesDisplay = document.getElementById('minutes');
    const secondsDisplay = document.getElementById('seconds');

    // Set countdown duration (15 minutes)
    let totalSeconds = 15 * 60;

    // Check if there's a saved countdown in localStorage
    const savedEndTime = localStorage.getItem('countdownEndTime');
    if (savedEndTime) {
        const now = new Date().getTime();
        const endTime = parseInt(savedEndTime);
        const remainingSeconds = Math.floor((endTime - now) / 1000);

        if (remainingSeconds > 0) {
            totalSeconds = remainingSeconds;
        } else {
            // Reset countdown if expired
            const newEndTime = now + (15 * 60 * 1000);
            localStorage.setItem('countdownEndTime', newEndTime);
        }
    } else {
        // Set new countdown end time
        const endTime = new Date().getTime() + (15 * 60 * 1000);
        localStorage.setItem('countdownEndTime', endTime);
    }

    function updateCountdown() {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        minutesDisplay.textContent = String(minutes).padStart(2, '0');
        secondsDisplay.textContent = String(seconds).padStart(2, '0');

        if (totalSeconds <= 0) {
            // Reset countdown when it reaches 0
            totalSeconds = 15 * 60;
            const newEndTime = new Date().getTime() + (15 * 60 * 1000);
            localStorage.setItem('countdownEndTime', newEndTime);
        } else {
            totalSeconds--;
        }
    }

    // Update immediately
    updateCountdown();

    // Update every second
    setInterval(updateCountdown, 1000);
}

// Video Player Interaction
function initVideoPlayer() {
    const playButton = document.getElementById('playButton');
    const videoContainer = document.getElementById('videoContainer');

    if (playButton) {
        playButton.addEventListener('click', function() {
            // Replace this with your actual video embed code
            // For example, if using Vimeo:
            /*
            videoContainer.innerHTML = `
                <iframe src="https://player.vimeo.com/video/YOUR_VIDEO_ID?autoplay=1&title=0&byline=0&portrait=0"
                        frameborder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowfullscreen
                        style="position:absolute;top:0;left:0;width:100%;height:100%;">
                </iframe>
            `;
            */

            // For now, just hide the placeholder
            console.log('Video play clicked - add your video embed here');
            alert('Add your video embed code in script.js (line 62-69)');
        });
    }
}

// CTA Button Interaction
function initCTAButton() {
    const ctaButton = document.getElementById('ctaButton');

    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Track button click (you can add analytics here)
            console.log('CTA button clicked');

            // Replace with your actual action
            // Options:
            // 1. Scroll to video
            // 2. Open a modal/form
            // 3. Redirect to checkout page
            // 4. Show calendar booking

            // Example: Scroll to video
            const videoSection = document.querySelector('.video-section');
            if (videoSection) {
                videoSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }

            // Or redirect to another page:
            // window.location.href = 'https://your-checkout-page.com';

            // Or open a modal (you'll need to add modal HTML/CSS):
            // openModal();
        });
    }
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Track scroll depth for analytics
function initScrollTracking() {
    let scrollDepths = [25, 50, 75, 100];
    let triggered = {};

    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;

        scrollDepths.forEach(depth => {
            if (scrollPercent >= depth && !triggered[depth]) {
                triggered[depth] = true;
                console.log(`Scrolled ${depth}%`);
                // You can send this to your analytics platform
                // Example: gtag('event', 'scroll_depth', { depth: depth });
            }
        });
    });
}

// Exit intent popup (optional)
function initExitIntent() {
    let exitIntentShown = false;

    document.addEventListener('mouseout', function(e) {
        if (!exitIntentShown &&
            e.clientY < 0 &&
            !e.toElement &&
            !e.relatedTarget) {

            exitIntentShown = true;
            console.log('Exit intent triggered');

            // Show exit intent popup
            // You can add a modal here with a special offer
            // Example: showExitPopup();
        }
    });
}

// Initialize all functions when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initCountdown();
    initVideoPlayer();
    initCTAButton();
    initSmoothScroll();
    initScrollTracking();
    initExitIntent();

    console.log('VSL Website Initialized');
});

// Optional: Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Press 'V' to scroll to video
    if (e.key === 'v' || e.key === 'V') {
        const videoSection = document.querySelector('.video-section');
        if (videoSection) {
            videoSection.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    }
});

// Utility: Format numbers with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Optional: Animate stats on scroll
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const value = target.textContent;

                // Add animation class
                target.style.opacity = '0';
                setTimeout(() => {
                    target.style.transition = 'opacity 0.6s ease';
                    target.style.opacity = '1';
                }, 100);

                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

// Initialize stats animation
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animateStats);
} else {
    animateStats();
}

// FAQ Accordion Functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function() {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// Initialize FAQ when DOM is ready
document.addEventListener('DOMContentLoaded', initFAQ);

// Animate numbers on scroll for dashboard
function initDashboardAnimation() {
    const dashboardCards = document.querySelectorAll('.dashboard-value');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;

                // Animate the number
                animateValue(target, finalValue);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    dashboardCards.forEach(card => observer.observe(card));
}

function animateValue(element, finalValue) {
    const isNumber = /\$|%/.test(finalValue);

    if (isNumber) {
        const numbers = finalValue.replace(/[^\d]/g, '');
        const startValue = 0;
        const duration = 1500;
        const startTime = Date.now();

        function update() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const currentValue = Math.floor(startValue + (numbers - startValue) * progress);

            if (finalValue.includes('$')) {
                element.textContent = '$' + currentValue.toLocaleString();
            } else if (finalValue.includes('%')) {
                element.textContent = currentValue + '%';
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = finalValue;
            }
        }

        update();
    }
}

// Initialize dashboard animation
document.addEventListener('DOMContentLoaded', initDashboardAnimation);

// Smooth reveal on scroll for sections
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.mentor-section, .curriculum-section, .dashboard-section, .results-section, .bonus-section, .faq-section, .trust-section'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Initialize scroll reveal
document.addEventListener('DOMContentLoaded', initScrollReveal);

// Add keyboard navigation for FAQ
document.addEventListener('keydown', function(e) {
    // Press 'F' to focus on FAQ section
    if (e.key === 'f' || e.key === 'F') {
        const faqSection = document.querySelector('.faq-section');
        if (faqSection) {
            faqSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

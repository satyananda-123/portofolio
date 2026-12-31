document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================================
       DYNAMIC CURSOR GLOW
       ========================================================================== */
    const cursorGlow = document.querySelector('.cursor-glow');
    if (cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    }

    /* ==========================================================================
       STICKY NAVIGATION & SCROLL HIGHLIGHTS
       ========================================================================== */
    const nav = document.getElementById('main-nav');
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky class
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Active link indicator
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       MOBILE MENU DRAWER
       ========================================================================== */
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinksList = document.getElementById('nav-links');

    if (mobileMenu && navLinksList) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navLinksList.classList.toggle('active');
        });

        // Close drawer on link clicks
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                navLinksList.classList.remove('active');
            });
        });
    }

    /* ==========================================================================
       TYPEWRITER EFFECT (HERO)
       ========================================================================== */
    const typingText = document.getElementById('typing-text');
    if (typingText) {
        const phrases = ["Java Full-Stack Developer", "B.Tech Computer Science Student", "Spring Boot & Database Specialist"];
        let phraseIdx = 0;
        let charIdx = 0;
        let isDeleting = false;
        let speed = 100;

        function playTypewriter() {
            const currentPhrase = phrases[phraseIdx];
            
            if (isDeleting) {
                typingText.textContent = currentPhrase.substring(0, charIdx - 1);
                charIdx--;
                speed = 50;
            } else {
                typingText.textContent = currentPhrase.substring(0, charIdx + 1);
                charIdx++;
                speed = 120;
            }

            if (!isDeleting && charIdx === currentPhrase.length) {
                speed = 2000; // Pause at the end
                isDeleting = true;
            } else if (isDeleting && charIdx === 0) {
                isDeleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
                speed = 500; // Pause before typing next
            }

            setTimeout(playTypewriter, speed);
        }

        setTimeout(playTypewriter, 1000);
    }

    /* ==========================================================================
       SKILLS MATRIX TABS FILTER
       ========================================================================== */
    const tabBtnList = document.querySelectorAll('.skills-tab-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    tabBtnList.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtnList.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            skillCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* ==========================================================================
       CONTACT FORM SUBMIT (SMTP DISPATCH VIA FORMSUBMIT.CO)
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const successOverlay = document.getElementById('contact-success-state');
    const resetContactBtn = document.getElementById('btn-reset-contact');
    const sendBtn = document.getElementById('btn-send-letter');

    if (contactForm && successOverlay) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contact-name').value.trim();
            const company = document.getElementById('contact-company').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            sendBtn.disabled = true;
            sendBtn.innerHTML = `<span>Dispatching...</span> <i data-lucide="loader" class="btn-icon animate-spin"></i>`;
            if (typeof lucide !== 'undefined') lucide.createIcons();

            const formData = new FormData();
            formData.append('name', name);
            formData.append('company', company);
            formData.append('email', email);
            formData.append('message', message);
            formData.append('_subject', `New Message from Portfolio: ${name}`);

            fetch("https://formsubmit.co/ajax/satyanandasahoo796@gmail.com", {
                method: "POST",
                body: formData
            })
            .then(response => {
                if (response.ok) {
                    return response.json();
                }
                throw new Error("SMTP mail transport failed");
            })
            .then(data => {
                successOverlay.classList.remove('hidden');
            })
            .catch(error => {
                console.error(error);
                alert("Delivery Failure: Could not dispatch message. Please try again.");
            })
            .finally(() => {
                sendBtn.disabled = false;
                sendBtn.innerHTML = `<span>Submit Message</span> <i data-lucide="send"></i>`;
                if (typeof lucide !== 'undefined') lucide.createIcons();
            });
        });

        if (resetContactBtn) {
            resetContactBtn.addEventListener('click', () => {
                contactForm.reset();
                successOverlay.classList.add('hidden');
            });
        }
    }

    /* ==========================================================================
       FADE-IN INTERSECTION OBSERVER
       ========================================================================== */
    const animOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const animObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, animOptions);

    const scrollTargets = document.querySelectorAll('.section, .timeline-item, .glass-card');
    scrollTargets.forEach(target => {
        target.style.opacity = '0';
        target.style.transform = 'translateY(25px)';
        target.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        animObserver.observe(target);
    });

    // Handle initial items visibility dynamic styling
    const dynamicStyle = document.createElement('style');
    dynamicStyle.textContent = `
    .section.active, .timeline-item.active, .glass-card.active {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    .animate-spin {
        animation: spin 1s linear infinite;
    }
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    `;
    document.head.appendChild(dynamicStyle);
});

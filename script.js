// ================= ARSENAL FILTER LOGIC =================
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

console.log("FILTER TRACKER: Operational ✔");

// 1. REUSABLE FILTER ENGINE
function applyFilter(filterValue) {
    cards.forEach(card => {
        const category = card.dataset.category;

        if (filterValue === "all" || category.includes(filterValue)) {
            // Restore active visibility & mechanical operations
            card.style.opacity = "1";
            card.style.pointerEvents = "auto";
            card.style.transform = "scale(1)"; 
        } else {
            // Dim and lock background operations
            card.style.opacity = "0.15";
            card.style.pointerEvents = "none";
            card.style.transform = "scale(0.95)";
        }
    });
}

// 2. MANUAL BUTTON HANDLERS
filters.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.stopPropagation(); // Stops the global click listener from resetting this immediately!
        console.log("FILTER CLICKED:", btn.dataset.filter);

        filters.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        applyFilter(btn.dataset.filter);
    });
});

// 3. RESET TO ALL WHEN CLICKING OUTSIDE FILTERS
document.addEventListener("click", (e) => {
    // Check if the user clicked inside any button containing the '.filter' class
    const isFilterButtonClick = e.target.closest(".filter");

    // If they clicked elsewhere entirely, reset the deck back to baseline
    if (!isFilterButtonClick) {
        console.log("FILTER OUTSIDE CLICK: Restoring matrix baseline state to 'all'");

        // Reset active tracking states on layout interface elements
        filters.forEach(b => b.classList.remove("active"));
        
        // Find your default baseline button element and illuminate it
        const defaultAllBtn = document.querySelector(".filter[data-filter='all']");
        if (defaultAllBtn) defaultAllBtn.classList.add("active");

        // Restore complete visibility across cards
        applyFilter("all");
    }
});




// ================= SMOOTH ANCHOR PAGE PANNING=================
document.querySelectorAll('.nav-links a').forEach(link => {

    link.addEventListener('click', (e) => {
        e.preventDefault();

        console.log("NAV CLICKED:", link.getAttribute("href"));

        const target = document.querySelector(link.getAttribute("href"));

        if (!target) {
            console.warn("TARGET NOT FOUND");
            return;
        }

        const offset = 80;

        const start = window.scrollY;
        const end = target.getBoundingClientRect().top + window.scrollY - offset;

        const distance = end - start;
        const duration = 700;

        let startTime = null;

        function animateScroll(currentTime) {
            if (!startTime) startTime = currentTime;

            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);

            // smooth easing (ease-in-out)
            const ease = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;

            window.scrollTo(0, start + distance * ease);

            if (timeElapsed < duration) {
                requestAnimationFrame(animateScroll);
            }
        }

        requestAnimationFrame(animateScroll);

    });

});


// ================= NAV LINK ACTIVE SCROLL GLOW =================
document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section[id], div[id='profile'], .skills-section, .campaign-section, .contact-section");
    const navLinks = document.querySelectorAll(".nav-links a");
    const offset = 130; // Matches your navbar height + comfort buffer

    function updateActiveNav() {
        let currentSectionId = "";
        const scrollPosition = window.scrollY || document.documentElement.scrollTop;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - offset;
            const sectionHeight = section.offsetHeight;
            const id = section.getAttribute("id");

            // Check if the current scroll position rests inside this section's vertical footprint
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = id;
            }
        });

        // EDGE CASE: If scrolled to the absolute bottom of the page, force focus to the final item (CONTACT)
        if ((window.innerHeight + scrollPosition) >= document.documentElement.scrollHeight - 10) {
            const lastLink = navLinks[navLinks.length - 1];
            if (lastLink) currentSectionId = lastLink.getAttribute("href").substring(1);
        }

        // Apply glow array modifications if a target was successfully locked
        if (currentSectionId) {
            navLinks.forEach(link => {
                if (link.getAttribute("href") === `#${currentSectionId}`) {
                    link.classList.add("active");
                } else {
                    link.classList.remove("active");
                }
            });
        }
    }

    // Bind to the scroll event pipeline
    window.addEventListener("scroll", updateActiveNav);
    
    // Initial setup call on load to illuminate the landing pane instantly
    updateActiveNav();
});



// ================= PROJECT EXPANSION LOGIC =================
const expandBtns = document.querySelectorAll('.expand-btn');

//  REUSABLE SMOOTH PAN ENGINE (V-CENTERED) 
function panToElementCenter(element) {
    const start = window.scrollY;
    
    // 1. Get the top coordinate of the item relative to the page document
    const elementTop = element.getBoundingClientRect().top + window.scrollY;
    
    // 2. Grab its full layout height as it expands
    const elementHeight = element.offsetHeight;
    
    // 3. Compute the point where the item's midpoint matches the screen's center
    const targetCenter = elementTop - (window.innerHeight / 2) + (elementHeight / 2);

    // 4. Set boundaries to prevent scrolling past the top or the absolute bottom
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const end = Math.max(0, Math.min(targetCenter, maxScroll));

    const distance = end - start;
    const duration = 600; // Snappy pan duration for tactical interface feel
    let startTime = null;

    function animatePan(currentTime) {
        if (!startTime) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);

        // Smooth cubic ease-in-out calculation
        const ease = progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        window.scrollTo(0, start + distance * ease);

        if (timeElapsed < duration) {
            requestAnimationFrame(animatePan);
        }
    }
    requestAnimationFrame(animatePan);
}

expandBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();

        const parentItem = this.closest('.timeline-item');
        const panel = parentItem.querySelector('.data-stream-panel');
        const isOpening = !panel.classList.contains('active');

        // 1. SIMPLE FUNCTION: Close all other open panels
        document.querySelectorAll('.data-stream-panel.active').forEach(otherPanel => {
            if (otherPanel !== panel) {
                otherPanel.classList.remove('active');
                otherPanel.closest('.timeline-item').classList.remove('panel-open');
                otherPanel.style.maxHeight = null;
                
                // Reset the button text for the closed panel
                const otherBtn = otherPanel.closest('.timeline-item').querySelector('.expand-btn');
                otherBtn.innerText = '[ EXPAND PROJECT EXAMPLE ]';
                otherBtn.style.color = '#00ffff';
            }
        });

        // 2. Toggle the current panel
        panel.classList.toggle('active');
        parentItem.classList.toggle('panel-open');

        // 3. Update current button and set height
        if (isOpening) {
            this.innerText = '[ CLOSE PROJECT EXAMPLE ]';
            this.style.color = '#ff0055';
            
            // WAIT for the other panels to close and layout transitions to begin
            setTimeout(() => {
                panel.style.maxHeight = panel.scrollHeight + "px";
                
                //  TRIGGER CENTERED VIEW PORTAL GLIDE 
                // Targets the timeline-item card component so it snaps perfectly to center screen
                panToElementCenter(parentItem); 
                
            }, 360); 
            
        } else {
            this.innerText = '[ EXPAND PROJECT EXAMPLE ]';
            this.style.color = '#00ffff';
            panel.style.maxHeight = null;
        }
    });
});




// ================= CLOSE PANEL WHEN CLICKING OUTSIDE MEDIA =================
document.addEventListener('click', function(e) {
    const activePanels = document.querySelectorAll('.data-stream-panel.active');
    
    activePanels.forEach(panel => {
        const parentItem = panel.closest('.timeline-item');
        const btn = parentItem.querySelector('.expand-btn');
        const mediaSection = panel.querySelector('.data-stream-media');
        
        // Check if the click target is NOT inside the media section
        // AND NOT the button that toggles the panel
        const isClickInsideMedia = mediaSection.contains(e.target);
        const isButtonClick = btn.contains(e.target);

        // Only close if we clicked outside both the media AND the button
        if (!isClickInsideMedia && !isButtonClick) {
            
            // Close the panel
            panel.classList.remove('active');
            parentItem.classList.remove('panel-open');
            
            // Reset the button
            btn.innerText = '[ EXPAND PROJECT EXAMPLE ]'; 
            btn.style.color = '#00ffff';
            
            // Reset height if using dynamic calculation
            panel.style.maxHeight = null;
        }
    });
});






// ================= DATA STREAM CAROUSEL LOGIC =================

const carousels = document.querySelectorAll('.carousel-container');

carousels.forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = carousel.querySelector('.prev-btn');
    const nextBtn = carousel.querySelector('.next-btn');
    
    let currentIndex = 0;
    const totalSlides = slides.length;
    let autoPlayInterval;
    let manualOverrideTimeout;

    // Slide logic
    function updateSlide() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    function goToNextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlide();
    }

    function goToPrevSlide() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateSlide();
    }

    // Timer logic
    function startAutoPlay() {
        // Clear any existing intervals just to be safe
        clearInterval(autoPlayInterval);
        // Pan every 2 seconds (2000 ms)
        autoPlayInterval = setInterval(goToNextSlide, 2000);
    }

    function stopAutoPlay() {
        // Halt everything
        clearInterval(autoPlayInterval);
        clearTimeout(manualOverrideTimeout);
    }

    function triggerManualOverride(action) {
        // 1. Stop the auto-play and clear timeouts
        stopAutoPlay();
        
        // 2. Execute the manual slide (next or prev)
        action();
        
        // 3. Start a 5-second (5000 ms) countdown before resuming auto-play
        manualOverrideTimeout = setTimeout(() => {
            startAutoPlay();
        }, 5000);
    }

    // Event Listeners for manual clicking
    nextBtn.addEventListener('click', () => triggerManualOverride(goToNextSlide));
    prevBtn.addEventListener('click', () => triggerManualOverride(goToPrevSlide));

    // Watch the parent panel to know when it opens or closes
    const parentPanel = carousel.closest('.data-stream-panel');
    
    if (parentPanel && totalSlides > 1) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                if (mutation.attributeName === 'class') {
                    if (parentPanel.classList.contains('active')) {
                        // PANEL OPENED: Reset to slide 0, update visuals, and start timer
                        currentIndex = 0;
                        updateSlide();
                        startAutoPlay();
                    } else {
                        // PANEL CLOSED: Kill the timers to save memory
                        stopAutoPlay();
                    }
                }
            });
        });
        
        // Start watching the panel for class changes
        observer.observe(parentPanel, { attributes: true });
    }
});




// ================= Recruitment button =================
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('recruitmentModal');
    const panel = modal.querySelector('.modal-panel');
    const openBtn = document.getElementById('openFormBtn');
    const closeBtn = document.getElementById('closeFormBtn');

    // Trigger Open Timeline
    openBtn.addEventListener('click', (e) => {
        e.preventDefault();
        panel.classList.remove('closing');
        panel.classList.add('opening');
        modal.style.display = 'flex';
    });

    // Trigger Close Timeline
    const initiateClose = () => {
        panel.classList.remove('opening');
        panel.classList.add('closing');
        
        // Wait exactly 400ms (matching the portalClose duration) before killing layout display
        setTimeout(() => {
            modal.style.display = 'none';
        }, 400);
    };

    closeBtn.addEventListener('click', initiateClose);

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            initiateClose();
        }
    });
});


// ================= Intro =================
document.addEventListener("DOMContentLoaded", () => {
    // Structural elements
    const cPiece = document.querySelector('.snap-c');
    const lPiece = document.querySelector('.snap-l');
    const eGroup = document.querySelectorAll('.kinetic-e-group .kinetic-piece');
    const sPiece = document.querySelector('.snap-s');
    const oPiece = document.querySelector('.snap-o');
    
    // UI elements
    const tokens = document.querySelectorAll('.letter-token');
    const screen = document.getElementById('portfolio-preloader');

    // 0. Trigger grid crosshairs immediately
    document.querySelector('.kinetic-theme').classList.add('grid-active');

    // 1. Snap Left Boundary (C)
    setTimeout(() => {
        cPiece.classList.add('execute-snap');
        tokens[0].classList.add('active');
    }, 300);

    // 2. Fire Out the Structural Crossbars (E)
    setTimeout(() => {
        eGroup.forEach(bar => bar.classList.add('execute-snap'));
        tokens[1].classList.add('active');
    }, 550);

    // 3. Drop Core Structural Axis (L)
    setTimeout(() => {
        lPiece.classList.add('execute-snap');
        tokens[2].classList.add('active');
    }, 750);

    // 4. Soft Bleed / Smooth Scale Ink Entry for Custom Calligraphy (S)
    setTimeout(() => {
        sPiece.classList.add('execute-snap');
        tokens[3].classList.add('active');
    }, 1050);

    // 5. Lock Down the Outer Orbit Ring (O)
    setTimeout(() => {
        oPiece.classList.add('execute-snap');
        tokens[4].classList.add('active');
    }, 1300);

    // 6. Portal out the curtain away to open the portfolio dashboard
    setTimeout(() => {
        screen.classList.add('fade-out-complete');
    }, 2600);
});
/* ==========================================================================
   WanderVista Interactive Client Logic (app.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. MOCK DESTINATION DATA FOR DETAIL MODALS
    // ==========================================
    const destinationDatabase = {
        bali: {
            title: "Bali Paradise Tour",
            country: "Indonesia",
            rating: "4.9",
            price: 1299,
            image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
            description: "An immersive journey into the spiritual heart and tropical splendor of Bali. Spend your days exploring centuries-old temples, hiking terraced rice paddies, and relaxing on sandy beaches.",
            highlights: ["Tanah Lot temple sunset views", "Sacred Ubud Monkey Forest walk", "Nusa Penida snorkeling adventure", "Balinese luxury massage & flower bath"],
            itinerary: [
                { day: "Day 1", title: "Arrival & Tanah Lot Sunset", desc: "Welcome to Denpasar! Transfer to your Ubud boutique resort. In the late afternoon, enjoy a scenic excursion to Tanah Lot Temple to witness the sunset over the ocean." },
                { day: "Day 2", title: "Ubud Rice Terraces & Monkeys", desc: "Walk through the stunning Tegallalang Rice Terraces, participate in a local coffee tasting session, and visit the sacred Monkey Forest sanctuary." },
                { day: "Day 3", title: "Nusa Penida Snorkeling Day", desc: "Board a speed boat to Nusa Penida. Visit Kelingking Beach (T-Rex Cliff) and snorkel with tropical fish and manta rays at Crystal Bay." },
                { day: "Day 4", title: "Cultural Spa & Departure", desc: "Treat yourself to a 2-hour authentic Balinese spa package before checking out and heading to the airport for your flight home." }
            ]
        },
        switzerland: {
            title: "Swiss Alps Scenic Tour",
            country: "Switzerland",
            rating: "5.0",
            price: 1899,
            image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
            description: "Experience the ultimate alpine fairy tale. Travel on scenic Swiss mountain railways, stay in traditional chalets, and walk among snow-covered mountain ridges.",
            highlights: ["Bernina Express scenic train pass", "Mount Pilatus summit gondola", "Lake Lucerne paddle-steamer cruise", "Zermatt Matterhorn village explorer"],
            itinerary: [
                { day: "Day 1", title: "Zurich Arrival & Lucerne Cruise", desc: "Arrive in Zurich and take a scenic train to Lucerne. Board a historic paddle-steamer boat for a relaxing cruise across the lake." },
                { day: "Day 2", title: "Mount Pilatus Golden Roundtrip", desc: "Ascend Mt. Pilatus via the world's steepest cogwheel railway. Enjoy panoramic views of the Swiss Alps before riding a cable car down." },
                { day: "Day 3", title: "Glacier Express to Zermatt", desc: "Board the world-famous Glacier Express train. Journey through stunning valleys and tunnels, arriving at the car-free mountain village of Zermatt." },
                { day: "Day 4", title: "Matterhorn Peak & Departure", desc: "Take the Gornergrat Bahn railway to witness Mt. Matterhorn in all its glory before returning to Zurich for departure." }
            ]
        },
        dubai: {
            title: "Dubai Modern & Desert Tour",
            country: "UAE",
            rating: "4.8",
            price: 1599,
            image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
            description: "A futuristic trip where desert sands meet soaring skyscrapers. Discover the record-breaking architectural marvels and deep heritage spots of Dubai.",
            highlights: ["Burj Khalifa 124th floor entry", "Desert dune bashing & luxury camp", "Old Dubai spice and gold souk walk", "Marina luxury yacht dinner cruise"],
            itinerary: [
                { day: "Day 1", title: "Arrival & Dubai Fountain Show", desc: "Arrive in Dubai. Check into your luxury hotel and enjoy a welcome dinner near the spectacular Dubai Mall Fountain lights show." },
                { day: "Day 2", title: "Skyscrapers & Desert Safari", desc: "Ascend the Burj Khalifa in the morning. In the afternoon, head into the desert for dune bashing, camel riding, and a barbecue dinner under stars." },
                { day: "Day 3", title: "Old Dubai Heritage Crawl", desc: "Cross Dubai Creek in a traditional Abra boat. Wander the gold and spice souks to sample local street foods and buy authentic spices." },
                { day: "Day 4", title: "Marina Yacht Cruise & Departure", desc: "Spend the morning cruising the Marina on a yacht before packing up and transferring to Dubai International Airport." }
            ]
        },
        maldives: {
            title: "Maldives Luxury Escape",
            country: "Maldives",
            rating: "4.9",
            price: 2999,
            image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80",
            description: "The definition of tranquility and beach luxury. Snorkel in turquoise lagoons, sleep in private overwater bungalows, and indulge in world-class wellness treatments.",
            highlights: ["Private overwater luxury villa", "Dolphin watching catamaran tour", "Floating breakfast in private pool", "Romantic twilight beach barbecue"],
            itinerary: [
                { day: "Day 1", title: "Speedboat Transfer & Villa Arrival", desc: "Board a private speedboat from Male directly to your island resort. Check into your overwater villa and enjoy a champagne reception." },
                { day: "Day 2", title: "Snorkeling with Coral & Mantas", desc: "Take a guided snorkeling tour to a vibrant house reef. Swim beside sea turtles, harmless reef sharks, and giant manta rays." },
                { day: "Day 3", title: "Twilight Beach Dining", desc: "Enjoy a day at leisure. At sunset, head to a secluded private sandbank for a candlelit seafood barbecue catered by a private chef." },
                { day: "Day 4", title: "Spa Day & Departure", desc: "Enjoy a couples' massage at the overwater spa pavilion before your speedboat transfer back to Male Airport." }
            ]
        },
        paris: {
            title: "Parisian Romance & Art Tour",
            country: "France",
            rating: "4.7",
            price: 1799,
            image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
            description: "Fall in love with the historic charm of Paris. Stroll down historic avenues, taste gourmet French pastries, and explore the home of the world's most famous fine art.",
            highlights: ["Eiffel Tower dinner reservations", "Louvre Museum guided art tour", "Seine River twilight boat cruise", "Palace of Versailles day trip"],
            itinerary: [
                { day: "Day 1", title: "Arrival & Eiffel Tower Dinner", desc: "Arrive in Paris. Check into your boutique hotel in Saint-Germain. In the evening, dine on the first floor of the Eiffel Tower." },
                { day: "Day 2", title: "Louvre Museum & Seine Cruise", desc: "Join an art historian for a tour of Louvre highlights, including the Mona Lisa. In the evening, enjoy a wine-tasting cruise down the Seine." },
                { day: "Day 3", title: "Palace of Versailles Excursion", desc: "Take a short train to Versailles. Tour the magnificent Hall of Mirrors and stroll the massive manicured palace gardens." },
                { day: "Day 4", title: "Montmartre Walks & Departure", desc: "Explore the artistic alleyways of Montmartre and visit the Sacre-Coeur Basilica before departing for home." }
            ]
        },
        japan: {
            title: "Japan Ancient & Modern Tour",
            country: "Japan",
            rating: "4.9",
            price: 2399,
            image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
            description: "Explore the fascinating contrast of old and new. From Tokyo's neon skyscrapers to Kyoto's ancient shrines, gardens, and authentic tea houses.",
            highlights: ["Bullet train (Shinkansen) pass", "Historic Kyoto tea ceremony", "Mt. Fuji & Hakone hot springs trip", "Kyoto Gion geisha walk tour"],
            itinerary: [
                { day: "Day 1", title: "Tokyo Neon Walk & Sushi Dinner", desc: "Arrive in Tokyo. Walk the busy streets of Shibuya Crossing, visit Shinjuku, and enjoy an authentic sushi dinner at a local counter." },
                { day: "Day 2", title: "Mt. Fuji & Hakone Onsen", desc: "Travel to Mt. Fuji's 5th Station. Cruise Lake Ashi on a boat, and relax in a traditional outdoor volcanic hot spring (onsen) in Hakone." },
                { day: "Day 3", title: "Shinkansen to Kyoto Temples", desc: "Board the Shinkansen bullet train to Kyoto. Visit the Golden Pavilion (Kinkaku-ji) and attend a traditional matcha tea ceremony." },
                { day: "Day 4", title: "Fushimi Inari Gates & Departure", desc: "Hike through thousands of vermilion torii gates at Fushimi Inari Shrine before catching the train back to Tokyo for departure." }
            ]
        }
    };


    // ==========================================
    // 2. STICKY HEADER & SCROLL EFFECTS
    // ==========================================
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active Navigation Link Scroll Highlighting
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
            
            if (navLink) {
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    });


    // ==========================================
    // 3. MOBILE MENU DRAWER TOGGLE
    // ==========================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function toggleMobileMenu() {
        mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        // Prevent body scrolling when menu is open
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : 'auto';
    }
    
    mobileToggle.addEventListener('click', toggleMobileMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });


    // ==========================================
    // 4. GLOBAL TOAST / BANNER LOGIC
    // ==========================================
    const toastBanner = document.getElementById('toast-banner');
    const toastTitle = document.getElementById('toast-title');
    const toastMessage = document.getElementById('toast-message');
    const closeToast = document.getElementById('close-toast');
    let toastTimeout;
    
    function showToast(title, message, isSuccess = true) {
        clearTimeout(toastTimeout);
        
        toastTitle.textContent = title;
        toastMessage.textContent = message;
        
        const icon = toastBanner.querySelector('.toast-icon');
        if (isSuccess) {
            toastBanner.style.borderLeftColor = "#10B981";
            icon.className = "fa-solid fa-circle-check toast-icon";
            icon.style.color = "#10B981";
        } else {
            toastBanner.style.borderLeftColor = "#EF4444";
            icon.className = "fa-solid fa-circle-exclamation toast-icon";
            icon.style.color = "#EF4444";
        }
        
        toastBanner.classList.add('show');
        
        // Auto hide after 4 seconds
        toastTimeout = setTimeout(() => {
            toastBanner.classList.remove('show');
        }, 4000);
    }
    
    closeToast.addEventListener('click', () => {
        toastBanner.classList.remove('show');
    });


    // ==========================================
    // 5. MOCK BOOKING CALCULATOR & MODALS
    // ==========================================
    const bookingModal = document.getElementById('booking-modal');
    const closeBookingBtn = document.getElementById('close-booking-modal');
    const openBookingDirect = document.getElementById('open-booking-direct');
    const heroBookBtn = document.getElementById('hero-book-btn');
    const bookingForm = document.getElementById('booking-calculator-form');
    
    // Calculator Form Fields
    const selectPackage = document.getElementById('book-package');
    const bookDate = document.getElementById('book-date');
    const bookGuests = document.getElementById('book-guests');
    const bookName = document.getElementById('book-name');
    const bookEmail = document.getElementById('book-email');
    
    // Cost Summary Elements
    const summaryBasePrice = document.getElementById('summary-base-price');
    const summaryGuests = document.getElementById('summary-guests');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryTax = document.getElementById('summary-tax');
    const summaryTotal = document.getElementById('summary-total');

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    bookDate.min = today;
    document.getElementById('search-date').min = today;

    // Calculate Price Function
    function calculateTotalCost() {
        const selectedOption = selectPackage.options[selectPackage.selectedIndex];
        if (!selectedOption) return;
        
        const basePrice = parseFloat(selectedOption.getAttribute('data-price')) || 0;
        const guests = parseInt(bookGuests.value) || 1;
        
        const subtotal = basePrice * guests;
        const taxRate = 0.10; // 10% taxes and fees
        const tax = subtotal * taxRate;
        const total = subtotal + tax;
        
        // Update DOM elements
        summaryBasePrice.textContent = `$${basePrice.toLocaleString()}`;
        summaryGuests.textContent = guests;
        summarySubtotal.textContent = `$${subtotal.toLocaleString()}`;
        summaryTax.textContent = `$${tax.toLocaleString()}`;
        summaryTotal.textContent = `$${total.toLocaleString()}`;
    }

    // Event Listeners for Live Pricing Update
    selectPackage.addEventListener('change', calculateTotalCost);
    bookGuests.addEventListener('input', calculateTotalCost);

    // Open/Close Booking Modal
    function openBooking(packageName = "", price = 0) {
        bookingModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        
        if (packageName) {
            // Find option or add it if missing
            let optionFound = false;
            for (let i = 0; i < selectPackage.options.length; i++) {
                if (selectPackage.options[i].value === packageName || selectPackage.options[i].value.includes(packageName)) {
                    selectPackage.selectedIndex = i;
                    optionFound = true;
                    break;
                }
            }
        }
        
        calculateTotalCost();
    }

    function closeBooking() {
        bookingModal.classList.remove('open');
        document.body.style.overflow = 'auto';
        bookingForm.reset();
    }

    openBookingDirect.addEventListener('click', () => openBooking());
    heroBookBtn.addEventListener('click', () => openBooking());
    closeBookingBtn.addEventListener('click', closeBooking);
    
    // Close modal when clicking background overlay
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) closeBooking();
    });

    // Package Card "Book Now" buttons trigger
    document.querySelectorAll('.book-pkg-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const pkgName = btn.getAttribute('data-package');
            const price = btn.getAttribute('data-base-price');
            openBooking(pkgName, price);
        });
    });

    // Hero Search Bar Form Event
    const heroSearchForm = document.getElementById('hero-search-form');
    heroSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const searchDest = document.getElementById('search-dest').value;
        const searchDate = document.getElementById('search-date').value;
        const searchGuests = document.getElementById('search-guests').value;
        
        // Map search options to booking modal values
        let mappedPackage = "";
        switch (searchDest) {
            case 'bali': mappedPackage = "Bali Paradise Tour"; break;
            case 'switzerland': mappedPackage = "Swiss Alps Retreat"; break;
            case 'dubai': mappedPackage = "Dubai Explorer Tour"; break;
            case 'maldives': mappedPackage = "Maldives Luxury Tour"; break;
            case 'paris': mappedPackage = "Paris Romance Tour"; break;
            case 'japan': mappedPackage = "Japan Ancient & Modern Tour"; break;
        }
        
        // Populate fields
        bookDate.value = searchDate;
        bookGuests.value = searchGuests;
        
        openBooking(mappedPackage);
    });

    // Submit Booking Reservation
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Perform standard browser validation check
        if (!bookingForm.checkValidity()) return;
        
        const customerName = bookName.value;
        const customerEmail = bookEmail.value;
        const chosenPkg = selectPackage.value;
        const totalCostStr = summaryTotal.textContent;
        
        closeBooking();
        showToast("Reservation Initiated!", `Thank you, ${customerName}. We've sent a booking itinerary for the ${chosenPkg} to ${customerEmail}. Cost: ${totalCostStr}.`);
    });


    // ==========================================
    // 6. POPULAR DESTINATIONS DETAIL MODALS
    // ==========================================
    const detailsModal = document.getElementById('details-modal');
    const closeDetailsBtn = document.getElementById('close-details-modal');
    const detailsModalBody = document.getElementById('details-modal-body');
    
    function openDetails(destId) {
        const destData = destinationDatabase[destId];
        if (!destData) return;
        
        // Build Itinerary list HTML
        let itineraryHtml = "";
        destData.itinerary.forEach(item => {
            itineraryHtml += `
                <div class="itinerary-day">
                    <div class="day-badge">${item.day}</div>
                    <div class="day-text">
                        <h4>${item.title}</h4>
                        <p>${item.desc}</p>
                    </div>
                </div>
            `;
        });
        
        // Build highlights list HTML
        let highlightsHtml = "";
        destData.highlights.forEach(hl => {
            highlightsHtml += `<li><i class="fa-solid fa-circle-check"></i> ${hl}</li>`;
        });
        
        // Build details modal inside card
        detailsModalBody.innerHTML = `
            <div class="details-modal-grid">
                <div class="details-modal-media">
                    <img src="${destData.image}" alt="${destData.title}">
                </div>
                <div class="details-modal-info">
                    <h2>${destData.title}</h2>
                    <div class="dest-meta">
                        <span class="dest-location"><i class="fa-solid fa-map-pin"></i> ${destData.country}</span>
                        <span class="dest-rating"><i class="fa-solid fa-star"></i> ${destData.rating}</span>
                    </div>
                    
                    <p class="about-desc">${destData.description}</p>
                    
                    <h3>Highlights</h3>
                    <ul class="package-highlights" style="border-top:none; padding-top:0;">
                        ${highlightsHtml}
                    </ul>
                    
                    <h3>Planned Itinerary</h3>
                    <div class="itinerary-list">
                        ${itineraryHtml}
                    </div>
                    
                    <div class="package-footer" style="margin-top:30px;">
                        <div class="price-container">
                            <span class="price-lbl">Starts from</span>
                            <span class="price-val">$${destData.price.toLocaleString()}</span>
                        </div>
                        <button class="btn btn-primary" id="book-from-details" data-pkg-title="${destData.title}">Book Package Now</button>
                    </div>
                </div>
            </div>
        `;
        
        // Bind book button inside details modal
        document.getElementById('book-from-details').addEventListener('click', (e) => {
            const pkgTitle = e.target.getAttribute('data-pkg-title');
            closeDetails();
            openBooking(pkgTitle);
        });
        
        detailsModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    
    function closeDetails() {
        detailsModal.classList.remove('open');
        document.body.style.overflow = 'auto';
    }
    
    document.querySelectorAll('.open-details-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const destKey = btn.getAttribute('data-dest');
            openDetails(destKey);
        });
    });
    
    closeDetailsBtn.addEventListener('click', closeDetails);
    
    // Close details modal on background click
    detailsModal.addEventListener('click', (e) => {
        if (e.target === detailsModal) closeDetails();
    });


    // ==========================================
    // 7. INTERACTIVE PACKAGES GRID FILTER
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const packageCards = document.querySelectorAll('.package-card');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and add to clicked one
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            packageCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === cardCategory) {
                    // Show card with scale animation
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    // Hide card
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.85)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });


    // ==========================================
    // 8. TESTIMONIALS SLIDER WITH AUTOPLAY
    // ==========================================
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('slide-prev');
    const nextBtn = document.getElementById('slide-next');
    const dotsContainer = document.getElementById('slider-dots');
    let currentSlide = 0;
    let autoplayInterval;
    
    // Dynamically generate navigation dots
    slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = `dot ${idx === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Go to review slide ${idx + 1}`);
        dot.addEventListener('click', () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });
    
    const dots = document.querySelectorAll('.dot');
    
    function updateSlidePosition() {
        slides.forEach((slide, idx) => {
            slide.classList.remove('active');
            dots[idx].classList.remove('active');
            if (idx === currentSlide) {
                slide.classList.add('active');
                dots[idx].classList.add('active');
            }
        });
        
        const slider = document.getElementById('testimonials-slider');
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlidePosition();
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlidePosition();
    }
    
    function goToSlide(idx) {
        currentSlide = idx;
        updateSlidePosition();
        resetAutoplay();
    }
    
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoplay();
    });
    
    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoplay();
    });
    
    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 6000); // cycle slides every 6s
    }
    
    function resetAutoplay() {
        clearInterval(autoplayInterval);
        startAutoplay();
    }
    
    startAutoplay();


    // ==========================================
    // 9. IMAGE LIGHTBOX GALLERY
    // ==========================================
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeLightboxBtn = document.getElementById('close-lightbox');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    let activeGalleryIdx = 0;
    
    function openLightbox(idx) {
        activeGalleryIdx = idx;
        const item = galleryItems[activeGalleryIdx];
        const src = item.getAttribute('data-src');
        const caption = item.querySelector('.gallery-hover span').textContent;
        
        lightboxImg.src = src;
        lightboxCaption.textContent = caption;
        
        lightboxModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightboxModal.classList.remove('open');
        document.body.style.overflow = 'auto';
    }
    
    function cycleLightbox(direction) {
        activeGalleryIdx = (activeGalleryIdx + direction + galleryItems.length) % galleryItems.length;
        const item = galleryItems[activeGalleryIdx];
        const src = item.getAttribute('data-src');
        const caption = item.querySelector('.gallery-hover span').textContent;
        
        lightboxImg.src = src;
        lightboxCaption.textContent = caption;
    }
    
    galleryItems.forEach((item, idx) => {
        item.addEventListener('click', () => openLightbox(idx));
    });
    
    closeLightboxBtn.addEventListener('click', closeLightbox);
    
    lightboxPrev.addEventListener('click', () => cycleLightbox(-1));
    lightboxNext.addEventListener('click', () => cycleLightbox(1));
    
    // Close lightbox on background overlay click
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal || e.target.classList.contains('lightbox-container')) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation in lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightboxModal.classList.contains('open')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') cycleLightbox(1);
        if (e.key === 'ArrowLeft') cycleLightbox(-1);
    });


    // ==========================================
    // 10. CONTACT FORM VALIDATIONS
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    
    // Validation helper
    function validateField(inputEl, errorEl, checkFn) {
        const isValid = checkFn(inputEl.value.trim());
        const formGroup = inputEl.closest('.form-group');
        
        if (isValid) {
            formGroup.classList.remove('invalid');
        } else {
            formGroup.classList.add('invalid');
        }
        return isValid;
    }
    
    // Validation Rules
    const isNotEmpty = val => val !== "";
    const isValidEmail = email => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };
    
    // Bind Realtime Input checking
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const msgInput = document.getElementById('contact-message');
    
    nameInput.addEventListener('input', () => validateField(nameInput, null, isNotEmpty));
    emailInput.addEventListener('input', () => validateField(emailInput, null, isValidEmail));
    subjectInput.addEventListener('input', () => validateField(subjectInput, null, isNotEmpty));
    msgInput.addEventListener('input', () => validateField(msgInput, null, isNotEmpty));

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const isNameOk = validateField(nameInput, null, isNotEmpty);
        const isEmailOk = validateField(emailInput, null, isValidEmail);
        const isSubjectOk = validateField(subjectInput, null, isNotEmpty);
        const isMsgOk = validateField(msgInput, null, isNotEmpty);
        
        if (isNameOk && isEmailOk && isSubjectOk && isMsgOk) {
            const senderName = nameInput.value.trim();
            contactForm.reset();
            
            // Remove validation classes
            document.querySelectorAll('.form-group').forEach(group => group.classList.remove('invalid'));
            
            showToast("Message Transmitted!", `Thank you, ${senderName}. Your message was sent successfully. We will reply within 24 hours.`);
        } else {
            showToast("Validation Error", "Please verify that all fields have been filled in correctly.", false);
        }
    });


    // ==========================================
    // 11. NEWSLETTER & EXTRA TRIVIA FORM HANDLERS
    // ==========================================
    const newsletterForm = document.getElementById('newsletter-form');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input');
        const email = emailInput.value.trim();
        
        if (email) {
            emailInput.value = "";
            showToast("Subscribed!", `You've joined our newsletter. Check your inbox at ${email} for modern travel digests.`);
        }
    });

    // Mock Article details
    const readArticleBtns = document.querySelectorAll('.read-article-btn');
    readArticleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const artId = btn.getAttribute('data-article');
            let title = "Blog Article";
            let content = "";
            
            if (artId === "1") {
                title = "10 Essential Tips for Solo Travelers";
                content = "Solo travel is a profound opportunity to discover yourself. To guarantee a perfect trip: 1) Pack light. 2) Share your live Google Maps location with a trusted friend. 3) Keep scanned digital copies of your passport on cloud storage. 4) Wake up early to get photogenic, crowd-free vistas. 5) Dine at sushi bars or counter seats where eating alone is the cultural norm.";
            } else if (artId === "2") {
                title = "Switzerland's Scenic Train Guide";
                content = "Switzerland is best traversed by rail. The Glacier Express, known as the slowest express train in the world, connects Zermatt to St. Moritz, showing gorgeous glacier peaks and deep alpine valleys over 8 hours. To save costs, purchase the Swiss Travel Pass, which gives unlimited travel on all national trains, boats, and buses.";
            } else if (artId === "3") {
                title = "Kyoto's Hidden Alley Food Guide";
                content = "Avoid tourist traps and wander down Kyoto's Pontocho Alley at dusk. Watch for lanterns hanging outside wood-paneled taverns (Izakayas). Order local Kyoto delicacies like fresh yuba (tofu skin), savory Okonomiyaki pancakes, and warm sake. Be sure to try authentic Uji matcha desserts near the Kiyomizu-dera temple district.";
            }
            
            showToast(title, content);
        });
    });

});

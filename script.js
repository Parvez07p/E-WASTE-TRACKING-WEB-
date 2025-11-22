document.addEventListener('DOMContentLoaded', function() {
    // 1. Set minimum date to today for all date inputs
    const today = new Date().toISOString().split('T')[0];
    document.querySelectorAll('input[type="date"]').forEach(input => {
        input.min = today;
    });

    // 2. Animate statistics counters
    function animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        if (!statNumbers.length) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statNumber = entry.target;
                    const target = parseInt(statNumber.getAttribute('data-count'));
                    const duration = 2000;
                    const step = target / (duration / 16);
                    let current = 0;
                    
                    const updateNumber = () => {
                        current += step;
                        if (current < target) {
                            statNumber.textContent = Math.floor(current);
                            requestAnimationFrame(updateNumber);
                        } else {
                            statNumber.textContent = target;
                        }
                    };
                    
                    updateNumber();
                    observer.unobserve(statNumber);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(statNumber => observer.observe(statNumber));
    }

    // 3. Contact Form Handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            // Simulate form submission
            setTimeout(() => {
                console.log('Contact form submitted');
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }, 1500);
        });
    }

    // 4. Waste Pickup Form Handler
    const wasteForm = document.getElementById('wasteForm');
    if (wasteForm) {
        wasteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scheduling...';
            
            // Get form data
            const formData = {
                name: document.getElementById('workerName')?.value || '',
                email: document.getElementById('email')?.value || '',
                phone: document.getElementById('phone')?.value || '',
                location: document.getElementById('location')?.value || '',
                pickupDate: document.getElementById('pickupDate')?.value || '',
                wasteType: document.getElementById('wasteType')?.value || '',
                quantity: document.getElementById('quantity')?.value || '1',
                notes: document.getElementById('notes')?.value || ''
            };
            
            // Validate required fields
            if (!formData.name || !formData.phone || !formData.location || !formData.pickupDate) {
                alert('Please fill in all required fields: Name, Phone, Location, and Pickup Date.');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                return;
            }
            
            // Simulate API call
            setTimeout(() => {
                // Prepare success page parameters
                const queryParams = new URLSearchParams({
                    name: formData.name,
                    phone: formData.phone,
                    location: formData.location,
                    date: formData.pickupDate,
                    time: '10:00 AM',
                    service: formData.wasteType || 'E-Waste Pickup',
                    notes: formData.notes || ''
                });

                // Reset form
                wasteForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                // Redirect to success page
                window.location.href = `success.html?${queryParams.toString()}`;
            }, 1500);
        });
    }

    // 5. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 6. Scroll Animation for Elements
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        const windowHeight = window.innerHeight;
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementPosition < windowHeight - elementVisible) {
                element.classList.add('animated');
            }
        });
    };

    // 7. Initialize all functionality
    function init() {
        // Initialize statistics animation
        animateStats();
        
        // Initialize scroll animations
        window.addEventListener('load', animateOnScroll);
        window.addEventListener('scroll', animateOnScroll);
        
        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            .animate-on-scroll {
                opacity: 0;
                transform: translateY(20px);
                transition: opacity 0.6s ease, transform 0.6s ease;
            }
            .animate-on-scroll.animated {
                opacity: 1;
                transform: translateY(0);
            }
        `;
        document.head.appendChild(style);
    }

    // Start the application
    init();
});
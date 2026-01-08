document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');
    
    mobileToggle.addEventListener('click', () => {
        const isExpanded = navLinks.style.display === 'flex';
        
        if (isExpanded) {
            navLinks.style.display = '';
            mobileToggle.querySelector('i').classList.remove('fa-times');
            mobileToggle.querySelector('i').classList.add('fa-bars');
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'white';
            navLinks.style.padding = '1rem 0';
            navLinks.style.boxShadow = 'var(--shadow-lg)';
            navLinks.style.borderTop = '1px solid rgba(0,0,0,0.05)';
            
            // Re-style link items for mobile dropdown
            navItems.forEach(item => {
                item.style.display = 'block';
                item.style.padding = '0.75rem 2rem';
                if(item.classList.contains('btn')) {
                    item.style.margin = '0 2rem';
                    item.style.display = 'inline-flex';
                }
            });
            
            mobileToggle.querySelector('i').classList.remove('fa-bars');
            mobileToggle.querySelector('i').classList.add('fa-times');
        }
    });

    // Close mobile menu when clicking a link
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth < 768) {
                navLinks.style.display = '';
                mobileToggle.querySelector('i').classList.remove('fa-times');
                mobileToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    // Handle resize
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            navLinks.style.display = '';
            navLinks.style.flexDirection = '';
            navLinks.style.position = '';
            navLinks.style.boxShadow = '';
            navLinks.style.padding = '';
            
            navItems.forEach(item => {
                item.style.display = '';
                item.style.padding = '';
                item.style.margin = '';
            });
        }
    });

    // Smooth Scroll for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    document.querySelectorAll('.feature-card, .doctor-card, .section-title, .hero-content > div').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // Add the animation class style dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        .animate-fade-up {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Form Handling
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = bookingForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            // Loading state
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Booking...';
            btn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Booked Successfully!';
                btn.style.background = 'var(--success)';
                
                setTimeout(() => {
                    bookingForm.reset();
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    btn.style.background = '';
                    alert('Thank you! Your appointment has been booked. We will contact you shortly to confirm.');
                }, 2000);
            }, 1500);
        });
    }

    // Set minimum date to today for appointment
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    // Login Form Handling
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        // Demo accounts database
        const demoAccounts = {
            'doctor@cheiko.com': {
                password: 'doctor123',
                role: 'doctor',
                name: 'Dr. Mohamed Ali',
                specialty: 'Cardiologist'
            },
            'patient@cheiko.com': {
                password: 'patient123',
                role: 'patient',
                name: 'Ahmed Hassan',
                email: 'patient@cheiko.com'
            }
        };

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = loginForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            
            // Loading state
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
            btn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Check if credentials match demo accounts
                if (demoAccounts[email] && demoAccounts[email].password === password) {
                    const account = demoAccounts[email];
                    btn.innerHTML = '<i class="fas fa-check"></i> Success!';
                    btn.style.background = 'var(--success)';
                    
                    // Store user info in sessionStorage
                    sessionStorage.setItem('user', JSON.stringify({
                        email: email,
                        role: account.role,
                        name: account.name,
                        specialty: account.specialty || null
                    }));
                    
                    setTimeout(() => {
                        // Redirect based on role
                        if (account.role === 'doctor') {
                            window.location.href = 'dashboard-doctor.html';
                        } else if (account.role === 'patient') {
                            window.location.href = 'dashboard-patient.html';
                        }
                    }, 1000);
                } else {
                    btn.innerHTML = '<i class="fas fa-times"></i> Invalid Credentials';
                    btn.style.background = 'var(--error)';
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.disabled = false;
                        btn.style.background = '';
                        alert('Invalid email or password. Please try again or use one of the demo accounts.');
                    }, 2000);
                }
            }, 1500);
        });
    }
});

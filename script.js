// Initialize Lucide Icons
lucide.createIcons();

// Sticky Header
const header = document.querySelector('.glass-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Only animate once
        }
    });
};

const revealOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
            window.scrollTo({
                 top: offsetPosition,
                 behavior: "smooth"
            });
        }
    });
});

// Toast Notification Helper
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Icon based on type
    let iconSvg = '';
    if (type === 'success') {
        iconSvg = '<i data-lucide="check-circle"></i>';
    } else {
        iconSvg = '<i data-lucide="alert-circle"></i>';
    }

    toast.innerHTML = `
        <div class="toast-icon">${iconSvg}</div>
        <div class="toast-message">${message}</div>
    `;

    container.appendChild(toast);
    
    // Initialize lucide icons for the new element
    lucide.createIcons({
        root: toast
    });

    // Animate in
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // Auto remove after 4-5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300); // Wait for transition
    }, 4500);
}

// Form Submission handling
const form = document.getElementById('consultation-form');
if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('submit-btn');
        const originalText = btn.textContent;
        
        // Client-side validation is partially handled by HTML5 attributes.
        // We can add extra validation here if needed.
        const phone = form.querySelector('#c-phone').value;
        const phoneRegex = /^[0-9+\-\\s()]{7,20}$/;
        if (!phoneRegex.test(phone)) {
            showToast('Please enter a valid phone number', 'error');
            return;
        }

        btn.textContent = 'Submitting...';
        btn.style.opacity = '0.7';
        btn.disabled = true;

        const formData = {
            name: form.querySelector('#c-name').value,
            email: form.querySelector('#c-email').value,
            phone: form.querySelector('#c-phone').value,
            company: form.querySelector('#c-company').value,
            need: form.querySelector('#c-need').value,
            message: form.querySelector('#c-message').value,
        };
        
        console.log('[Frontend] API Request Sent:', formData);
        
        try {
            const response = await fetch('/api/consultation', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            console.log('[Frontend] Response Status:', response.status);

            if (response.ok) {
                const responseData = await response.json();
                console.log('[Frontend] Response Data:', responseData);
                showToast('Our Team will reach out to you', 'success');
                form.reset();
            } else {
                let errorData;
                try {
                    errorData = await response.json();
                } catch (parseError) {
                    const text = await response.text();
                    errorData = { errors: [{ msg: text || 'An error occurred' }] };
                }
                
                console.error('[Frontend] Backend Validation/Error:', errorData);
                let errMsg = 'Something went wrong. Please try again.';
                if (errorData.errors && errorData.errors.length > 0) {
                    errMsg = errorData.errors[0].msg;
                }
                showToast(errMsg, 'error');
            }
        } catch (error) {
            console.error('[Frontend] Form submission error (Network/CORS/Server down):', error);
            showToast('Something went wrong. Please check if the backend server is running.', 'error');
        } finally {
            btn.textContent = originalText;
            btn.style.opacity = '1';
            btn.disabled = false;
        }
    });
}

// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('show')) {
            navLinks.classList.remove('show');
        }
    });
});

// Scroll Spy for active highlighting
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${current}`) {
            a.classList.add('active');
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // ========== Mobile Navigation ==========
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', toggleMobileMenu);
    
    function toggleMobileMenu() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    }

    // ========== Smooth Scrolling ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', smoothScroll);
    });
    
    function smoothScroll(e) {
        e.preventDefault();
        
        if (this.classList.contains('nav-link')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
    }

    // ========== Skill Bar Animation ==========
    const skillBars = document.querySelectorAll('.skill-level');
    
    function animateSkillBars() {
        skillBars.forEach(bar => {
            const level = bar.parentElement.parentElement.getAttribute('data-level');
            if (isElementInViewport(bar)) {
                bar.style.width = level + '%';
            }
        });
    }
    
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars(); // Initialize on page load

    // ========== Sticky Navbar ==========
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        navbar.style.boxShadow = window.scrollY > 100 
            ? '0 2px 10px rgba(0, 0, 0, 0.1)'
            : 'none';
    });

    // ========== Contact Form Submission ==========
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    async function handleFormSubmit(e) {
        e.preventDefault();
        
        const form = this;
        const formData = new FormData(form);
        
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });
            
            if (response.ok) {
                showFormMessage('form-success', 'Message sent successfully!');
                form.reset();
            } else {
                throw new Error('Network response was not ok');
            }
        } catch (error) {
            console.error('Error:', error);
            showFormMessage('form-error', 'There was a problem sending your message. Please try again later.');
        }
    }
    
    function showFormMessage(id, message) {
        const messageEl = document.getElementById(id);
        messageEl.textContent = message;
        messageEl.style.display = 'block';
        
        setTimeout(() => {
            messageEl.style.display = 'none';
        }, 5000);
    }

    // ========== Project Modals ==========
    const projectCards = document.querySelectorAll('.project-card');
    const modal = createModal();
    
    projectCards.forEach(card => {
        const viewDetailsBtn = card.querySelector('.btn:not(.btn-secondary)');
        viewDetailsBtn.addEventListener('click', (e) => showProjectModal(e, card));
    });
    
    function createModal() {
        const modal = document.createElement('div');
        modal.className = 'project-modal';
        document.body.appendChild(modal);
        
        // Close modal when clicking outside
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
        
        return modal;
    }
    
    function showProjectModal(e, card) {
        e.preventDefault();
        
        const projectTitle = card.querySelector('h3').textContent;
        const projectDesc = card.querySelector('p').textContent;
        const projectTech = card.querySelector('.tech-used').innerHTML;
        const githubLink = card.querySelector('.btn-secondary')?.getAttribute('href') || '#';
        
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>${projectTitle}</h2>
                <p>${projectDesc}</p>
                <div class="modal-tech">${projectTech}</div>
                <div class="modal-links">
                    <a href="#" class="btn">Live Demo</a>
                    <a href="${githubLink}" class="btn-secondary" target="_blank">View Code <i class="fab fa-github"></i></a>
                </div>
            </div>
        `;
        
        modal.style.display = 'flex';
        
        // Close modal handler
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // ========== Add Modal Styles ==========
    addModalStyles();
    
    function addModalStyles() {
        const modalStyles = document.createElement('style');
        modalStyles.textContent = `
            .project-modal {
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                z-index: 2000;
                justify-content: center;
                align-items: center;
            }
            
            .modal-content {
                background: white;
                padding: 40px;
                border-radius: 10px;
                max-width: 600px;
                width: 90%;
                position: relative;
                box-shadow: 0 5px 25px rgba(0, 0, 0, 0.2);
                animation: fadeIn 0.3s ease-out;
            }
            
            .close-modal {
                position: absolute;
                top: 15px;
                right: 15px;
                font-size: 1.5rem;
                cursor: pointer;
                color: var(--text-light);
                transition: color 0.3s ease;
            }
            
            .close-modal:hover {
                color: var(--accent-color);
            }
            
            .modal-content h2 {
                margin-bottom: 20px;
                color: var(--secondary-color);
            }
            
            .modal-content p {
                margin-bottom: 20px;
                color: var(--text-light);
                line-height: 1.6;
            }
            
            .modal-tech {
                margin-bottom: 30px;
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
            }
            
            .modal-links {
                display: flex;
                gap: 15px;
            }
            
            @media (max-width: 576px) {
                .modal-content {
                    padding: 30px 20px;
                }
                
                .modal-links {
                    flex-direction: column;
                }
                
                .modal-links .btn-secondary {
                    margin-left: 0;
                    margin-top: 10px;
                }
            }
        `;
        document.head.appendChild(modalStyles);
    }
});
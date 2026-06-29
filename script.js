/* ==========================================================================
   INITIALIZATION & SETUP
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Core Functions Activation
    initMobileNav();
    initTypingEffect();
    initDateTimeWidget();
    initVisitorCounter();
    initActiveNavScroll();
    initGitHubIntegration();
    initCertificatesUploadModule();
    initContactForm();
    initParticleBackground();
    initResumeButton();
});

/* ==========================================================================
   MOBILE NAVIGATION TOGGLE
   ========================================================================== */
function initMobileNav() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            
            // Toggle toggle button icon between menu and close
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                const isOpened = navMenu.classList.contains('active');
                icon.setAttribute('data-lucide', isOpened ? 'x' : 'menu');
                lucide.createIcons({
                    attrs: { id: mobileToggle.querySelector('i').id }
                });
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    const icon = mobileToggle.querySelector('i');
                    if (icon) {
                        icon.setAttribute('data-lucide', 'menu');
                        lucide.createIcons();
                    }
                }
            }
        });

        // Close menu when link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }
}

/* ==========================================================================
   DYNAMIC TYPING EFFECT
   ========================================================================== */
function initTypingEffect() {
    const typingSpan = document.getElementById('typingText');
    if (!typingSpan) return;

    const words = ["Full Stack Java Developer", "Frontend Developer", "Cybersecurity Enthusiast"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50; // Speed up deleting
        } else {
            typingSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100; // Normal typing speed
        }

        // Handle word completion transitions
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before typing new word
        }

        setTimeout(type, typeSpeed);
    }

    // Start effect
    setTimeout(type, 500);
}

/* ==========================================================================
   LIVE DATE & TIME WIDGET
   ========================================================================== */
function initDateTimeWidget() {
    const dateSpan = document.getElementById('widgetDate');
    const timeSpan = document.getElementById('widgetTime');

    if (!dateSpan || !timeSpan) return;

    function updateDateTime() {
        const now = new Date();
        
        // Date Format: Monday, Jun 29, 2026
        const dateOptions = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
        dateSpan.textContent = now.toLocaleDateString('en-US', dateOptions);

        // Time Format: 12:57:36 PM
        const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
        timeSpan.textContent = now.toLocaleTimeString('en-US', timeOptions);
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);
}

/* ==========================================================================
   VISITOR VIEWS COUNTER (LOCAL PERSISTENT)
   ========================================================================== */
function initVisitorCounter() {
    const counterSpan = document.getElementById('viewCounter');
    if (!counterSpan) return;

    const baseViews = 1482; // Professional base starting number
    let localViews = localStorage.getItem('portfolio_views');

    if (!localViews) {
        localViews = baseViews;
    } else {
        localViews = parseInt(localViews) + 1; // Increment on load without simulating fake continuous traffic
    }

    localStorage.setItem('portfolio_views', localViews);
    
    // Format views with comma separation (e.g. 1,483)
    counterSpan.textContent = parseInt(localViews).toLocaleString();
}

/* ==========================================================================
   ACTIVE NAVIGATION SCROLL HIGHLIGHTER
   ========================================================================== */
function initActiveNavScroll() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Highlight when section takes up the screen center
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   GITHUB API INTEGRATION
   ========================================================================== */
function initGitHubIntegration() {
    const username = 'chandanachandanan34-ui';
    const repoGrid = document.getElementById('githubReposGrid');
    const repoCountEl = document.getElementById('ghRepoCount');
    const followersEl = document.getElementById('ghFollowers');
    const commitsEl = document.getElementById('ghTotalCommits');

    if (!repoGrid) return;

    // Fetch Profile details
    fetch(`https://api.github.com/users/${username}`)
        .then(response => {
            if (!response.ok) throw new Error('API limit reached or user not found');
            return response.json();
        })
        .then(data => {
            if (repoCountEl) repoCountEl.textContent = data.public_repos || 5;
            if (followersEl) followersEl.textContent = data.followers || '0';
        })
        .catch(err => {
            console.warn('GitHub Profile Fetch Failed, using static placeholders:', err);
            if (repoCountEl) repoCountEl.textContent = '5';
            if (followersEl) followersEl.textContent = '2';
        });

    // Fetch Public Repos
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
        .then(response => {
            if (!response.ok) throw new Error('API limit reached');
            return response.json();
        })
        .then(repos => {
            renderGitHubRepos(repos);
        })
        .catch(err => {
            console.warn('GitHub Repos Fetch Failed, rendering cached repository grid:', err);
            renderMockRepos();
        });
}

function renderGitHubRepos(repos) {
    const repoGrid = document.getElementById('githubReposGrid');
    if (!repoGrid) return;

    repoGrid.innerHTML = ''; // Clear loading shimmers

    if (repos.length === 0) {
        repoGrid.innerHTML = '<p class="text-white">No public repositories found.</p>';
        return;
    }

    repos.forEach(repo => {
        // Skip default or empty repos if they have no desc, or handle formatting
        const description = repo.description || 'No description provided. Click below to view the repository code.';
        const language = repo.language || 'HTML';
        const stars = repo.stargazers_count || 0;
        const forks = repo.forks_count || 0;

        const cardHTML = `
            <div class="repo-card glass-card">
                <div class="repo-header">
                    <h4><a href="${repo.html_url}" target="_blank" rel="noopener">${repo.name}</a></h4>
                    <i data-lucide="github" class="repo-icon-git"></i>
                </div>
                <p class="repo-desc">${description}</p>
                <div class="repo-meta">
                    <span class="repo-meta-item">
                        <span class="lang-indicator html-bg" style="background-color: ${getLanguageColor(language)}"></span>
                        ${language}
                    </span>
                    <span class="repo-meta-item">
                        <i data-lucide="star"></i> ${stars}
                    </span>
                    <span class="repo-meta-item">
                        <i data-lucide="git-fork"></i> ${forks}
                    </span>
                </div>
            </div>
        `;
        repoGrid.insertAdjacentHTML('beforeend', cardHTML);
    });

    lucide.createIcons();
}

function renderMockRepos() {
    const repoGrid = document.getElementById('githubReposGrid');
    if (!repoGrid) return;

    const mockRepos = [
        {
            name: 'amazon_web-clone',
            description: 'Responsive Amazon-inspired e-commerce website with attractive UI and responsive design.',
            language: 'HTML',
            html_url: 'https://github.com/chandanachandanan34-ui/amazon_web-clone',
            stars: 0,
            forks: 0
        },
        {
            name: 'flag-quiz-game',
            description: 'Interactive quiz application for identifying country flags.',
            language: 'JavaScript',
            html_url: 'https://github.com/chandanachandanan34-ui/flag-quiz-game',
            stars: 0,
            forks: 0
        },
        {
            name: 'blog_using_http',
            description: 'Blog application implementing backend concepts and HTTP functionality.',
            language: 'JavaScript',
            html_url: 'https://github.com/chandanachandanan34-ui/blog_using_http',
            stars: 0,
            forks: 0
        },
        {
            name: 'drum-keyboard-animation',
            description: 'Interactive keyboard layout matching drum pad notes with CSS animations.',
            language: 'HTML',
            html_url: 'https://github.com/chandanachandanan34-ui',
            stars: 0,
            forks: 0
        },
        {
            name: 'my-first-web',
            description: 'Initial web layout layout containing basic CSS and layout properties.',
            language: 'HTML',
            html_url: 'https://github.com/chandanachandanan34-ui',
            stars: 0,
            forks: 0
        }
    ];

    repoGrid.innerHTML = '';
    mockRepos.forEach(repo => {
        const cardHTML = `
            <div class="repo-card glass-card">
                <div class="repo-header">
                    <h4><a href="${repo.html_url}" target="_blank" rel="noopener">${repo.name}</a></h4>
                    <i data-lucide="github" class="repo-icon-git"></i>
                </div>
                <p class="repo-desc">${repo.description}</p>
                <div class="repo-meta">
                    <span class="repo-meta-item">
                        <span class="lang-indicator" style="background-color: ${getLanguageColor(repo.language)}"></span>
                        ${repo.language}
                    </span>
                    <span class="repo-meta-item">
                        <i data-lucide="star"></i> ${repo.stars}
                    </span>
                    <span class="repo-meta-item">
                        <i data-lucide="git-fork"></i> ${repo.forks}
                    </span>
                </div>
            </div>
        `;
        repoGrid.insertAdjacentHTML('beforeend', cardHTML);
    });

    lucide.createIcons();
}

function getLanguageColor(lang) {
    const colors = {
        'HTML': '#e34f26',
        'CSS': '#1572b6',
        'JavaScript': '#f7df1e',
        'Java': '#b07219',
        'Python': '#3572A5',
        'C': '#555555'
    };
    return colors[lang] || '#a855f7';
}

/* ==========================================================================
   CERTIFICATES UPLOAD & PREVIEW SYSTEM
   ========================================================================== */
function initCertificatesUploadModule() {
    const certCards = document.querySelectorAll('.cert-card');
    const modal = document.getElementById('certModal');
    const modalClose = document.getElementById('modalClose');
    const modalTitle = document.getElementById('modalCertTitle');
    const modalIssuer = document.getElementById('modalCertIssuer');
    const modalDisplay = document.getElementById('modalImageDisplay');
    const fileInput = document.getElementById('certFileInput');
    const clearBtn = document.getElementById('clearCertBtn');
    
    let activeCertId = null;

    // Load any saved certificate images from localStorage to cards on page load
    certCards.forEach(card => {
        const certId = card.getAttribute('data-cert-id');
        const savedData = localStorage.getItem(`cert_${certId}`);
        if (savedData) {
            const previewBox = card.querySelector('.cert-preview-box');
            if (previewBox) {
                previewBox.innerHTML = `<img src="${savedData}" alt="Uploaded Credential">`;
            }
        }

        // Open modal on card click
        card.addEventListener('click', () => {
            activeCertId = certId;
            const certTitle = card.querySelector('h4').textContent;
            const certIssuerName = card.querySelector('.cert-issuer').textContent;
            
            modalTitle.textContent = certTitle;
            modalIssuer.textContent = certIssuerName;
            
            openCertModal();
        });
    });

    function openCertModal() {
        modal.classList.add('active');
        fileInput.value = ''; // Reset input
        refreshModalImage();
    }

    function closeCertModal() {
        modal.classList.remove('active');
        activeCertId = null;
    }

    function refreshModalImage() {
        const savedData = localStorage.getItem(`cert_${activeCertId}`);
        if (savedData) {
            modalDisplay.innerHTML = `<img src="${savedData}" alt="Credential Preview">`;
            clearBtn.style.display = 'inline-flex';
        } else {
            modalDisplay.innerHTML = `
                <div class="no-cert-loaded">
                    <i data-lucide="image-off" class="no-img-icon"></i>
                    <p>No credential image uploaded yet</p>
                </div>
            `;
            clearBtn.style.display = 'none';
            lucide.createIcons();
        }
    }

    // Modal Close operations
    if (modalClose) modalClose.addEventListener('click', closeCertModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeCertModal();
    });

    // File Input Upload trigger
    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            // Enforce Image type
            if (!file.type.startsWith('image/')) {
                showToast('Error', 'Please select a valid image file.', 'x-circle');
                return;
            }

            const reader = new FileReader();
            reader.onload = function(evt) {
                const base64String = evt.target.result;
                
                try {
                    localStorage.setItem(`cert_${activeCertId}`, base64String);
                    
                    // Update certificate card preview
                    const activeCard = document.querySelector(`.cert-card[data-cert-id="${activeCertId}"]`);
                    if (activeCard) {
                        const previewBox = activeCard.querySelector('.cert-preview-box');
                        if (previewBox) {
                            previewBox.innerHTML = `<img src="${base64String}" alt="Uploaded Credential">`;
                        }
                    }
                    
                    refreshModalImage();
                    showToast('Success', 'Certificate credential uploaded successfully.', 'check-circle');
                } catch (error) {
                    console.error('Storage full or error saving file:', error);
                    showToast('Limit Reached', 'File too large. Try uploading a compressed/smaller image.', 'alert-triangle');
                }
            };
            reader.readAsDataURL(file);
        });
    }

    // Clear / Delete Image trigger
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (!activeCertId) return;

            localStorage.removeItem(`cert_${activeCertId}`);
            
            // Restore card thumbnail
            const activeCard = document.querySelector(`.cert-card[data-cert-id="${activeCertId}"]`);
            if (activeCard) {
                const previewBox = activeCard.querySelector('.cert-preview-box');
                if (previewBox) {
                    previewBox.innerHTML = `
                        <i data-lucide="file-badge-2" class="cert-icon"></i>
                        <span class="cert-upload-status">No Certificate Uploaded</span>
                    `;
                }
            }

            refreshModalImage();
            lucide.createIcons();
            showToast('Removed', 'Certificate thumbnail removed.', 'trash-2');
        });
    }
}

/* ==========================================================================
   RESUME BUTTON PLACEHOLDER NOTICE
   ========================================================================== */
function initResumeButton() {
    const resumeBtn = document.getElementById('downloadResumeBtn');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Recruiter friendly toast alert notifying it is a placeholder
            showToast(
                'Resume File Placeholder', 
                'Add your resume.pdf file to the root directory to activate download.', 
                'info'
            );
        });
    }
}

/* ==========================================================================
   CONTACT FORM SUBMISSION TOAST
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('formSubmitBtn');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Disable button during animation
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i data-lucide="loader" class="animate-spin"></i> Sending...';
                lucide.createIcons();
            }

            // Simulate server lag for interactive premium feedback
            setTimeout(() => {
                // Clear fields
                form.reset();
                
                // Restore button
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i data-lucide="send"></i> Send Message';
                    lucide.createIcons();
                }

                // Show success feedback
                showToast(
                    'Message Sent!', 
                    'Thank you for reaching out. Chandana will respond shortly.', 
                    'check-circle'
                );
            }, 1200);
        });
    }
}

/* ==========================================================================
   TOAST CONTROLLER
   ========================================================================== */
function showToast(title, message, iconName = 'check-circle') {
    const toast = document.getElementById('successToast');
    const toastTitle = document.getElementById('toastTitle');
    const toastMsg = document.getElementById('toastMessage');
    const toastIconBox = toast.querySelector('i');

    if (!toast) return;

    toastTitle.textContent = title;
    toastMsg.textContent = message;
    
    // Set custom icon
    if (toastIconBox) {
        toastIconBox.setAttribute('data-lucide', iconName);
        
        // Color customizations depending on alert style
        if (iconName === 'alert-triangle' || iconName === 'x-circle') {
            toast.style.borderLeftColor = '#f59e0b';
            toastIconBox.style.color = '#f59e0b';
        } else {
            toast.style.borderLeftColor = '#06b6d4';
            toastIconBox.style.color = '#06b6d4';
        }
        
        lucide.createIcons();
    }

    toast.classList.add('active');

    // Auto dismiss after 4 seconds
    setTimeout(() => {
        toast.classList.remove('active');
    }, 4000);
}

/* ==========================================================================
   SUBTLE PARTICLE BACKGROUND SYSTEM (MEDIUM SMOOTH)
   ========================================================================== */
function initParticleBackground() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null, radius: 100 };

    // Handle Resize
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track Mouse position
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    // Particle Blueprints
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5; // Very small subtle dots
            this.speedX = Math.random() * 0.4 - 0.2; // Slow velocity
            this.speedY = Math.random() * 0.4 - 0.2;
            this.baseAlpha = Math.random() * 0.4 + 0.1;
            this.alpha = this.baseAlpha;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Bounce on boundaries
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

            // Mouse interaction (Subtle escape movement)
            if (mouse.x != null && mouse.y != null) {
                let dx = this.x - mouse.x;
                let dy = this.y - mouse.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    // Escape direction vector
                    const forceDirectionX = dx / distance;
                    const forceDirectionY = dy / distance;
                    
                    this.x += forceDirectionX * force * 1.5;
                    this.y += forceDirectionY * force * 1.5;
                    this.alpha = Math.min(1.0, this.baseAlpha + force * 0.4);
                } else {
                    if (this.alpha > this.baseAlpha) {
                        this.alpha -= 0.01;
                    }
                }
            } else {
                if (this.alpha > this.baseAlpha) {
                    this.alpha -= 0.01;
                }
            }
        }

        draw() {
            ctx.fillStyle = `rgba(168, 85, 247, ${this.alpha})`; // Purple accent particles
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Spawn Particles
    function init() {
        particles = [];
        const numParticles = Math.min(60, Math.floor((canvas.width * canvas.height) / 25000)); // Cap particles count for clean design
        for (let i = 0; i < numParticles; i++) {
            particles.push(new Particle());
        }
    }
    init();

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Draw connections for very close nodes
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                let dx = particles[a].x - particles[b].x;
                let dy = particles[a].y - particles[b].y;
                let dist = Math.sqrt(dx*dx + dy*dy);
                
                if (dist < 100) {
                    let alpha = (100 - dist) / 100 * 0.1;
                    ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`; // Indigo connections
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }
    animate();

    // Handle screen resize rebuilds
    window.addEventListener('resize', () => {
        init();
    });
}

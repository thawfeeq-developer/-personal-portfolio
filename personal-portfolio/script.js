/* ==========================================================================
   PARTICLE BACKGROUND ENGINE
   ========================================================================== */
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particleCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: null, y: null, radius: 120 };
        this.maxParticles = 80;
        this.themeColor = '#6366f1';
        
        this.init();
        this.animate();
        this.setupEvents();
    }

    init() {
        this.resize();
        this.particles = [];
        const isMobile = window.innerWidth < 768;
        const count = isMobile ? this.maxParticles / 2 : this.maxParticles;

        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.4,
                speedY: (Math.random() - 0.5) * 0.4
            });
        }
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    setupEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.init();
        });

        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        window.addEventListener('mouseleave', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
    }

    updateColors() {
        const theme = document.documentElement.getAttribute('data-theme');
        this.themeColor = theme === 'light' ? '79, 70, 229' : '99, 102, 241';
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.updateColors();

        this.particles.forEach((p, idx) => {
            // Move particle
            p.x += p.speedX;
            p.y += p.speedY;

            // Boundary collision
            if (p.x < 0 || p.x > this.canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.speedY *= -1;

            // Draw particle
            this.ctx.fillStyle = `rgba(${this.themeColor}, 0.15)`;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();

            // Link connections
            for (let j = idx + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 110) {
                    const alpha = (1 - dist / 110) * 0.08;
                    this.ctx.strokeStyle = `rgba(${this.themeColor}, ${alpha})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            }

            // Mouse interaction
            if (this.mouse.x) {
                const dx = p.x - this.mouse.x;
                const dy = p.y - this.mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < this.mouse.radius) {
                    const force = (this.mouse.radius - dist) / this.mouse.radius;
                    // Connect lines to mouse
                    const alpha = force * 0.12;
                    this.ctx.strokeStyle = `rgba(${this.themeColor}, ${alpha})`;
                    this.ctx.lineWidth = 0.7;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(this.mouse.x, this.mouse.y);
                    this.ctx.stroke();
                }
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}

/* ==========================================================================
   TYPEWRITER SUBTITLE ENGINE
   ========================================================================== */
class Typewriter {
    constructor() {
        this.el = document.getElementById('typewriter');
        this.phrases = [
            'bespoke ERP architectures.',
            'multi-admin inventory controls.',
            'cross-platform mobile driver tools.',
            'cheque treasury ledgers.',
            'custom corporate workflows.'
        ];
        this.phraseIdx = 0;
        this.charIdx = 0;
        this.isDeleting = false;
        
        if (this.el) this.type();
    }

    type() {
        const currentPhrase = this.phrases[this.phraseIdx];
        
        if (this.isDeleting) {
            this.el.textContent = currentPhrase.substring(0, this.charIdx - 1);
            this.charIdx--;
        } else {
            this.el.textContent = currentPhrase.substring(0, this.charIdx + 1);
            this.charIdx++;
        }

        let speed = 100;
        if (this.isDeleting) speed /= 2;

        if (!this.isDeleting && this.charIdx === currentPhrase.length) {
            speed = 2200; // Pause at end of text
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIdx === 0) {
            this.isDeleting = false;
            this.phraseIdx = (this.phraseIdx + 1) % this.phrases.length;
            speed = 400; // Pause before typing new phrase
        }

        setTimeout(() => this.type(), speed);
    }
}

/* ==========================================================================
   CUSTOM CURSOR SYSTEM
   ========================================================================== */
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.custom-cursor-dot');
    
    if (!cursor || !cursorDot) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Dot immediately follows the mouse cursor
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    // Outer trailing ring with physics lag
    function renderCursor() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        
        cursorX += dx * 0.15;
        cursorY += dy * 0.15;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(renderCursor);
    }
    renderCursor();

    // Trigger hovering effect on specific interactive links
    const clickables = document.querySelectorAll('a, button, input, select, textarea, .filter-btn');
    clickables.forEach(item => {
        item.addEventListener('mouseenter', () => {
            cursor.classList.add('hovered');
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });
        item.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovered');
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
}

/* ==========================================================================
   PROJECTS FILTER SYSTEM
   ========================================================================== */
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active filter button style
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px) scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 350);
                }
            });
        });
    });
}

/* ==========================================================================
   3D CARD TILT INTERACTIVE EFFECT
   ========================================================================== */
function initCardTilt() {
    const cards = document.querySelectorAll('.project-card');
    
    // Only enable tilt on larger desktop screens
    if (window.innerWidth < 1024) return;

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate inside the card
            const y = e.clientY - rect.top;  // y coordinate inside the card
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate tilt angle (+/- 10 degrees)
            const rotateX = ((centerY - y) / centerY) * 8;
            const rotateY = ((x - centerX) / centerX) * 8;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

/* ==========================================================================
   PROJECT CAROUSEL NAV CONTROLLER
   ========================================================================== */
function initCarousels() {
    const containers = document.querySelectorAll('.carousel-container');

    containers.forEach(container => {
        const track = container.querySelector('.carousel-track');
        const slides = container.querySelectorAll('.project-img');
        const prevBtn = container.querySelector('.carousel-arrow.prev');
        const nextBtn = container.querySelector('.carousel-arrow.next');
        const dots = container.querySelectorAll('.carousel-indicators .dot');
        const slideCount = slides.length;
        
        let currentIndex = 0;

        // Skip setup if no slides exist
        if (slideCount === 0) return;

        function updateCarousel() {
            // Translate the track horizontally
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            // Update active dot classes
            dots.forEach((dot, index) => {
                if (index === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent card clicks
            currentIndex = (currentIndex + 1) % slideCount;
            updateCarousel();
        });

        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent card clicks
            currentIndex = (currentIndex - 1 + slideCount) % slideCount;
            updateCarousel();
        });

        // Click on specific indicator dots to jump to slide
        dots.forEach((dot, index) => {
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                currentIndex = index;
                updateCarousel();
            });
        });
    });
}

/* ==========================================================================
   THEME SWITCHING UTILITY
   ========================================================================== */
function initThemeToggle() {
    const toggleBtn = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;

    // Check for saved local preference or system defaults
    const currentTheme = localStorage.getItem('theme') || 'light';
    htmlEl.setAttribute('data-theme', currentTheme);
    updateToggleIcon(toggleBtn, currentTheme);

    toggleBtn.addEventListener('click', () => {
        const activeTheme = htmlEl.getAttribute('data-theme');
        const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
        
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateToggleIcon(toggleBtn, newTheme);
    });
}

function updateToggleIcon(btn, theme) {
    const icon = btn.querySelector('i');
    if (theme === 'light') {
        icon.className = 'fa-solid fa-sun';
        btn.style.color = '#e67e22'; // Sun gold color
    } else {
        icon.className = 'fa-solid fa-moon';
        btn.style.color = ''; // Reset to text primary
    }
}

/* ==========================================================================
   MOBILE MENU DRAWER & NAVIGATION
   ========================================================================== */
function initMobileNavigation() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const drawerLinks = document.querySelectorAll('.mobile-nav-link');

    if (!menuBtn || !mobileDrawer) return;

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('open');
        mobileDrawer.classList.toggle('open');
    });

    // Close drawer when clicking any link
    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('open');
            mobileDrawer.classList.remove('open');
        });
    });
}

/* ==========================================================================
   STATISTICS ROLL ANIMATION
   ========================================================================== */
function initStatsAnimation() {
    const statsSection = document.querySelector('.quick-stats');
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (!statsSection || statNumbers.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    const duration = 2000; // Animation running time in ms
                    const step = Math.ceil(target / (duration / 16)); // Target approx 60 FPS
                    
                    let currentVal = 0;
                    const counterInterval = setInterval(() => {
                        currentVal += step;
                        if (currentVal >= target) {
                            stat.textContent = target.toLocaleString();
                            clearInterval(counterInterval);
                        } else {
                            stat.textContent = currentVal.toLocaleString();
                        }
                    }, 16);
                });
                observer.unobserve(statsSection);
            }
        });
    }, { threshold: 0.25 });

    observer.observe(statsSection);
}

/* ==========================================================================
   CONTACT FORM SUBMISSION FEEDBACK
   ========================================================================== */
async function handleFormSubmit() {
    const form = document.getElementById('portfolioContactForm');
    const successBox = document.getElementById('formSuccess');
    
    if (!form || !successBox) return;

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    const submitBtn = form.querySelector('.btn-submit');
    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;

    const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
            <h2 style="color: #4f46e5; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px; margin-top: 0;">New Inquiry from Ecosystem.Dev</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p style="margin-bottom: 5px;"><strong>Message:</strong></p>
            <div style="background-color: #f8fafc; padding: 15px; border-radius: 6px; border: 1px solid #e2e8f0; white-space: pre-wrap;">${message}</div>
        </div>
    `;

    try {
        const response = await fetch('https://ahapurchase.com/ahalafoo/api/portfolio-contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, subject, message })
        });

        const data = await response.json();
        
        if (data.success) {
            // Transition elements
            form.style.opacity = '0';
            setTimeout(() => {
                form.classList.add('hidden');
                successBox.classList.remove('hidden');
                successBox.style.opacity = '0';
                setTimeout(() => {
                    successBox.style.opacity = '1';
                }, 50);
            }, 300);
        } else {
            alert('Failed to transmit inquiry: ' + (data.message || 'Unknown error'));
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
        }
    } catch (error) {
        console.error('Submission error:', error);
        alert('Ecosystem Connection Error. Please verify server status.');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
    }
}

/* ==========================================================================
   INTERACTIVE CONSOLE CONTROLLER
   ========================================================================== */
function initInteractiveConsole() {
    const input = document.getElementById('consoleInput');
    const history = document.getElementById('consoleHistory');
    
    if (!input || !history) return;

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = input.value.trim().toLowerCase();
            if (!command) return;

            // Log command in terminal history
            const cmdLine = document.createElement('div');
            cmdLine.className = 'console-line';
            cmdLine.innerHTML = `<span class="c-accent">$</span> ${input.value}`;
            history.appendChild(cmdLine);

            input.value = '';

            // Handle commands
            let response = '';
            if (command === 'help') {
                response = `Available commands:<br>
                - <span class="c-accent">status</span>: Display system architecture status.<br>
                - <span class="c-accent">mesh</span>: View interconnected network nodes flow.<br>
                - <span class="c-accent">fraud-check</span>: Run simulated AI odometer anomaly scans.<br>
                - <span class="c-accent">logs</span>: Stream real-time ecosystem message logs.<br>
                - <span class="c-accent">clear</span>: Clear terminal console history.`;
            } else if (command === 'status') {
                response = `> System Cluster: <span class="c-success">ONLINE</span><br>
                > Deploy Scope: React Native, Electron Shells, Responsive Cloud Web<br>
                > Active DB: MongoDB Cluster connected (latency: 12ms)<br>
                > Engine Version: Ecosystem-Core v2.6.4`;
            } else if (command === 'mesh') {
                response = `> Operational Data Flow Hierarchy:<br>
                [Stock System] ➔ [Cheque Tracker] ➔ [Garage ERP] ➔ [Ahala App] ➔ [Attendance Sheet]`;
            } else if (command === 'fraud-check') {
                response = `> Checking driver coordinate logs against fuel logs...<br>
                > Running deviation calculations...<br>
                > <span class="c-success">SCAN COMPLETE:</span> 1 route anomaly detected.<br>
                > Alert notification email successfully sent to Administrator.`;
            } else if (command === 'logs') {
                response = `> Streaming active network logs:<br>
                [17:31:02] StockProxyBridge: cleared MRN-902 invoice (42K)<br>
                [17:31:04] invoiceController: approved LPO-8042 payout<br>
                [17:31:07] BackgroundLocation: GPS sync DRV-102 odometer verified<br>
                [17:31:11] BiometricGate: Shift completed for EMP-409`;
            } else if (command === 'clear') {
                history.innerHTML = '';
                return;
            } else {
                response = `Command not found: '${command}'. Type <span class="c-accent">help</span> for a list of commands.`;
            }

            // Print response
            const respLine = document.createElement('div');
            respLine.className = 'console-line';
            respLine.style.opacity = '0.85';
            respLine.innerHTML = response;
            history.appendChild(respLine);

            // Auto scroll to bottom
            history.scrollTop = history.scrollHeight;
        }
    });
}

/* ==========================================================================
   INITIALIZE ALL MODULES
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Start background nodes
    new ParticleSystem();
    
    // Start typewriter logo subtitle
    new Typewriter();
    
    // Setup cursors, theme switcher, navs, and animations
    initCustomCursor();
    initThemeToggle();
    initMobileNavigation();
    initStatsAnimation();
    initProjectFilter();
    initCardTilt();
    
    // Start interactive sliding carousels
    initCarousels();
    
    // Activate terminal input shell
    initInteractiveConsole();
});

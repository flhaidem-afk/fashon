// script.js
class MaisonElegance {
    constructor() {
        this.bag = [];
        this.wishlist = new Set();
        this.scrollPosition = 0;
        this.init();
    }

    init() {
        this.setupLoading();
        this.setupCursor();
        this.setupHeader();
        this.setupMenu();
        this.setupSearch();
        this.setupParallax();
        this.setupScrollAnimations();
        this.setupArrivalsScroll();
        this.setupNewsletter();
        this.setupImageLoading();
    }

    setupLoading() {
        const progress = document.getElementById('loadingProgress');
        const percent = document.getElementById('loadingPercent');
        let loadProgress = 0;

        const interval = setInterval(() => {
            loadProgress += Math.random() * 15;
            if (loadProgress >= 100) {
                loadProgress = 100;
                clearInterval(interval);
                setTimeout(() => {
                    document.getElementById('loadingScreen').classList.add('hidden');
                }, 500);
            }
            progress.style.width = loadProgress + '%';
            percent.textContent = Math.floor(loadProgress) + '%';
        }, 150);

        // Preload hero image
        const heroImg = new Image();
        heroImg.onload = () => {
            document.getElementById('heroImage').classList.add('loaded');
        };
        heroImg.src = document.getElementById('heroImage').src;
    }

    setupCursor() {
        // Skip on touch devices
        if (window.matchMedia('(pointer: coarse)').matches) return;

        const cursor = document.getElementById('cursor');
        const follower = document.getElementById('cursorFollower');
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animate = () => {
            cursorX += (mouseX - cursorX) * 0.2;
            cursorY += (mouseY - cursorY) * 0.2;
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;

            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            follower.style.left = followerX + 'px';
            follower.style.top = followerY + 'px';

            requestAnimationFrame(animate);
        };
        animate();

        // Hover effects
        document.querySelectorAll('[data-cursor="hover"]').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                follower.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                follower.classList.remove('hover');
            });
        });
    }

    setupHeader() {
        const header = document.getElementById('siteHeader');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.scrollY;
            
            if (currentScroll > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        });
    }

    setupMenu() {
        const trigger = document.getElementById('menuTrigger');
        const menu = document.getElementById('fullscreenMenu');
        const links = menu.querySelectorAll('.menu-link');

        trigger.addEventListener('click', () => {
            trigger.classList.toggle('active');
            menu.classList.toggle('open');
            document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                trigger.classList.remove('active');
                menu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    setupSearch() {
        const trigger = document.getElementById('searchTrigger');
        const overlay = document.getElementById('searchOverlay');
        const close = document.getElementById('searchClose');
        const input = document.getElementById('searchInput');

        trigger.addEventListener('click', () => {
            overlay.classList.add('open');
            setTimeout(() => input.focus(), 400);
        });

        const closeSearch = () => {
            overlay.classList.remove('open');
            input.value = '';
        };

        close.addEventListener('click', closeSearch);
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeSearch();
        });
    }

    setupParallax() {
        const heroImage = document.getElementById('heroImage');
        const titleLines = document.querySelectorAll('.title-line');

        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const heroHeight = document.querySelector('.hero-section').offsetHeight;

            if (scrollY < heroHeight) {
                // Hero image parallax
                heroImage.style.transform = `translateY(${scrollY * 0.3}px) scale(1)`;

                // Title lines parallax
                titleLines.forEach(line => {
                    const speed = parseFloat(line.dataset.parallax) || 0.3;
                    line.style.transform = `translateY(${scrollY * speed}px)`;
                });
            }
        });
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Special handling for image reveals
                    if (entry.target.classList.contains('collection-image-reveal')) {
                        entry.target.style.transform = 'scaleX(0)';
                    }
                    if (entry.target.classList.contains('atelier-image-mask')) {
                        entry.target.style.transform = 'scaleY(0)';
                    }
                }
            });
        }, observerOptions);

        // Observe image reveals
        document.querySelectorAll('.collection-image-reveal, .atelier-image-mask').forEach(el => {
            observer.observe(el);
        });

        // Observe collection cards
        document.querySelectorAll('.collection-card, .arrival-item, .journal-item, .journal-featured').forEach((el, i) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px)';
            el.style.transition = `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`;
            
            const cardObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        cardObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            
            cardObserver.observe(el);
        });

        // Observe strip items
        document.querySelectorAll('.strip-item').forEach((el, i) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `all 0.6s ease ${i * 0.2}s`;
            
            const stripObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        stripObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            
            stripObserver.observe(el);
        });
    }

    setupArrivalsScroll() {
        const track = document.getElementById('arrivalsTrack');
        const prev = document.getElementById('arrivalsPrev');
        const next = document.getElementById('arrivalsNext');

        prev.addEventListener('click', () => {
            track.scrollBy({ left: -340, behavior: 'smooth' });
        });

        next.addEventListener('click', () => {
            track.scrollBy({ left: 340, behavior: 'smooth' });
        });
    }

    setupNewsletter() {
        const form = document.getElementById('newsletterForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.showToast('Welcome to The List');
                form.reset();
            });
        }
    }

    setupImageLoading() {
        document.querySelectorAll('img').forEach(img => {
            if (img.complete) return;
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.6s ease';
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
        });
    }

    addToBag(btn) {
        const item = btn.closest('.arrival-item');
        const name = item.querySelector('h4').textContent;
        const price = item.querySelector('.arrival-price').textContent;
        const meta = item.querySelector('.arrival-meta').textContent;
        const image = item.querySelector('img').src;

        this.bag.push({ name, price, meta, image, qty: 1 });
        this.updateBag();
        this.showToast(`${name} added to your selection`);
    }

    removeFromBag(index) {
        this.bag.splice(index, 1);
        this.updateBag();
    }

    updateBag() {
        const count = document.getElementById('bagCount');
        const items = document.getElementById('bagItems');
        const footer = document.getElementById('bagFooter');
        const subtotal = document.getElementById('bagSubtotal');

        const totalItems = this.bag.reduce((sum, item) => sum + item.qty, 0);
        const totalPrice = this.bag.reduce((sum, item) => {
            return sum + parseInt(item.price.replace(/[^0-9]/g, ''));
        }, 0);

        count.textContent = totalItems;
        count.classList.toggle('show', totalItems > 0);

        if (this.bag.length === 0) {
            items.innerHTML = `
                <div class="bag-empty">
                    <p>Your selection is empty</p>
                    <span>Discover our latest arrivals</span>
                </div>
            `;
            footer.style.display = 'none';
        } else {
            items.innerHTML = this.bag.map((item, i) => `
                <div class="bag-item">
                    <img src="${item.image}" alt="${item.name}" class="bag-item-image">
                    <div class="bag-item-details">
                        <div class="bag-item-name">${item.name}</div>
                        <div class="bag-item-meta">${item.meta}</div>
                        <div class="bag-item-price">${item.price}</div>
                        <button class="bag-item-remove" onclick="window.maison.removeFromBag(${i})">Remove</button>
                    </div>
                </div>
            `).join('');
            footer.style.display = 'block';
            subtotal.textContent = '$' + totalPrice;
        }
    }

    toggleWishlist(btn) {
        btn.classList.toggle('active');
        const count = document.getElementById('wishlistCount');
        const isActive = btn.classList.contains('active');
        
        if (isActive) {
            this.wishlist.add(btn);
            count.textContent = this.wishlist.size;
            count.classList.add('show');
            this.showToast('Saved to your wishlist');
        } else {
            this.wishlist.delete(btn);
            count.textContent = this.wishlist.size;
            if (this.wishlist.size === 0) count.classList.remove('show');
            this.showToast('Removed from wishlist');
        }
    }

    showToast(message) {
        const toast = document.getElementById('toast');
        const msg = document.getElementById('toastMessage');
        
        msg.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Global functions
function toggleBag() {
    const sidebar = document.getElementById('bagSidebar');
    const overlay = document.getElementById('bagOverlay');
    
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
    document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
}

function addToBag(btn) {
    window.maison.addToBag(btn);
}

function toggleWishlist(btn) {
    window.maison.toggleWishlist(btn);
}

function removeFromBag(index) {
    window.maison.removeFromBag(index);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    window.maison = new MaisonElegance();
    
    // Bag trigger
    document.getElementById('bagTrigger').addEventListener('click', toggleBag);
    document.getElementById('bagClose').addEventListener('click', toggleBag);

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
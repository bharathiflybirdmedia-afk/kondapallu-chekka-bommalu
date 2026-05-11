// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('[data-reveal]').forEach((el) => {
    observer.observe(el);
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.style.padding = '10px 0';
        header.style.background = 'rgba(253, 252, 251, 0.95)';
    } else {
        header.style.padding = '20px 0';
        header.style.background = 'rgba(253, 252, 251, 0.9)';
    }
});

// Add styles for active mobile menu (injected via JS to keep CSS clean if needed, but better in CSS)
// Let's add a small CSS block for the mobile menu state
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-links.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 80px;
            left: 0;
            width: 100%;
            background: white;
            padding: 2rem;
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
            gap: 1.5rem;
            z-index: 999;
        }
        .menu-toggle.active .bar:nth-child(2) {
            opacity: 0;
        }
        .menu-toggle.active .bar:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
        }
        .menu-toggle.active .bar:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
        }
        .bar {
            display: block;
            width: 25px;
            height: 3px;
            margin: 5px auto;
            background: var(--wood-brown);
            transition: var(--transition);
        }
    }
`;
document.head.appendChild(style);

// Order Modal Logic
const orderBtns = document.querySelectorAll('.order-btn');
const modal = document.getElementById('orderModal');
const closeBtn = document.querySelector('.close-btn');
const orderForm = document.getElementById('orderForm');

const modalToyName = document.getElementById('modalToyName');
const modalToyPrice = document.getElementById('modalToyPrice');
const toyNameInput = document.getElementById('toyNameInput');
const toyPriceInput = document.getElementById('toyPriceInput');

orderBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const toy = btn.getAttribute('data-toy');
        const price = btn.getAttribute('data-price');
        
        modalToyName.textContent = `Product: ${toy}`;
        modalToyPrice.textContent = `Price: ${price}`;
        toyNameInput.value = toy;
        toyPriceInput.value = price;
        
        modal.classList.add('show');
    });
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
    }
});

orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('customerName').value;
    const location = document.getElementById('customerLocation').value;
    const phone = document.getElementById('customerPhone').value;
    const toy = toyNameInput.value;
    const price = toyPriceInput.value;
    
    const message = `Hello, I want to order:\n*Product:* ${toy}\n*Price:* ${price}\n\n*My Details:*\nName: ${name}\nLocation: ${location}\nPhone: ${phone}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/916305555019?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    modal.classList.remove('show');
    orderForm.reset();
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '70px';
    navLinks.style.right = '30px';
    navLinks.style.background = '#000';
    navLinks.style.padding = '20px';
    navLinks.style.border = '1px solid #c9a84c';
});

// Reservation Form
function submitReservation() {
    const name = document.getElementById('res-name').value;
    const email = document.getElementById('res-email').value;
    const phone = document.getElementById('res-phone').value;
    const date = document.getElementById('res-date').value;

    if (!name || !email || !phone || !date) {
        alert('⚠️ Please fill all required fields!');
        return;
    }

    alert(`✅ Reservation confirmed for ${name}! We will contact you at ${email}`);
}

// Contact Form
function submitContact() {
    const name = document.getElementById('con-name').value;
    const email = document.getElementById('con-email').value;
    const message = document.getElementById('con-message').value;

    if (!name || !email || !message) {
        alert('⚠️ Please fill all fields!');
        return;
    }

    alert(`✅ Message sent! We will reply to ${email} soon.`);
}

// Scroll Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

document.querySelectorAll('.menu-card, .stat, .info-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});
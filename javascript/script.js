let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;
    sections.forEach(sec => {
        let sectionTop = sec.offsetTop - 150;
        let sectionHeight = sec.offsetHeight;
        let sectionId = sec.getAttribute('id');
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
});

    const scrollTopBtn = document.getElementById('scrollTopBtn');
window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
};
scrollTopBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.onclick = function() {
    navbar.classList.toggle('active');
};

document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.navbar').classList.remove('active');
    });
});

const phrases = [
    "UI/UX Specialist",
    "Web Developer",
    "Brand Creator",
    "Creative Thinker"
];
let current = 0;
const changingText = document.getElementById('changing-text');
if (changingText) {
    setInterval(() => {
        changingText.classList.add('fade');
        setTimeout(() => {
            current = (current + 1) % phrases.length;
            changingText.textContent = phrases[current];
            changingText.classList.remove('fade');
        }, 500); // نفس مدة transition في CSS
    }, 3000);
}

document.addEventListener('mousemove', function(e) {
    const cursor = document.getElementById('custom-cursor');

document.addEventListener('mousemove', function(e) {
    if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }
});

// تأثير عند الضغط
document.addEventListener('mousedown', () => {
    if (cursor) cursor.classList.add('active');
});
document.addEventListener('mouseup', () => {
    if (cursor) cursor.classList.remove('active');
});

// تأثير عند المرور فوق الروابط
document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (cursor) cursor.classList.add('link-hover');
    });
    el.addEventListener('mouseleave', () => {
        if (cursor) cursor.classList.remove('link-hover');
    });
});
});

window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 0) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
});
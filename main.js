
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let fromTop = window.scrollY + 70;
    navLinks.forEach(link => {
        let section = document.querySelector(link.getAttribute('href'));
        if (section && section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
});

window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.animate-fade-in, .animate-pop-in, .animate-slide-up').forEach(el => {
        el.style.visibility = 'visible';
    });

    const projects = [
        {
            title: "Personal Portfolio Website",
            desc: "A responsive and animated portfolio built with HTML, CSS, and JavaScript.",
            link: "#"
        },
        {
            title: "Weather App",
            desc: "A weather forecast app using JavaScript and OpenWeatherMap API.",
            link: "#"
        },
        {
            title: "Student Management System",
            desc: "A C++ project for managing student records and grades.",
            link: "#"
        }
    ];
    const list = document.getElementById('projects-list');
    projects.forEach(p => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `<div class="project-title">${p.title}</div>
            <div class="project-desc">${p.desc}</div>
            <a class="project-link" href="${p.link}" target="_blank">View Project</a>`;
        list.appendChild(card);
    });
});

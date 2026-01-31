document.addEventListener('DOMContentLoaded', () => {

    // Theme Toggle Logic
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = themeBtn.querySelector('i');

    // Check for saved theme preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
        themeIcon.className = 'bx bx-moon';
    } else {
        document.body.removeAttribute('data-theme');
        themeIcon.className = 'bx bx-sun';
    }

    themeBtn.addEventListener('click', () => {
        const isLight = document.body.getAttribute('data-theme') === 'light';

        if (isLight) {
            document.body.removeAttribute('data-theme');
            themeIcon.className = 'bx bx-sun';
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.setAttribute('data-theme', 'light');
            themeIcon.className = 'bx bx-moon';
            localStorage.setItem('theme', 'light');
        }
    });

    // Project Data
    // Replace the 'url' with your actual deployed project URLs.
    const projects = [
        {
            title: "My Portfolio",
            description: "A vibrant showcase of my projects and skills.",
            url: "https://sashank-portfolio.onrender.com"
        },
        {
            title: "AI Avatar",
            description: "Create fun AI-generated avatars with custom styles.",
            url: "https://ai-avatar-1-gu6a.onrender.com"
        },
        {
            title: "Portfolio + AI Chatbot",
            description: "My portfolio enhanced with an intelligent AI assistant.",
            url: "https://ai-chatbot-and-portfolio.onrender.com"
        },
        {
            title: "AI Math Master",
            description: "Test your skills with AI-generated math challenges.",
            url: "https://sashanks-math-ai-quiz-app.onrender.com"
        },
        {
            title: "AI Science Experiments",
            description: "Simulate and explore science experiments virtually.",
            url: "https://sci-lab-sim-1.onrender.com"
        },
        {
            title: "AI Physics Calculator",
            description: "Instantly solve complex physics formulas.",
            url: "https://sashanks-physics-formula-calculator-cava.onrender.com"
        },
        {
            title: "AI English Tutor",
            description: "Master English with personalized AI lessons.",
            url: "https://ai-english-tutor-2.onrender.com/"
        },
        {
            title: "Artify",
            description: "Unleash creativity with AI-powered art generation.",
            url: "https://artify-xzpy.onrender.com"
        },
        {
            title: "AI Tic-Tac-Toe",
            description: "Challenge an unbeatable AI in a classic game.",
            url: "https://ai-tic-tac-toe-hcjj.onrender.com"
        },
        {
            title: "Chem Genius",
            description: "The ultimate chemistry companion and periodic table.",
            url: "https://chemistry-app-srx8.onrender.com"
        }
    ];

    const projectsGrid = document.getElementById('projects-grid');

    // Render Projects
    projects.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = 'project-card fade-up';
        card.style.animationDelay = `${index * 0.15}s`;

        // If URL is about:blank, display a placeholder message in the iframe
        const src = project.url === 'about:blank' ? '' : `src="${project.url}"`;

        card.innerHTML = `
            <div class="iframe-container">
                <iframe ${src} title="${project.title} Preview" loading="lazy"></iframe>
            </div>
            <div class="card-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="card-actions">
                    <a href="${project.url}" target="_blank" class="preview-btn">
                        Preview / Open Full Project <i class='bx bx-link-external'></i>
                    </a>
                </div>
            </div>
        `;

        projectsGrid.appendChild(card);
    });

    // 3D Tilt Effect on Cards
    const cards = document.querySelectorAll('.project-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -5; // Max rotation deg
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });
});

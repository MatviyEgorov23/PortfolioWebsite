// JavaScript source code
const content = document.getElementById("content");
const links = document.querySelectorAll("nav a");

const pages = {
    home: `
    <section class="home">
        <div class="home-img">
            <img src="main-photo.jpg" alt="Profile photo">
        </div>

        <div class="home-content">
            <h1>Hi, It's <span>Matviy</span></h1>
            <h3 class="typing-text">I'm a <span>Web Developer</span></h3>

            <p>
                I am a 3rd-year Software Engineering student. 
                I develop modern web applications and love clean UI.
            </p>

            <div class="social-icons">
                <a href="#"><i class="fa-brands fa-linkedin"></i></a>
                <a href="#"><i class="fa-brands fa-github"></i></a>
                <a href="#"><i class="fa-brands fa-x-twitter"></i></a>
                <a href="#"><i class="fa-brands fa-instagram"></i></a>
            </div>

            <a href="#" class="btn">Hire me</a>
        </div>
    </section>
`,


    services: `
        <h2>Services</h2>
        <p>Web development, landing pages, UI/UX design, SPA websites.</p>
    `,

    skills: `
        <h2>Skills</h2>
        <p>HTML, CSS, JavaScript, C#, SQL, Git, Responsive Design.</p>
    `,

    education: `
        <h2>Education</h2>
        <p>University student, Software Engineering program.</p>
    `,

    experience: `
        <h2>Experience</h2>
        <p>1+ year of web development practice and academic projects.</p>
    `,

    contact: `
        <h2>Contact</h2>
        <p>Email: matviy.egorov@gmail.com</p>
    `
};

function loadPage(page) {
    content.innerHTML = pages[page];

    links.forEach(l => l.classList.remove("active"));
    document.querySelector(`[data-page="${page}"]`).classList.add("active");
}

links.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        loadPage(link.dataset.page);
    });
});


loadPage("home");

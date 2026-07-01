// Initialize AOS animations
AOS.init({ duration: 800, once: true });

// =============================================
// SECTION NAVIGATION - SHOW/HIDE SECTIONS
// =============================================

// Get all nav links and sections
const navLinksAll = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');

// Function to show a specific section
function showSection(sectionId) {
    // Hide all sections
    sections.forEach(section => {
        section.classList.remove('section-active');
        section.classList.add('section-hidden');
    });
    
    // Show the selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('section-hidden');
        targetSection.classList.add('section-active');
        
        // Re-trigger AOS animations
        if (typeof AOS !== 'undefined') {
            setTimeout(() => {
                AOS.refresh();
            }, 100);
        }
    }
    
    // Update active nav link
    navLinksAll.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionId) {
            link.classList.add('active');
        }
    });
    
    // Close mobile menu
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.classList.remove('active');
    }
    
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add click event to all nav links
navLinksAll.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const sectionId = this.dataset.section;
        if (sectionId) {
            showSection(sectionId);
        }
    });
});

// Handle "Hire Me" button click (opens contact section)
document.querySelectorAll('[data-section="contact"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        showSection('contact');
    });
});

// =============================================
// MOBILE MENU TOGGLE
// =============================================

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    if (navLinks && navLinks.classList.contains('active')) {
        if (!e.target.closest('.nav-container')) {
            navLinks.classList.remove('active');
        }
    }
});

// =============================================
// YOUR DATA
// =============================================

// Projects Data
const projectsData = [
    { 
        title: 'Safety Auto Brake System using MEMS Sensor', 
        description: 'Presented at K.L.N College National Symposium. Intelligent braking system using MEMS technology.',
        image: 'Projects/SABS.png'
    },
    { 
        title: 'Human Following Robot', 
        description: 'Presented at National Level Symposium, Mepco Schlenk Engineering College (2024)',
        image: 'Projects/HFR.png'
    },
    { 
        title: 'Enhanced Driver Safety using Integrated & Ultrasonic Sensor', 
        description: 'Academic Mini Project for accident prevention using sensor fusion',
        image: 'Projects/Alarm.png'
    },
    { 
        title: 'Machine Learning Based Enhanced Vehicle Detection', 
        description: 'Advanced vehicle detection system using machine learning algorithms',
        image: 'Projects/ML.png'
    }
];

// Skills Data
const skillsData = [
    { name: 'Java Programming', percentage: 92 },
    { name: 'C Programming', percentage: 90 },
    { name: 'Python', percentage: 85 },
    { name: 'SQL', percentage: 80 },
    { name: 'Embedded Systems', percentage: 85 },
    { name: 'HTML', percentage: 85 },
    { name: 'CSS', percentage: 80 }
];

// Education Data
const educationData = [
    { year: '2023-2027', title: 'B.E. Electronics & Communication', institution: 'Velammal College of Engineering and Technology, Madurai (87% till now)' },
    { year: '2022', title: 'HSC', institution: 'C.E.O.A Matric Hr.Sec.School, Madurai (91%)' },
    { year: '2020', title: 'SSLC', institution: 'St.Joseph Matrix Hr.Sec.School, Madurai' }
];

// Internship Data
const internshipData = [
    { 
        title: 'BSNL Inplant Training', 
        description: 'Control and Maintenance System - 15 Days (3rd Semester)',
        image: 'Certifications/BSNL Inplant.png'
    },
    { 
        title: 'Kudankulam Nuclear Power Plant', 
        description: 'Control & Maintenance training - 15 Days (4th Semester)',
        image: 'Certifications/kknpp certificate new.jpg'
    }
];

// Certification Data
const certificationData = [
    { 
        title: 'Electronic System for Cancer Diagnosis', 
        description: 'NPTEL Course - Understanding electronic systems for cancer diagnosis',
        pdf: 'nptel/nptel esfcd.pdf',
        icon: 'fa-microscope'
    },
    { 
        title: 'Sensors and Actuators', 
        description: 'NPTEL Course - Elite with 69%',
        pdf: 'nptel/Sensors and Actuators.pdf',
        icon: 'fa-microchip'
    },
    { 
        title: 'Programming in Java', 
        description: 'NPTEL Course - Java programming certification',
        pdf: 'nptel/Programming in Java nptel.pdf',
        icon: 'fa-coffee'
    }
];

// Hobbies Data
const hobbiesData = [
    'Listening to Music',
    'Reading Books',
    'Learning New Technologies',
    'Problem Solving'
];

// =============================================
// RENDER FUNCTIONS
// =============================================

function renderProjects() {
    const container = document.getElementById('projectsContainer');
    if (!container) return;
    
    container.innerHTML = projectsData.map(project => `
        <div class="card project-card" data-aos="fade-up">
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}" onerror="this.style.display='none'">
            </div>
            <i class="fas fa-microchip" style="color: #3b82f6; font-size: 1.5rem;"></i>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
        </div>
    `).join('');
}

function renderSkills() {
    const container = document.getElementById('skillsContainer');
    if (!container) return;
    
    container.innerHTML = skillsData.map(skill => `
        <div class="card" data-aos="fade-up">
            <i class="fas fa-check-circle" style="color: #3b82f6;"></i>
            <h4>${skill.name}</h4>
            <div class="skill-bar">
                <div class="skill-progress" style="width: ${skill.percentage}%"></div>
            </div>
        </div>
    `).join('');
}

function renderEducation() {
    const container = document.getElementById('timelineContainer');
    if (!container) return;
    
    container.innerHTML = educationData.map(edu => `
        <div class="timeline-item" data-aos="fade-up">
            <div class="timeline-date">${edu.year}</div>
            <h3>${edu.title}</h3>
            <p>${edu.institution}</p>
        </div>
    `).join('');
}

function renderInternships() {
    const container = document.getElementById('internshipContainer');
    if (!container) return;
    
    container.innerHTML = internshipData.map(internship => `
        <div class="card internship-card" data-aos="fade-up">
            <div class="internship-image">
                <img src="${internship.image}" alt="${internship.title}" onerror="this.style.display='none'">
            </div>
            <i class="fas fa-industry" style="color: #8b5cf6;"></i>
            <h3>${internship.title}</h3>
            <p>${internship.description}</p>
        </div>
    `).join('');
}

function renderCertifications() {
    const container = document.getElementById('certificationsContainer');
    if (!container) return;
    
    container.innerHTML = certificationData.map(cert => `
        <div class="card cert-card" data-aos="fade-up">
            <i class="fas ${cert.icon}" style="color: #f97316;"></i>
            <h4>${cert.title}</h4>
            <p>${cert.description}</p>
            <a href="${cert.pdf}" target="_blank" class="btn-outline" style="margin-top: 1rem; display: inline-block; padding: 0.5rem 1rem; font-size: 0.9rem;">
                <i class="fas fa-file-pdf"></i> View Certificate
            </a>
        </div>
    `).join('');
}

function renderHobbies() {
    const container = document.getElementById('hobbiesContainer');
    if (!container) return;
    
    container.innerHTML = hobbiesData.map(hobby => `
        <div class="card" data-aos="fade-up">
            <i class="fas fa-heart" style="color: #ec489a;"></i>
            <h4>${hobby}</h4>
        </div>
    `).join('');
}


renderProjects();
renderSkills();
renderEducation();
renderInternships();
renderCertifications();
renderHobbies();



const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        const responseDiv = document.getElementById('formResponse');
        
        if (!name || !email || !message) {
            responseDiv.innerHTML = `<div class="toast-msg" style="background: #dc2626;">Please fill all fields</div>`;
            setTimeout(() => responseDiv.innerHTML = '', 3000);
            return;
        }
        
        if (!email.includes('@') || !email.includes('.')) {
            responseDiv.innerHTML = `<div class="toast-msg" style="background: #dc2626;">Please enter a valid email</div>`;
            setTimeout(() => responseDiv.innerHTML = '', 3000);
            return;
        }
        
        responseDiv.innerHTML = `<div class="toast-msg" style="background: #2563eb;">✅ Message sent successfully! I'll get back to you soon.</div>`;
        contactForm.reset();
        setTimeout(() => responseDiv.innerHTML = '', 4000);
    });
}

// =============================================
// KEYBOARD NAVIGATION (Escape to go home)
// =============================================

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        showSection('home');
    }
});

console.log('🚀 Portfolio Loaded Successfully!');
console.log('📌 Click any nav link to view that section only.');
console.log('📌 Press ESC key to return to Home.');
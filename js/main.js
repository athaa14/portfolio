// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    
    if (btn && menu) {
        btn.addEventListener('click', () => menu.classList.toggle('hidden'));
    }

    // Close mobile menu when clicking on a link
    const mobileLinks = menu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
        });
    });
});

// Toggle Experience Details
function toggleDetails(id) {
    const el = document.getElementById(id);
    if (el) {
        el.classList.toggle('hidden');
        el.classList.toggle('block');
        el.classList.toggle('animate-fade-in-up');
        
        // Update chevron icon
        const parent = el.closest('.glass-card');
        if (parent) {
            const chevron = parent.querySelector('.fa-chevron-down, .fa-chevron-up');
            if (chevron) {
                if (el.classList.contains('hidden')) {
                    chevron.classList.remove('fa-chevron-up');
                    chevron.classList.add('fa-chevron-down');
                } else {
                    chevron.classList.remove('fa-chevron-down');
                    chevron.classList.add('fa-chevron-up');
                }
            }
        }
    }
}

// Filter Certificates
function filterCertificates(category) {
    const items = document.querySelectorAll('.cert-item');
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Update button styles
    buttons.forEach(btn => {
        const btnCategory = btn.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
        if (btnCategory === category) {
            btn.classList.remove('bg-slate-800', 'text-gray-400');
            btn.classList.add('bg-accent', 'text-white');
        } else {
            btn.classList.add('bg-slate-800', 'text-gray-400');
            btn.classList.remove('bg-accent', 'text-white');
        }
    });

    // Filter items with animation
    items.forEach(item => {
        if (category === 'all' || item.classList.contains(category)) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 50);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.9)';
            setTimeout(() => item.style.display = 'none', 300);
        }
    });
}

// Certificate Data
const certData = {
    'cert1': {
        title: 'Microsoft Azure AI Fundamentals',
        issuer: 'Microsoft & Great Nusa (Instructor-Led Learning)',
        date: '12 September 2025',
        desc: 'Sertifikat partisipasi dalam Instructor-Led Learning untuk Azure AI Basic Fundamentals. Program ini diselenggarakan oleh Microsoft Indonesia bekerjasama dengan Great Nusa dan Binus University.',
        skills: ['AI Workloads on Azure', 'Machine Learning Principles', 'Computer Vision', 'Natural Language Processing', 'Conversational AI', 'Microsoft Azure Services'],
        color: 'from-blue-600 to-cyan-600',
        icon: 'fab fa-microsoft'
    },
    'cert2': {
        title: 'Peserta Lomba Web Development RAFATECH 2025',
        issuer: 'Fakultas Sains dan Teknologi - UIN Raden Fatah Palembang',
        date: '9 Oktober 2025',
        desc: 'Sertifikat penghargaan sebagai peserta Lomba Web Development RAFATECH 2025 dengan tema "Tech Beyond Limits: Building Our Future Together Innovation, Competition, and Entrepreneurial Excellence".',
        skills: ['Web Development', 'Competition', 'Innovation', 'Team Collaboration', 'Problem Solving'],
        color: 'from-red-600 to-orange-600',
        icon: 'fas fa-trophy'
    },
    'cert3': {
        title: 'Workshop & Hands On KiDi IoT',
        issuer: 'Tribe IoT PT Telekomunikasi Indonesia',
        date: '17-18 Januari 2024',
        desc: 'Sertifikat sebagai peserta Workshop & Hands On KiDi IoT yang dilaksanakan di SMKN 11 Bandung. Program ini merupakan bagian dari edukasi IoT oleh Telkom Indonesia melalui platform KiDi IoT dan Antares.',
        skills: ['Internet of Things (IoT)', 'KiDi IoT Platform', 'Antares IoT', 'Hands-on IoT Development', 'Smart Devices', 'IoT Sensors'],
        color: 'from-cyan-600 to-blue-600',
        icon: 'fas fa-network-wired'
    },
    'cert4': {
        title: 'Pelatihan Online KiDi IoT',
        issuer: 'Tribe IoT PT Telekomunikasi Indonesia & SMKN 11 Bandung',
        date: '15 Maret - 8 April 2024',
        desc: 'Sertifikat penyelesaian Pelatihan Online KiDi IoT SMKN 11 Bandung dengan nilai A. Pelatihan ini mencakup pembelajaran komprehensif tentang Internet of Things melalui platform KiDi IoT.',
        skills: ['IoT Fundamentals', 'KiDi IoT', 'Online Learning', 'Telkom Indonesia Certification', 'Grade A Achievement', 'IoT Platform Management'],
        color: 'from-purple-600 to-pink-600',
        icon: 'fas fa-graduation-cap'
    }
};

// Open Modal
function openModal(certId) {
    const data = certData[certId];
    if (!data) return;
    
    // Update modal content
    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-issuer').innerText = data.issuer;
    document.getElementById('modal-date').innerText = data.date;
    document.getElementById('modal-desc').innerText = data.desc;
    
    // Update skills list
    const skillsList = document.getElementById('modal-skills');
    skillsList.innerHTML = '';
    data.skills.forEach(skill => {
        const li = document.createElement('li');
        li.innerText = skill;
        skillsList.appendChild(li);
    });
    
    // Update header styling
    document.getElementById('modal-header-bg').className = `h-32 bg-gradient-to-r ${data.color} flex items-center justify-center`;
    document.getElementById('modal-icon').className = `${data.icon} text-6xl text-white/30`;
    
    // Show modal
    document.getElementById('cert-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    document.getElementById('cert-modal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => { 
    if (e.key === "Escape") {
        closeModal();
    }
});

// Initialize skill bars animation on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-fill');
            skillBars.forEach(bar => {
                bar.style.animation = 'none';
                bar.offsetHeight; // Trigger reflow
                bar.style.animation = 'fillBar 1.5s ease-out forwards';
            });
        }
    });
}, observerOptions);

// Observe skills section
const skillsSection = document.getElementById('skills');
if (skillsSection) {
    observer.observe(skillsSection);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
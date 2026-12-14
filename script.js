const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.page-section');

function navigateTo(targetId) {
    // 1. Tanggalin ang 'active' class sa lahat ng buttons at sections
    navButtons.forEach(btn => btn.classList.remove('active'));
    sections.forEach(sec => sec.classList.remove('active'));

    // 2. Ipakita ang piniling section
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // 3. I-highlight ang tamang button sa sidebar
    const activeBtn = document.querySelector(`.nav-btn[data-target="${targetId}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

// Lagyan ng click event ang bawat button sa sidebar
navButtons.forEach(button => {
    const searchInput = document.getElementById('searchInput');
function runSearch() {
    if (!searchInput) return;
    const query = searchInput.value.toLowerCase().trim();
    if (!query) return;

    const sectionMatches = {
        about: ['about', 'age', '19', 'mendez', 'cavite', 'location', 'name'],
        education: ['education', 'school', 'college', 'cvsu', 'silang', 'olivarez', 'tagaytay', 'stem', 'bsit'],
        interests: ['interest', 'interests', 'hobby', 'hobbies', 'chess', 'game', 'gaming', 'music', 'tech', 'technology'],
        skills: ['skill', 'skills', 'html', 'css', 'javascript', 'programming', 'teamwork', 'communication', 'problem']
    };

    for (const [sectionId, words] of Object.entries(sectionMatches)) {
        if (words.includes(query) || words.some(w => w.startsWith(query) && query.length >= 2)) {
            navigateTo(sectionId);
            return;
        }
    }

    for (const section of sections) {
        if (section.id !== 'home' && section.textContent.toLowerCase().includes(query)) {
            navigateTo(section.id);
            return;
        }
    }
}

if (searchInput) {
    searchInput.addEventListener('input', runSearch);
    searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            runSearch();
        }
    });
}

    button.addEventListener('click', () => {
        const target = button.getAttribute('data-target');
        navigateTo(target);
    });
});
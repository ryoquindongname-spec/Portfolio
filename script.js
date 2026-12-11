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
    button.addEventListener('click', () => {
        const target = button.getAttribute('data-target');
        navigateTo(target);
    });
});
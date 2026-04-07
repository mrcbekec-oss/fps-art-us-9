function updateClock() {
    const now = new Date();
    
    // Update main clock
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    const timeElements = ['main-time', 'status-time'];
    timeElements.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = `${hours}:${minutes}`;
    });

    // Update date
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    const dayName = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const dayNum = now.getDate();
    
    const dateEl = document.getElementById('main-date');
    if (dateEl) {
        dateEl.textContent = `${dayName}, ${monthName} ${dayNum}`;
    }
}

// Initial update
updateClock();

// Update every minute (or every second for precision if needed)
setInterval(updateClock, 1000);

// Add some interaction feedback
document.querySelectorAll('.app-icon-wrapper').forEach(app => {
    app.addEventListener('touchstart', () => {
        app.style.transform = 'scale(0.9)';
    });
    app.addEventListener('touchend', () => {
        app.style.transform = 'scale(1)';
    });
});

// Modal Logic
function openModal(id) {
    document.getElementById('modal-overlay').classList.add('active');
    document.getElementById(id).classList.add('active');
}

function closeModal(id) {
    document.getElementById('modal-overlay').classList.remove('active');
    document.getElementById(id).classList.remove('active');
}

// Close modal when clicking overlay
document.getElementById('modal-overlay').addEventListener('click', () => {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    document.getElementById('modal-overlay').classList.remove('active');
});

// Optimization: Prevent scrolling since it's a launcher
document.addEventListener('touchmove', (e) => {
    if (e.target.closest('.app-grid') || e.target.closest('.dock')) return;
    e.preventDefault();
}, { passive: false });

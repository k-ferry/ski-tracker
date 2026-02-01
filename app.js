// Ferry Family Ski Tracker

// Family members
const FAMILY = [
    { id: 'kyle', name: 'Kyle', emoji: '🏂', activity: 'snowboard' },
    { id: 'christine', name: 'Christine', emoji: '⛷️', activity: 'ski' },
    { id: 'benjamin', name: 'Benjamin', emoji: '⛷️', activity: 'ski' },
    { id: 'lani', name: 'Lani', emoji: '⛷️', activity: 'ski' }
];

// Fun messages for kids
const CELEBRATION_MESSAGES = [
    "AWESOME! 🎉",
    "WOO HOO! ⭐",
    "AMAZING! 🌟",
    "YOU DID IT! 🏆",
    "SUPER COOL! ❄️",
    "FANTASTIC! 🎿",
    "WAY TO GO! 🏔️",
    "INCREDIBLE! ✨"
];

// Prepopulated ski days for the Ferry family
const INITIAL_SKI_DAYS = [
    { date: '2025-12-06', people: ['kyle', 'benjamin'], resort: 'Gore Mountain' },
    { date: '2025-12-07', people: ['kyle', 'benjamin'], resort: 'Gore Mountain' },
    { date: '2025-12-26', people: ['kyle', 'christine', 'benjamin', 'lani'], resort: 'Gore Mountain' },
    { date: '2025-12-27', people: ['kyle', 'christine', 'benjamin', 'lani'], resort: 'Gore Mountain' },
    { date: '2025-12-28', people: ['kyle', 'benjamin'], resort: 'Gore Mountain' },
    { date: '2025-12-31', people: ['kyle', 'christine', 'benjamin', 'lani'], resort: 'Gore Mountain' },
    { date: '2026-01-01', people: ['kyle', 'christine', 'benjamin', 'lani'], resort: 'Gore Mountain' },
    { date: '2026-01-03', people: ['kyle', 'christine', 'benjamin', 'lani'], resort: 'Gore Mountain' },
    { date: '2026-01-10', people: ['kyle', 'christine', 'benjamin', 'lani'], resort: 'Gore Mountain' },
    { date: '2026-01-11', people: ['kyle', 'christine', 'benjamin', 'lani'], resort: 'Gore Mountain' },
    { date: '2026-01-17', people: ['kyle', 'christine', 'benjamin', 'lani'], resort: 'Gore Mountain' },
    { date: '2026-01-18', people: ['kyle', 'christine', 'benjamin', 'lani'], resort: 'Gore Mountain' },
    { date: '2026-01-24', people: ['kyle', 'christine', 'benjamin', 'lani'], resort: 'Gore Mountain' },
    { date: '2026-01-25', people: ['kyle', 'christine'], resort: 'Gore Mountain' },
    { date: '2026-01-26', people: ['kyle'], resort: 'Gore Mountain' },
    { date: '2026-01-31', people: ['kyle', 'christine', 'benjamin', 'lani'], resort: 'Gore Mountain' },
];

// State
let skiDays = [];
let completedTrails = [];
let customMountains = ['Gore Mountain'];
let currentFilter = 'all';
let showIncomplete = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    setupEventListeners();
    renderDays();
    renderTrails();
    updateStats();
    createSnowflakes();
    updateMountainDropdown();

    // Set default date to today
    document.getElementById('skiDate').valueAsDate = new Date();
});

// Create falling snowflakes
function createSnowflakes() {
    const container = document.getElementById('snowflakes');
    const snowflakeChars = ['❄', '❅', '❆', '✻', '✼', '❉'];

    for (let i = 0; i < 30; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = snowflakeChars[Math.floor(Math.random() * snowflakeChars.length)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 5 + 5) + 's';
        snowflake.style.animationDelay = (Math.random() * 10) + 's';
        snowflake.style.fontSize = (Math.random() * 1 + 0.8) + 'rem';
        snowflake.style.opacity = Math.random() * 0.6 + 0.4;
        container.appendChild(snowflake);
    }
}

// Show celebration popup
function showCelebration(message) {
    const popup = document.createElement('div');
    popup.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        background: linear-gradient(135deg, #ffd54f 0%, #ffb300 100%);
        color: #333;
        padding: 2rem 3rem;
        border-radius: 20px;
        font-size: 2rem;
        font-weight: bold;
        z-index: 1000;
        box-shadow: 0 10px 40px rgba(0,0,0,0.3);
        text-align: center;
        animation: popIn 0.5s ease-out forwards;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    `;
    popup.innerHTML = message || CELEBRATION_MESSAGES[Math.floor(Math.random() * CELEBRATION_MESSAGES.length)];

    const style = document.createElement('style');
    style.textContent = `
        @keyframes popIn {
            0% { transform: translate(-50%, -50%) scale(0) rotate(-10deg); }
            50% { transform: translate(-50%, -50%) scale(1.2) rotate(5deg); }
            100% { transform: translate(-50%, -50%) scale(1) rotate(0deg); }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(popup);

    // Create confetti
    for (let i = 0; i < 30; i++) {
        createConfetti();
    }

    setTimeout(() => {
        popup.style.animation = 'popIn 0.3s ease-in reverse forwards';
        setTimeout(() => popup.remove(), 300);
    }, 1500);
}

// Create confetti particle
function createConfetti() {
    const confetti = document.createElement('div');
    const colors = ['#ffd54f', '#4caf50', '#2196f3', '#e91e63', '#9c27b0', '#ff5722'];
    confetti.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        width: 10px;
        height: 10px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        z-index: 999;
        pointer-events: none;
        border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
    `;
    document.body.appendChild(confetti);

    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 300 + 200;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rotation = 0;
    let opacity = 1;

    function animate() {
        x += vx * 0.016;
        y += vy * 0.016 + 5; // gravity
        rotation += 10;
        opacity -= 0.02;

        confetti.style.transform = `translate(${x - window.innerWidth/2}px, ${y - window.innerHeight/2}px) rotate(${rotation}deg)`;
        confetti.style.opacity = opacity;

        if (opacity > 0) {
            requestAnimationFrame(animate);
        } else {
            confetti.remove();
        }
    }
    requestAnimationFrame(animate);
}

function loadData() {
    const storedDays = localStorage.getItem('ferrySkiDays');
    const storedTrails = localStorage.getItem('ferryCompletedTrails');
    const storedMountains = localStorage.getItem('ferryCustomMountains');

    if (storedDays) {
        skiDays = JSON.parse(storedDays);
    } else {
        // Initialize with prepopulated data
        skiDays = INITIAL_SKI_DAYS.map((day, index) => ({
            ...day,
            id: `initial-${index}`,
            notes: null
        }));
        saveData();
    }

    if (storedTrails) {
        completedTrails = JSON.parse(storedTrails);
    }

    if (storedMountains) {
        customMountains = JSON.parse(storedMountains);
    }
}

function saveData() {
    localStorage.setItem('ferrySkiDays', JSON.stringify(skiDays));
    localStorage.setItem('ferryCompletedTrails', JSON.stringify(completedTrails));
    localStorage.setItem('ferryCustomMountains', JSON.stringify(customMountains));
}

function updateMountainDropdown() {
    const select = document.getElementById('mountain');
    // Clear existing options except the last one (Add Other)
    while (select.options.length > 1) {
        select.remove(0);
    }
    // Add mountains before "Add Other"
    customMountains.forEach(mountain => {
        const option = document.createElement('option');
        option.value = mountain;
        option.textContent = mountain;
        select.insertBefore(option, select.lastChild);
    });
    select.value = 'Gore Mountain';
}

function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(`${tab.dataset.tab}-tab`).classList.add('active');
        });
    });

    // Mountain selector
    const mountainSelect = document.getElementById('mountain');
    const customMountainInput = document.getElementById('customMountain');

    mountainSelect.addEventListener('change', () => {
        if (mountainSelect.value === 'other') {
            customMountainInput.style.display = 'block';
            customMountainInput.focus();
        } else {
            customMountainInput.style.display = 'none';
        }
    });

    customMountainInput.addEventListener('blur', () => {
        if (customMountainInput.value.trim()) {
            const newMountain = customMountainInput.value.trim();
            if (!customMountains.includes(newMountain)) {
                customMountains.push(newMountain);
                saveData();
                updateMountainDropdown();
            }
            mountainSelect.value = newMountain;
            customMountainInput.value = '';
            customMountainInput.style.display = 'none';
        }
    });

    customMountainInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            customMountainInput.blur();
        }
    });

    // Add ski day
    document.getElementById('addDayBtn').addEventListener('click', addSkiDay);

    // Trail filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderTrails();
        });
    });

    // Show incomplete toggle
    document.getElementById('showIncomplete').addEventListener('change', (e) => {
        showIncomplete = e.target.checked;
        renderTrails();
    });

    // Export/Import
    document.getElementById('exportBtn').addEventListener('click', exportData);
    document.getElementById('importBtn').addEventListener('click', () => {
        document.getElementById('importFile').click();
    });
    document.getElementById('importFile').addEventListener('change', importData);
}

function addSkiDay() {
    const dateInput = document.getElementById('skiDate');
    const notesInput = document.getElementById('dayNotes');
    const mountainSelect = document.getElementById('mountain');
    const customMountainInput = document.getElementById('customMountain');
    const checkboxes = document.querySelectorAll('.family-checkboxes input:checked');

    if (!dateInput.value) {
        alert('Please select a date');
        return;
    }

    const people = Array.from(checkboxes).map(cb => cb.value);
    if (people.length === 0) {
        alert('Please select at least one family member');
        return;
    }

    let resort = mountainSelect.value;
    if (resort === 'other' && customMountainInput.value.trim()) {
        resort = customMountainInput.value.trim();
        if (!customMountains.includes(resort)) {
            customMountains.push(resort);
            updateMountainDropdown();
        }
    } else if (resort === 'other') {
        alert('Please enter a mountain name');
        return;
    }

    // Check if day already exists for this resort
    const existingIndex = skiDays.findIndex(d => d.date === dateInput.value && d.resort === resort);
    if (existingIndex > -1) {
        // Update existing day
        skiDays[existingIndex].people = [...new Set([...skiDays[existingIndex].people, ...people])];
        if (notesInput.value) {
            skiDays[existingIndex].notes = notesInput.value;
        }
    } else {
        // Add new day
        skiDays.push({
            id: Date.now().toString(),
            date: dateInput.value,
            people: people,
            notes: notesInput.value || null,
            resort: resort
        });
    }

    // Sort by date descending
    skiDays.sort((a, b) => new Date(b.date) - new Date(a.date));

    saveData();
    renderDays();
    updateStats();

    // Celebrate the ski day!
    showCelebration("SKI DAY! 🎿❄️");

    // Reset form
    document.querySelectorAll('.family-checkboxes input').forEach(cb => cb.checked = false);
    notesInput.value = '';
    customMountainInput.value = '';
    customMountainInput.style.display = 'none';
    mountainSelect.value = 'Gore Mountain';
}

function deleteDay(dayId) {
    if (confirm('Delete this ski day?')) {
        skiDays = skiDays.filter(d => d.id !== dayId);
        saveData();
        renderDays();
        updateStats();
    }
}

function renderDays() {
    const container = document.getElementById('daysLog');

    if (skiDays.length === 0) {
        container.innerHTML = '<p style="color: #666; text-align: center; padding: 2rem;">No ski days logged yet. Add your first day above!</p>';
        return;
    }

    container.innerHTML = skiDays.map(day => {
        const dateObj = new Date(day.date + 'T12:00:00');
        const dateStr = dateObj.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });

        const peopleEmojis = day.people.map(p => {
            const person = FAMILY.find(f => f.id === p);
            return person ? `<span title="${person.name}">${person.emoji}</span>` : '';
        }).join('');

        const resortDisplay = day.resort || 'Gore Mountain';

        return `
            <div class="day-entry">
                <div class="day-info">
                    <div class="day-date">${dateStr}</div>
                    <div class="day-resort">🏔️ ${resortDisplay}</div>
                    <div class="day-people">${peopleEmojis}</div>
                    ${day.notes ? `<div class="day-notes">${day.notes}</div>` : ''}
                </div>
                <button class="delete-day" onclick="deleteDay('${day.id}')">&times;</button>
            </div>
        `;
    }).join('');
}

function toggleTrail(trailName) {
    const index = completedTrails.indexOf(trailName);
    if (index > -1) {
        completedTrails.splice(index, 1);
    } else {
        completedTrails.push(trailName);
        // Celebrate completing a new trail!
        showCelebration();
    }
    saveData();
    renderTrails();
    updateStats();
}

function renderTrails() {
    const container = document.getElementById('trailsList');

    // Group trails by area
    const areas = {};
    GORE_TRAILS.forEach(trail => {
        // Apply filters
        if (currentFilter !== 'all') {
            if (currentFilter === 'glade' && !trail.glade) return;
            if (currentFilter !== 'glade' && trail.difficulty !== currentFilter) return;
        }

        if (showIncomplete && completedTrails.includes(trail.name)) return;

        if (!areas[trail.area]) {
            areas[trail.area] = [];
        }
        areas[trail.area].push(trail);
    });

    if (Object.keys(areas).length === 0) {
        container.innerHTML = '<p style="color: #666; text-align: center; padding: 2rem;">No trails match the current filter.</p>';
        return;
    }

    container.innerHTML = Object.entries(areas).map(([areaName, trails]) => {
        const completedInArea = trails.filter(t => completedTrails.includes(t.name)).length;
        const totalInArea = trails.length;

        return `
            <div class="trail-area">
                <div class="trail-area-header" onclick="this.nextElementSibling.classList.toggle('collapsed')">
                    <span>${areaName}</span>
                    <span class="area-progress">${completedInArea}/${totalInArea}</span>
                </div>
                <div class="trail-area-trails">
                    ${trails.map(trail => {
                        const isCompleted = completedTrails.includes(trail.name);
                        const difficultyIcon = getDifficultyIcon(trail.difficulty);
                        return `
                            <div class="trail-item ${isCompleted ? 'completed' : ''}" onclick="toggleTrail('${trail.name.replace(/'/g, "\\'")}')">
                                <input type="checkbox" class="trail-checkbox" ${isCompleted ? 'checked' : ''} onclick="event.stopPropagation(); toggleTrail('${trail.name.replace(/'/g, "\\'")}')">
                                <span class="trail-difficulty ${trail.difficulty}">${difficultyIcon}</span>
                                <span class="trail-name">${trail.name}</span>
                                ${trail.glade ? '<span class="trail-glade">🌲</span>' : ''}
                                ${trail.crossCountry ? '<span class="trail-glade">🎿</span>' : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }).join('');
}

function getDifficultyIcon(difficulty) {
    switch (difficulty) {
        case 'green': return '●';
        case 'blue': return '■';
        case 'black': return '◆';
        case 'double-black': return '◆◆';
        default: return '○';
    }
}

function updateStats() {
    // Update family ski day counts
    FAMILY.forEach(person => {
        const days = skiDays.filter(d => d.people.includes(person.id)).length;
        const statEl = document.querySelector(`.person-stat[data-person="${person.id}"] .person-days`);
        if (statEl) {
            statEl.textContent = `${days} day${days !== 1 ? 's' : ''}`;
        }
        // Update data attribute for potential badge display
        const personStat = document.querySelector(`.person-stat[data-person="${person.id}"]`);
        if (personStat) {
            personStat.setAttribute('data-days', days);
        }
    });

    // Update trail stats
    const totalTrails = GORE_TRAILS.length;
    const completed = completedTrails.length;
    const percent = totalTrails > 0 ? Math.round((completed / totalTrails) * 100) : 0;

    document.getElementById('trailsCompleted').textContent = completed;
    document.getElementById('trailsTotal').textContent = totalTrails;
    document.getElementById('trailsPercent').textContent = `${percent}%`;

    // Update progress bar
    const progressFill = document.getElementById('progressFill');
    if (progressFill) {
        progressFill.style.width = `${percent}%`;
        if (percent > 0) {
            progressFill.textContent = `${percent}%`;
        }
    }
}

function exportData() {
    const data = {
        skiDays,
        completedTrails,
        customMountains,
        exportDate: new Date().toISOString(),
        season: '2024-2025',
        family: 'Ferry'
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ferry-ski-tracker-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

function importData(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);

            if (data.skiDays) {
                // Merge ski days
                data.skiDays.forEach(day => {
                    if (!skiDays.find(d => d.date === day.date && d.resort === day.resort)) {
                        skiDays.push(day);
                    }
                });
                skiDays.sort((a, b) => new Date(b.date) - new Date(a.date));
            }

            if (data.completedTrails) {
                // Merge completed trails
                completedTrails = [...new Set([...completedTrails, ...data.completedTrails])];
            }

            if (data.customMountains) {
                customMountains = [...new Set([...customMountains, ...data.customMountains])];
                updateMountainDropdown();
            }

            saveData();
            renderDays();
            renderTrails();
            updateStats();
            alert('Data imported successfully!');
        } catch (err) {
            alert('Error importing data: ' + err.message);
        }
    };
    reader.readAsText(file);
    e.target.value = '';
}

// Make functions available globally
window.deleteDay = deleteDay;
window.toggleTrail = toggleTrail;

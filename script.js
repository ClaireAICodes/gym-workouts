document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const workoutGrid = document.getElementById('workout-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // --- Theme Logic ---
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener('click', () => {
        const newTheme = body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('.icon');
        icon.textContent = theme === 'light' ? '🌙' : '☀️';
    }

    // --- Workout Data & Rendering ---
    let workouts = [];

    async function fetchWorkouts() {
        try {
            const response = await fetch('workouts.json');
            workouts = await response.json();
            renderWorkouts('All');
        } catch (err) {
            console.error('Failed to load workouts:', err);
            workoutGrid.innerHTML = '<p>Error loading workouts. Please refresh the page.</p>';
        }
    }

    function renderWorkouts(filter) {
        workoutGrid.innerHTML = '';

        const filtered = filter === 'All'
            ? workouts
            : workouts.filter(w => w.category === filter);

        filtered.forEach(workout => {
            const card = document.createElement('div');
            card.className = 'workout-card';

            card.innerHTML = `
                <h3>${workout.name}</h3>
                <div class="workout-meta">
                    <span>${workout.category}</span>
                    <span>${workout.difficulty}</span>
                    <span>${workout.duration}</span>
                    <span>${workout.equipment}</span>
                </div>
                <ul class="steps-list">
                    ${workout.steps.map(step => `<li>${step}</li>`).join('')}
                </ul>
            `;
            workoutGrid.appendChild(card);
        });
    }

    // --- Filtering ---
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderWorkouts(btn.dataset.filter);
        });
    });

    // --- Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Init
    fetchWorkouts();
});

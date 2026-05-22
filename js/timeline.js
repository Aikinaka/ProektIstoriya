document.addEventListener('DOMContentLoaded', function () {

    const timelineContainer = document.getElementById('timelineContainer');
    const filterButtons = document.querySelectorAll('.filter-btn');

    let currentFilter = 'all';

    function createTimeline(events) {
        if (!timelineContainer) return;

        timelineContainer.innerHTML = '';

        events.forEach((event, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.setAttribute('data-category', event.category);

            timelineItem.innerHTML = `
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <div class="timeline-year">${event.year}</div>
                    <div class="timeline-title">${event.title}</div>
                    <div class="timeline-ruler">
                        <i class="fas fa-crown"></i> ${event.ruler}
                    </div>
                    <div class="timeline-description">${event.description}</div>
                    <div class="timeline-fact">
                        💡 <strong>Интересный факт:</strong> ${event.fact}
                    </div>
                </div>
            `;

            timelineContainer.appendChild(timelineItem);
        });

        setTimeout(animateTimelineItems, 100);
    }

    function animateTimelineItems() {
        const items = document.querySelectorAll('.timeline-item');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.2
        });

        items.forEach(item => observer.observe(item));
    }

    function filterEvents(category) {
        const items = document.querySelectorAll('.timeline-item');

        items.forEach(item => {
            if (category === 'all' || item.getAttribute('data-category') === category) {
                item.style.display = 'block';
                setTimeout(() => item.classList.add('visible'), 50);
            } else {
                item.classList.remove('visible');
                item.style.display = 'none';
            }
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            currentFilter = this.getAttribute('data-filter');
            filterEvents(currentFilter);
        });
    });

    if (IMPERIAL_DATA && IMPERIAL_DATA.events) {
        createTimeline(IMPERIAL_DATA.events);
    }
});
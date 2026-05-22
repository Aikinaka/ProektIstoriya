document.addEventListener('DOMContentLoaded', function() {

    const mapContainer = document.getElementById('mapContainer');
    if (!mapContainer) {
        console.log('Ошибка: контейнер карты не найден');
        return;
    }

    const map = L.map('mapContainer').setView([55.75, 37.62], 4);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
        maxZoom: 19
    }).addTo(map);

    console.log('Карта загружена');

    const cities = [
        { 
            name: 'Санкт-Петербург', 
            coords: [59.95, 30.32], 
            founded: 1703,
            events: [
                { year: 1703, title: 'Основание города', desc: 'Пётр I закладывает Петропавловскую крепость' },
                { year: 1712, title: 'Перенос столицы', desc: 'Санкт-Петербург становится столицей России' },
                { year: 1721, title: 'Провозглашение Империи', desc: 'Россия официально становится империей' },
                { year: 1825, title: 'Восстание декабристов', desc: 'Выступление на Сенатской площади' },
                { year: 1917, title: 'Февральская революция', desc: 'Падение монархии' }
            ]
        },
        { 
            name: 'Москва', 
            coords: [55.75, 37.62], 
            founded: 1147,
            events: [
                { year: 1812, title: 'Пожар Москвы', desc: 'Во время Отечественной войны город сильно пострадал' },
                { year: 1856, title: 'Коронация Александра II', desc: 'Торжественная церемония в Успенском соборе' },
                { year: 1883, title: 'Освящение Храма Христа Спасителя', desc: 'Главный храм Российской империи' }
            ]
        },
        { 
            name: 'Киев', 
            coords: [50.45, 30.52], 
            founded: 482,
            events: [
                { year: 1830, title: 'Строительство соборов', desc: 'Начало строительства Владимирского собора' },
                { year: 1911, title: 'Убийство Столыпина', desc: 'Покушение в Киевском оперном театре' }
            ]
        },
        { 
            name: 'Варшава', 
            coords: [52.23, 21.01], 
            inEmpire: 1815,
            events: [
                { year: 1815, title: 'В составе империи', desc: 'Создание Царства Польского' },
                { year: 1830, title: 'Польское восстание', desc: 'Восстание против российского владычества' },
                { year: 1863, title: 'Январское восстание', desc: 'Очередное польское восстание' }
            ]
        },
        { 
            name: 'Севастополь', 
            coords: [44.62, 33.52], 
            founded: 1783,
            events: [
                { year: 1854, title: 'Оборона Севастополя', desc: '349 дней героической обороны в Крымской войне' },
                { year: 1905, title: 'Восстание на крейсере "Очаков"', desc: 'Революционное выступление матросов' }
            ]
        },
        { 
            name: 'Бородино', 
            coords: [55.52, 35.82], 
            founded: 1812,
            events: [
                { year: 1812, title: 'Бородинское сражение', desc: 'Кровопролитнейшая битва Отечественной войны 1812 года. Погибло около 80 000 человек' }
            ]
        },
        { 
            name: 'Полтава', 
            coords: [49.58, 34.55], 
            founded: 899,
            events: [
                { year: 1709, title: 'Полтавская битва', desc: 'Решающая победа Петра I над шведской армией Карла XII' }
            ]
        },
        { 
            name: 'Царское Село', 
            coords: [59.71, 30.39], 
            founded: 1710,
            events: [
                { year: 1811, title: 'Открытие Царскосельского лицея', desc: 'Где учился А.С. Пушкин' },
                { year: 1837, title: 'Открытие железной дороги', desc: 'Первая железная дорога в России' }
            ]
        },
        { 
            name: 'Тобольск', 
            coords: [58.20, 68.25], 
            founded: 1587,
            events: [
                { year: 1917, title: 'Ссылка Николая II', desc: 'После отречения семья Романовых отправлена в Тобольск' }
            ]
        },
        { 
            name: 'Екатеринбург', 
            coords: [56.85, 60.61], 
            founded: 1723,
            events: [
                { year: 1918, title: 'Расстрел царской семьи', desc: 'В доме Ипатьева большевики расстреляли Николая II и его семью' }
            ]
        },
        { 
            name: 'Новочеркасск', 
            coords: [47.41, 40.10], 
            founded: 1805,
            events: [
                { year: 1917, title: 'Центр Белого движения', desc: 'Столица Донского казачества и центр сопротивления большевикам' }
            ]
        }
    ];

    
    let yearsWithEvents = [];
    if (IMPERIAL_DATA && IMPERIAL_DATA.events) {
        yearsWithEvents = IMPERIAL_DATA.events.map(e => e.year);
    }
    
    cities.forEach(city => {
        city.events.forEach(event => {
            if (!yearsWithEvents.includes(event.year)) {
                yearsWithEvents.push(event.year);
            }
        });
    });
    
    yearsWithEvents.sort((a, b) => a - b);
    
    console.log('Года с событиями:', yearsWithEvents);
    
    const yearSlider = document.getElementById('mapYearSlider');
    const yearDisplay = document.getElementById('mapYearDisplay');
    const eventInfo = document.getElementById('mapEventInfo');
    
    if (yearSlider) {
        yearSlider.min = yearsWithEvents[0];
        yearSlider.max = yearsWithEvents[yearsWithEvents.length - 1];
        yearSlider.value = yearsWithEvents[0];
    }
    
    function getNearestYearWithEvent(year) {
        let nearest = yearsWithEvents[0];
        let minDiff = Math.abs(year - nearest);
        
        for (const eventYear of yearsWithEvents) {
            const diff = Math.abs(year - eventYear);
            if (diff < minDiff) {
                minDiff = diff;
                nearest = eventYear;
            }
        }
        return nearest;
    }
    
    function getEventsForYear(year) {
        let html = '';
        
        if (IMPERIAL_DATA && IMPERIAL_DATA.events) {
            const foundEvent = IMPERIAL_DATA.events.find(e => e.year == year);
            if (foundEvent) {
                html += `
                    <h4 style="color: #8B4513; margin-bottom: 10px;">🏛️ Событие империи (${foundEvent.year} г.)</h4>
                    <p><strong>${foundEvent.title}</strong></p>
                    <p>${foundEvent.description}</p>
                    <div class="map-event-info">💡 ${foundEvent.fact}</div>
                `;
            }
        }
        
        const cityEventsThisYear = [];
        cities.forEach(city => {
            city.events.forEach(event => {
                if (event.year === year) {
                    cityEventsThisYear.push({
                        city: city.name,
                        title: event.title,
                        desc: event.desc
                    });
                }
            });
        });
        
        if (cityEventsThisYear.length > 0) {
            if (html !== '') html += '<hr style="margin: 15px 0;">';
            html += `<h4 style="color: #8B4513; margin: 15px 0 10px;">🏙️ Городские события ${year} г.</h4>`;
            cityEventsThisYear.forEach(event => {
                html += `
                    <div style="margin-bottom: 12px; padding: 8px; background: rgba(139,69,19,0.05); border-left: 3px solid #c9a84c;">
                        <strong style="color: #8B4513;">${event.city}</strong><br>
                        <strong>${event.title}</strong><br>
                        <small style="color: #666;">${event.desc}</small>
                    </div>
                `;
            });
        }
        
        return html;
    }
    
    function updateMapForYear(year) {
        const actualYear = getNearestYearWithEvent(year);
        
        if (yearDisplay) yearDisplay.textContent = actualYear;
        if (yearSlider) yearSlider.value = actualYear;
        
        const eventsHtml = getEventsForYear(actualYear);
        
        if (eventInfo) {
            if (eventsHtml) {
                eventInfo.innerHTML = eventsHtml;
            } else {
                eventInfo.innerHTML = '<p style="text-align: center; color: #666;">📜 Выберите год на ползунке</p>';
            }
        }
    }
    
    if (yearSlider) {
        yearSlider.addEventListener('input', function() {
            const year = parseInt(this.value);
            updateMapForYear(year);
        });
    }
    
    let currentIndex = 0;
    
    function goToNextEvent() {
        if (currentIndex < yearsWithEvents.length - 1) {
            currentIndex++;
            updateMapForYear(yearsWithEvents[currentIndex]);
        }
    }
    
    function goToPrevEvent() {
        if (currentIndex > 0) {
            currentIndex--;
            updateMapForYear(yearsWithEvents[currentIndex]);
        }
    }
    
    const sliderContainer = document.querySelector('.map-slider-container');
    if (sliderContainer && yearsWithEvents.length > 1) {
        const navButtons = document.createElement('div');
        navButtons.style.cssText = `
            display: flex;
            justify-content: space-between;
            gap: 10px;
            margin-top: 15px;
        `;
        navButtons.innerHTML = `
            <button id="prevEventBtn" style="
                background: #8B4513;
                color: #c9a84c;
                border: none;
                padding: 8px 16px;
                border-radius: 4px;
                cursor: pointer;
                font-family: inherit;
                transition: all 0.3s ease;
                flex: 1;
            ">
                ← Предыдущее событие
            </button>
            <button id="nextEventBtn" style="
                background: #8B4513;
                color: #c9a84c;
                border: none;
                padding: 8px 16px;
                border-radius: 4px;
                cursor: pointer;
                font-family: inherit;
                transition: all 0.3s ease;
                flex: 1;
            ">
                Следующее событие →
            </button>
        `;
        sliderContainer.appendChild(navButtons);
        
        document.getElementById('prevEventBtn').addEventListener('click', goToPrevEvent);
        document.getElementById('nextEventBtn').addEventListener('click', goToNextEvent);
        
        const originalUpdate = updateMapForYear;
        window.updateMapForYear = function(year) {
            currentIndex = yearsWithEvents.indexOf(year);
            originalUpdate(year);
        };
        updateMapForYear = function(year) {
            currentIndex = yearsWithEvents.indexOf(year);
            originalUpdate(year);
        };
    }
    
    cities.forEach(city => {
        let eventsHtml = '';
        city.events.forEach(event => {
            eventsHtml += `
                <div style="margin-bottom: 8px; padding: 6px; background: rgba(139,69,19,0.05); border-left: 3px solid #c9a84c;">
                    <strong>${event.year} г.:</strong> ${event.title}<br>
                    <small style="color: #666;">${event.desc}</small>
                </div>
            `;
        });

        const popupContent = `
            <div style="max-width: 260px;">
                <div style="background: #8B4513; padding: 8px 12px; color: #c9a84c; font-weight: bold;">
                    <i class="fas fa-crown"></i> ${city.name}
                </div>
                <div style="background: #FDF8F0; padding: 12px;">
                    <div style="margin-bottom: 8px; color: #8B4513;">
                        📅 ${city.founded ? `Основан: ${city.founded} г.` : `В составе империи с: ${city.inEmpire} г.`}
                    </div>
                    <div style="font-weight: bold;">📜 События:</div>
                    ${eventsHtml}
                </div>
            </div>
        `;

        L.marker(city.coords).bindPopup(popupContent).addTo(map);
    });

    updateMapForYear(yearsWithEvents[0]);
    
    setTimeout(() => map.invalidateSize(), 300);
});
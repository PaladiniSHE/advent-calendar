// НАСТРОЙКА: Дата начала адвента (Год, Месяц-1, День). 
// Месяцы в JS: 0=Январь, 11=Декабрь.
const START_DATE = new Date(2025, 11, 15); // Пример: 15 Декабря 2025

const grid = document.getElementById('calendar-grid');
const today = new Date();

// Генерация 10 дней
for (let i = 0; i < 10; i++) {
    let dayDate = new Date(START_DATE);
    dayDate.setDate(START_DATE.getDate() + i);

    const card = document.createElement('div');
    card.classList.add('card');

    const dayNumber = i + 1;
    let content = `<div class="card-number">День ${dayNumber}</div>`;

    // Сравниваем даты (убираем время для точности)
    const isToday = dayDate.toDateString() === today.toDateString();
    const isPast = dayDate < today;
    const isFuture = dayDate > today;

    if (isFuture) {
        card.classList.add('locked');
        content += `<div class="icon">🔒</div>`;
    } else if (isPast) {
        card.classList.add('done');
        content += `<div class="icon">✅</div>`;
    } else {
        card.classList.add('open');
        content += `<div class="icon">🎁 Жми!</div>`;
        // При клике можно показывать задание через alert или Telegram Popup
        card.onclick = () => {
            Telegram.WebApp.showPopup({
                title: `День ${dayNumber}`,
                message: "Посмотри задание в чате бота, оно уже там!",
                buttons: [{type: 'ok'}]
            });
        };
    }

    card.innerHTML = content;
    grid.appendChild(card);
}

Telegram.WebApp.ready();
Telegram.WebApp.expand();
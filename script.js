// НАСТРОЙКА: Дата начала адвента (Год, Месяц-1, День). 
// Месяцы в JS: 0=Январь, 11=Декабрь.
const START_DATE = new Date(2025, 11, 15); // Пример: 15 Декабря 2025

// Задания для каждого дня (синхронизировано с bot.py)
const TASKS = {
    1: "🚀 День 1 (15.12): Открытие сезона.\nЧтобы магия сработала, нам нужно украсить пространство. Найди любой новогодний атрибут (мишуру, игрушку) и помести на самое видное место. Украшаем этаж к новому году вместе!",
    2: "🎅 День 2 (16.12): Регистрация Санты.\nСегодня — день Х! Жмите команду /reg_santa в этом чате. Вечером распределим подопечных!",
    3: "☕ День 3 (17.12): Кофейный ангел.\nСреда - маленькая Пятница! Сделай или купи кофе коллеге, который выглядит уставшим. Анонимно оставь на столе.",
    4: "📱 День 4 (18.12): Чистка кармы.\nЧетверг! Открой галерею в телефоне. Удали 10 ненужных скриншотов. В новый год — с чистой памятью!\n\n🎂 КСТАТИ: Не забудьте поздравить директора с Днем Рождения!\n🔴 P.S. Завтра надень что-нибудь с красным цветом!",
    5: "🔴 День 5 (19.12): Red Code.\nПятница! Все кто с красным элементом в одежде (носки считаются!) — молодцы.\n🍕 ВАЖНО: В 13:00 общее фото в столовой, едим пиццу!",
    6: "🍬 День 6 (22.12): Сладкая инвестиция.\nПринеси конфету и угости коллегу из другого отдела. Это начало новой дружбы.",
    7: "📝 День 7 (23.12): Письмо в будущее.\nНапиши на листке одну цель на 2026 год, сверни и спрячь в ящик стола. Не открывай год.",
    8: "🎶 День 8 (24.12): Угадай мелодию.\nОтправляй в чат голосовое или видео-кружок, где ты напеваешь новогоднюю песню. Остальные угадывают!",
    9: "🎁 День 9 (25.12): Упаковка.\nТайные Санты, готовность №1! Подпишите подарки именем получателя и положите под елку.",
    10: "🥂 День 10 (26.12): ФИНАЛ!\nСегодня Корпоратив! В 15:00 Вскрытие подарков и праздничный стол! С наступающим 2026!"
};

const grid = document.getElementById('calendar-grid');
const today = new Date();
let openedCards = 0;

// Создание снежинок
function createSnowflakes() {
    const snowContainer = document.getElementById('snow-container');
    const snowflakeCount = 50;
    
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.innerHTML = '❄';
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
        snowflake.style.animationDelay = Math.random() * 2 + 's';
        snowflake.style.fontSize = (Math.random() * 10 + 10) + 'px';
        snowContainer.appendChild(snowflake);
    }
}

// Система конфетти
class Confetti {
    constructor() {
        this.canvas = document.getElementById('confetti-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createConfetti(x, y) {
        const colors = ['#fce181', '#d4af37', '#e5383b', '#a4161a', '#2d6a4f', '#fff'];
        const count = 50;
        
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10 - 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 8 + 4,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 20,
                gravity: 0.3,
                life: 1.0
            });
        }
    }
    
    update() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.rotation += p.rotationSpeed;
            p.life -= 0.02;
            
            if (p.life <= 0 || p.y > this.canvas.height) {
                this.particles.splice(i, 1);
                continue;
            }
            
            this.ctx.save();
            this.ctx.globalAlpha = p.life;
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.rotation * Math.PI / 180);
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            this.ctx.restore();
        }
        
        if (this.particles.length > 0) {
            requestAnimationFrame(() => this.update());
        }
    }
    
    burst(x, y) {
        this.createConfetti(x, y);
        this.update();
    }
}

const confetti = new Confetti();

// Обновление прогресс-бара
function updateProgress() {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const totalDays = 10;
    const completedDays = openedCards;
    const percentage = (completedDays / totalDays) * 100;
    
    progressFill.style.width = percentage + '%';
    progressText.textContent = `${completedDays} / ${totalDays}`;
}

// Генерация 10 дней
for (let i = 0; i < 10; i++) {
    let dayDate = new Date(START_DATE);
    dayDate.setDate(START_DATE.getDate() + i);

    const card = document.createElement('div');
    card.classList.add('card');

    const dayNumber = i + 1;
    const taskText = TASKS[dayNumber] || "Задание будет доступно в чате бота!";

    // Сравниваем даты (убираем время для точности)
    const isToday = dayDate.toDateString() === today.toDateString();
    const isPast = dayDate < today && !isToday;
    const isFuture = dayDate > today;

    // Состояние карточки: закрыта или открыта
    let isOpened = false;

    // Функция для обновления содержимого карточки
    function updateCardContent() {
        if (isFuture) {
            // Будущие дни - заблокированы
            card.classList.add('locked');
            card.classList.remove('open', 'done', 'opened');
            card.innerHTML = `
                <div class="card-number">День ${dayNumber}</div>
                <div class="icon">🔒</div>
            `;
        } else if (isOpened) {
            // Карточка открыта - показываем задание
            card.classList.add('opened');
            card.classList.remove('open', 'done', 'locked');
            
            // Эффект конфетти при открытии
            const rect = card.getBoundingClientRect();
            confetti.burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
            
            // Вибрация (если поддерживается)
            if (navigator.vibrate) {
                navigator.vibrate([50, 30, 50]);
            }
            
            card.innerHTML = `
                <div class="card-header">
                    <div class="card-number">День ${dayNumber}</div>
                    <div class="close-btn">✕</div>
                </div>
                <div class="card-task">
                    <div class="task-text">${taskText.replace(/\n/g, '<br>')}</div>
                </div>
            `;
            
            // Обработчик закрытия
            const closeBtn = card.querySelector('.close-btn');
            if (closeBtn) {
                closeBtn.onclick = (e) => {
                    e.stopPropagation();
                    isOpened = false;
                    updateCardContent();
                };
            }
        } else {
            // Карточка закрыта - показываем номер дня
            if (isPast) {
                card.classList.add('done');
                card.classList.remove('open', 'locked', 'opened');
                card.innerHTML = `
                    <div class="card-number">День ${dayNumber}</div>
                    <div class="icon">✅</div>
                    <div class="hint">Нажми, чтобы открыть</div>
                `;
            } else {
                card.classList.add('open');
                card.classList.remove('done', 'locked', 'opened');
                card.innerHTML = `
                    <div class="card-number">День ${dayNumber}</div>
                    <div class="icon">🎁</div>
                    <div class="hint">Нажми, чтобы открыть</div>
                `;
            }
            
            // Обработчик открытия
            card.onclick = () => {
                if (!isOpened && !isFuture) {
                    isOpened = true;
                    openedCards++;
                    updateProgress();
                    updateCardContent();
                }
            };
        }
    }

    // Инициализация карточки
    updateCardContent();
    grid.appendChild(card);
}

// Инициализация
createSnowflakes();
updateProgress();

// Инициализация Telegram WebApp
if (typeof Telegram !== 'undefined' && Telegram.WebApp) {
    Telegram.WebApp.ready();
    Telegram.WebApp.expand();
}

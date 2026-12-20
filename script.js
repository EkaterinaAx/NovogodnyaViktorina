

"use strict";

/* =========================================
   1. БАЗА ВОПРОСОВ

   correct — индекс правильного ответа:
   0 — первый вариант
   1 — второй вариант
   2 — третий вариант
   3 — четвёртый вариант
========================================= */

const QUESTIONS = [
  {
    question: "Что в скандинавских странах принято размещать на подоконниках в недели перед Рождеством?",
    answers: [
      "Гирлянды из соломы",
      "Фигурки гномов",
      "Ёлки",
      "Свечи"
    ],
    correct: 3
  },
  {
    question: "Что нередко клали на стол в Рождественский сочельник в память о том, что Иисус родился в хлеву?",
    answers: [
      "Камни",
      "Доски",
      "Овчину",
      "Сено"
    ],
    correct: 3
  },
  {
    question: "Какого ингредиента нет в новогоднем салате оливье?",
    answers: [
      "Горошек",
      "Картофель",
      "Яйца",
      "Свёкла"
    ],
    correct: 3
  },
  {
    question: "В какой стране рождественского деда зовут Йоулупукки?",
    answers: [
      "Финляндия",
      "Италия",
      "Чехия",
      "Грузия"
    ],
    correct: 0
  },
  {
    question: "Зачем в Шотландии за 10 минут до наступления Нового года хозяин дома открывает заднюю дверь?",
    answers: [
      "Чтобы привлечь удачу",
      "Чтобы выпустить старый год",
      "Чтобы впустить Санта-Клауса",
      "Чтобы услышать бой башенных часов"
    ],
    correct: 1
  },
  {
    question: "Кто впервые выступил с телевизионным новогодним обращением к гражданам СССР 31 декабря?",
    answers: [
      "Владимир Ленин",
      "Никита Хрущёв",
      "Леонид Брежнев",
      "Михаил Задорнов"
    ],
    correct: 2
  },
  {
    question: "Какой фрукт прочно ассоциируется с Новым годом в России и традиционно появляется на праздничном столе?",
    answers: [
      "Арбуз",
      "Банан",
      "Мандарин",
      "Хурма"
    ],
    correct: 2
  },
  {
    question: "В каком новогоднем фильме ребенок вынужден обороняться от грабителей?",
    answers: [
      "«Один дома»",
      "«Гринч — похититель Рождества»",
      "«Рождественская история»",
      "«Полярный экспресс»"
    ],
    correct: 0
  },
  {
    question: "В Нидерландах и Бельгии местный Дед Мороз известен как Синтерклаас. На чём он прибывает накануне праздника?",
    answers: [
      "На санях с оленями",
      "На корабле",
      "На воздушном шаре",
      "Пешком через лес"
    ],
    correct: 1
  },
  {
    question: "Сколько лучей всегда бывает у снежинки?",
    answers: [
      "Пять",
      "Шесть",
      "Семь",
      "Восемь"
    ],
    correct: 1
  },
  {
    question: "Сколько блюд традиционно ставили на стол в Рождественский сочельник на Руси?",
    answers: [
      "3",
      "7",
      "12",
      "40"
    ],
    correct: 2
  },
  {
    question: "Как называется советская музыкальная комедия, в которой звучит знаменитая песня «Пять минут» в исполнении Людмилы Гурченко?",
    answers: [
      "«Карнавальная ночь»",
      "«Ирония судьбы, или С лёгким паром!»",
      "«Чародеи»",
      "«Новогодние приключения Маши и Вити»"
    ],
    correct: 0
  },
  {
    question: "В какой стране распространён обычай ставить у входа обувь для подарков в День Святого Николая (6 декабря)?",
    answers: [
      "Япония",
      "Германия",
      "Индия",
      "Болгария"
    ],
    correct: 1
  }
];

/* Буквы вариантов ответа */

const LETTERS = ["А", "Б", "В", "Г"];

/* =========================================
   2. СОСТОЯНИЕ ВИКТОРИНЫ
========================================= */

const state = {
  questions: [],
  index: 0,
  selected: null,
  checked: false,
  correct: 0,
  soundEnabled: true,
  audioContext: null
};

/* =========================================
   3. ПОЛУЧЕНИЕ HTML-ЭЛЕМЕНТОВ
========================================= */

const elements = {
  startScreen: document.getElementById("startScreen"),
  quizScreen: document.getElementById("quizScreen"),
  resultScreen: document.getElementById("resultScreen"),

  startButton: document.getElementById("startButton"),
  restartButton: document.getElementById("restartButton"),

  answerForm: document.getElementById("answerForm"),
  answerButton: document.getElementById("answerButton"),
  nextButton: document.getElementById("nextButton"),

  questionCounter: document.getElementById("questionCounter"),
  scoreCount: document.getElementById("scoreCount"),

  progressTrack: document.getElementById("progressTrack"),
  progressFill: document.getElementById("progressFill"),

  questionText: document.getElementById("questionText"),
  answers: document.getElementById("answers"),
  feedback: document.getElementById("feedback"),

  soundToggle: document.getElementById("soundToggle"),
  soundIcon: document.getElementById("soundIcon"),
  soundText: document.getElementById("soundText"),

  percentValue: document.getElementById("percentValue"),
  correctTotal: document.getElementById("correctTotal"),
  wrongTotal: document.getElementById("wrongTotal"),

  resultMessage: document.getElementById("resultMessage"),
  scoreRing: document.getElementById("scoreRing"),

  snowLayer: document.querySelector(".snow-layer")
};

/* =========================================
   4. ПЕРЕМЕШИВАНИЕ МАССИВА

   Алгоритм Fisher–Yates.
   Исходный массив не изменяется.
========================================= */

function shuffle(items) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [
      result[j],
      result[i]
    ];
  }

  return result;
}

/* =========================================
   5. СОЗДАНИЕ НОВОГО РАУНДА

   Каждый вариант ответа перемешивается
   вместе с признаком isCorrect.

   Это сохраняет правильность ответа.
========================================= */

function createRound() {
  state.questions = shuffle(QUESTIONS).map((item) => {

    const options = shuffle(
      item.answers.map((text, index) => ({
        text,
        isCorrect: index === item.correct
      }))
    );

    return {
      question: item.question,
      options: options
    };
  });

  state.index = 0;
  state.selected = null;
  state.checked = false;
  state.correct = 0;
}

/* =========================================
   6. ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ
========================================= */

function showScreen(screen) {
  const screens = [
    elements.startScreen,
    elements.quizScreen,
    elements.resultScreen
  ];

  screens.forEach((item) => {
    const active = item === screen;

    item.hidden = !active;
    item.classList.toggle("active", active);
  });
}

/* =========================================
   7. НАЧАЛО ВИКТОРИНЫ
========================================= */

function startQuiz() {
  createRound();

  showScreen(elements.quizScreen);

  renderQuestion();
}

/* =========================================
   8. ОТОБРАЖЕНИЕ ВОПРОСА
========================================= */

function renderQuestion() {
  const current = state.questions[state.index];

  state.selected = null;
  state.checked = false;

  // Информация о текущем вопросе

  elements.questionCounter.textContent =
    `Вопрос ${state.index + 1} из ${state.questions.length}`;

  elements.scoreCount.textContent = state.correct;

  // Прогресс

  elements.progressFill.style.width =
    `${(state.index / state.questions.length) * 100}%`;

  elements.progressTrack.setAttribute(
    "aria-valuenow",
    String(state.index)
  );

  // Текст вопроса

  elements.questionText.textContent = current.question;

  // Удаляем предыдущие варианты

  elements.answers.replaceChildren();

  // Сбрасываем обратную связь

  elements.feedback.hidden = true;
  elements.feedback.textContent = "";
  elements.feedback.className = "feedback";

  // Настраиваем кнопки

  elements.answerButton.hidden = false;
  elements.answerButton.disabled = true;

  elements.nextButton.hidden = true;

  // Создаём варианты ответов

  current.options.forEach((option, index) => {

    const label = document.createElement("label");
    label.className = "answer-option";
    label.dataset.index = String(index);

    // Радиокнопка

    const input = document.createElement("input");

    input.type = "radio";
    input.name = "answer";
    input.value = String(index);

    input.setAttribute(
      "aria-label",
      `${LETTERS[index]}. ${option.text}`
    );

    // Буква варианта

    const letter = document.createElement("span");

    letter.className = "option-letter";
    letter.textContent = LETTERS[index];

    // Текст ответа

    const text = document.createElement("span");

    text.className = "option-text";
    text.textContent = option.text;

    label.append(input, letter, text);

    // Обработка выбора

    label.addEventListener("click", () => {
      selectAnswer(index);
    });

    elements.answers.append(label);
  });

  // Перезапуск анимации карточки

  const card = document.getElementById("questionCard");

  card.style.animation = "none";

  requestAnimationFrame(() => {
    card.style.animation = "";
  });
}

/* =========================================
   9. ВЫБОР ОТВЕТА
========================================= */

function selectAnswer(index) {

  // Нельзя изменить ответ после проверки

  if (state.checked) return;

  state.selected = index;

  const labels =
    elements.answers.querySelectorAll(".answer-option");

  labels.forEach((label, optionIndex) => {

    const selected = optionIndex === index;

    label.classList.toggle("selected", selected);

    label.querySelector("input").checked = selected;
  });

  // Активируем кнопку проверки

  elements.answerButton.disabled = false;
}

/* =========================================
   10. ПРОВЕРКА ОТВЕТА
========================================= */

function checkAnswer(event) {

  event.preventDefault();

  // Защита от повторного нажатия

  if (state.checked || state.selected === null) {
    return;
  }

  state.checked = true;

  const current = state.questions[state.index];

  const chosen = current.options[state.selected];

  const isCorrect = chosen.isCorrect;

  // Начисление балла

  if (isCorrect) {
    state.correct += 1;
  }

  // Подсветка вариантов

  const labels =
    elements.answers.querySelectorAll(".answer-option");

  labels.forEach((label, index) => {

    const option = current.options[index];

    label.classList.add("locked");

    label.querySelector("input").disabled = true;

    label.classList.remove("selected");

    // Правильный ответ — зелёный

    if (option.isCorrect) {
      label.classList.add("correct");
    }

    // Неправильно выбранный — красный

    else if (index === state.selected) {
      label.classList.add("incorrect");
    }
  });

  // Обновление счётчика

  elements.scoreCount.textContent = state.correct;

  // Показываем результат ответа

  elements.feedback.hidden = false;

  elements.feedback.className =
    `feedback ${isCorrect ? "good" : "bad"}`;

  if (isCorrect) {

    elements.feedback.textContent =
      "Верно! Отличное знание праздничных традиций ✨";

  } else {

    const correctAnswer = current.options.find(
      option => option.isCorrect
    );

    elements.feedback.textContent =
      `Не совсем! Правильный ответ: ${correctAnswer.text}.`;
  }

  // Меняем кнопки

  elements.answerButton.hidden = true;

  elements.nextButton.hidden = false;

  // Звуковой эффект

  playTone(isCorrect);
}

/* =========================================
   11. СЛЕДУЮЩИЙ ВОПРОС
========================================= */

function nextQuestion() {

  // Нельзя перейти дальше без проверки

  if (!state.checked) return;

  state.index += 1;

  // Если вопросы закончились — результаты

  if (state.index >= state.questions.length) {

    showResults();

  } else {

    renderQuestion();
  }
}

/* =========================================
   12. ИТОГОВЫЙ ЭКРАН
========================================= */

function showResults() {

  const total = state.questions.length;

  const wrong = total - state.correct;

  const percent = Math.round(
    (state.correct / total) * 100
  );

  // Числовые результаты

  elements.percentValue.textContent = `${percent}%`;

  elements.correctTotal.textContent = state.correct;

  elements.wrongTotal.textContent = wrong;

  // Круговая диаграмма

  elements.scoreRing.style.setProperty(
    "--score",
    `${percent}%`
  );

  // Завершённый прогресс

  elements.progressFill.style.width = "100%";

  elements.progressTrack.setAttribute(
    "aria-valuenow",
    String(total)
  );

  // Поздравление в зависимости от результата

  if (percent === 100) {

    elements.resultMessage.textContent =
      "Невероятно! Вы настоящий знаток новогодних и рождественских традиций. Пусть праздники будут такими же яркими!";

  } else if (percent >= 75) {

    elements.resultMessage.textContent =
      "Прекрасный результат! Вы отлично разбираетесь в зимних праздниках. До идеального результата — всего пара шагов!";

  } else if (percent >= 50) {

    elements.resultMessage.textContent =
      "Очень достойно! Вы знаете немало праздничных традиций. Самое время поделиться интересными фактами с близкими.";

  } else {

    elements.resultMessage.textContent =
      "Это только начало праздничного путешествия! Попробуйте ещё раз — и откройте для себя новые зимние традиции.";
  }

  showScreen(elements.resultScreen);
}

/* =========================================
   13. ЗВУКОВЫЕ ЭФФЕКТЫ

   Используется встроенный Web Audio API.
   Никакие аудиофайлы не нужны.
========================================= */

function playTone(isCorrect) {

  if (!state.soundEnabled) return;

  try {

    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    if (!state.audioContext) {
      state.audioContext = new AudioContextClass();
    }

    const context = state.audioContext;

    if (context.state === "suspended") {
      context.resume();
    }

    const oscillator = context.createOscillator();

    const gain = context.createGain();

    oscillator.connect(gain);

    gain.connect(context.destination);

    const now = context.currentTime;

    oscillator.type = "sine";

    // Разные частоты для правильного и неправильного ответа

    oscillator.frequency.setValueAtTime(
      isCorrect ? 660 : 220,
      now
    );

    if (isCorrect) {

      oscillator.frequency.exponentialRampToValueAtTime(
        880,
        now + 0.13
      );
    }

    gain.gain.setValueAtTime(0.0001, now);

    gain.gain.exponentialRampToValueAtTime(
      0.12,
      now + 0.02
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + 0.22
    );

    oscillator.start(now);

    oscillator.stop(now + 0.24);

  } catch (error) {

    // При блокировке звука викторина продолжает работать.
  }
}

/* =========================================
   14. ВКЛЮЧЕНИЕ И ВЫКЛЮЧЕНИЕ ЗВУКА
========================================= */

function toggleSound() {

  state.soundEnabled = !state.soundEnabled;

  elements.soundToggle.setAttribute(
    "aria-pressed",
    String(state.soundEnabled)
  );

  elements.soundToggle.setAttribute(
    "aria-label",
    state.soundEnabled
      ? "Выключить звуковые эффекты"
      : "Включить звуковые эффекты"
  );

  elements.soundIcon.textContent =
    state.soundEnabled ? "♫" : "♪";

  elements.soundText.textContent =
    state.soundEnabled
      ? "Звук включён"
      : "Звук выключен";
}

/* =========================================
   15. СОЗДАНИЕ ПАДАЮЩЕГО СНЕГА
========================================= */

function createSnow() {

  const fragment = document.createDocumentFragment();

  const symbols = ["•", "✧", "❄"];

  for (let i = 0; i < 42; i++) {

    const flake = document.createElement("span");

    flake.className = "snowflake";

    flake.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    flake.style.left = `${Math.random() * 100}%`;

    flake.style.fontSize =
      `${7 + Math.random() * 10}px`;

    flake.style.animationDuration =
      `${12 + Math.random() * 19}s`;

    flake.style.animationDelay =
      `${-Math.random() * 25}s`;

    flake.style.opacity =
      String(0.18 + Math.random() * 0.42);

    fragment.append(flake);
  }

  elements.snowLayer.append(fragment);
}

/* =========================================
   16. ОБРАБОТЧИКИ СОБЫТИЙ
========================================= */

elements.startButton.addEventListener(
  "click",
  startQuiz
);

elements.restartButton.addEventListener(
  "click",
  startQuiz
);

elements.answerForm.addEventListener(
  "submit",
  checkAnswer
);

elements.nextButton.addEventListener(
  "click",
  nextQuestion
);

elements.soundToggle.addEventListener(
  "click",
  toggleSound
);

/* Запускаем декоративный снег */

createSnow();

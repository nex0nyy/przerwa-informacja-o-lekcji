const STORAGE_KEY = 'przerwa-schedule';
const LEGACY_STORAGE_KEYS = ['peremena-schedule-v2', 'peremena-schedule-v1'];
const LANGUAGE_STORAGE_KEY = 'peremena-language-v2';
const THEME_STORAGE_KEY = 'przerwa-theme-v1';
const WEEKEND_VISIBILITY_KEY = 'przerwa-weekend-visibility-v1';
const CUSTOM_COLOR_STORAGE_KEY = 'przerwa-custom-color-v1';
const BACKGROUND_DB_NAME = 'przerwa-custom-background';
const BACKGROUND_STORE_NAME = 'backgrounds';
const NOTIFICATION_PROMPT_DISMISSED_KEY = 'przerwa-notification-prompt-dismissed';
const TEXT = {
  ru: {
    brand: 'перемена', siteTitle: 'Перемена — расписание', description: 'Твоё расписание уроков и таймер до звонка. Работает офлайн.',
    home: 'Przerwa — strona główna', editSchedule: 'Изменить расписание', install: 'Установить приложение',
    todayLabel: 'ТВОЙ ШКОЛЬНЫЙ ДЕНЬ', anotherDay: 'РАСПИСАНИЕ НА ДЕНЬ', pageTitle: 'Расписание',
    dashboardLabel: 'Текущий урок и расписание', countdownLabel: 'Осталось времени', dayPlan: 'ПЛАН НА ДЕНЬ', lessonsHeading: 'Уроки', change: 'Изменить',
    completionSummary: 'Пройдено {done} из {total}', moreLessons: 'Ещё {count} урока · до {end}', showLess: 'Свернуть',
    emptyDay: 'На этот день пока ничего не запланировано.', addLessons: 'Добавить уроки', tagline: 'Твоё расписание. Твой ритм.',
    settings: 'НАСТРОЙКА', editorTitle: 'Моё расписание', close: 'Закрыть', languageLabel: 'Язык', weekdayLabel: 'День недели',
    showSaturday: 'Показывать субботу', showSunday: 'Показывать воскресенье',
    railNavigation: 'Навигация', railHome: 'В начало', railDays: 'Дни недели', railSchedule: 'Список уроков', railSettings: 'Настройки расписания',
    timeHeading: 'Время · кабинет', addLesson: 'Добавить урок', resetExample: 'Вернуть исходное расписание', save: 'Сохранить',
    subject: 'Предмет', room: 'Кабинет · преподаватель', start: 'Начало', end: 'Конец', cancelled: 'Урок отменён',
    removeLesson: 'Удалить урок {number}', subjectNumber: 'Предмет, урок {number}',
    startNumber: 'Начало урока {number}', endNumber: 'Конец урока {number}', roomNumber: 'Кабинет, урок {number}',
    today: 'ТВОЙ ШКОЛЬНЫЙ ДЕНЬ', selectedDay: 'РАСПИСАНИЕ НА ДЕНЬ', lessonNow: 'ИДЁТ УРОК',
    lessonRemaining: 'До конца урока', lessonNumber: 'Урок {number}', breakNow: 'ПЕРЕМЕНА',
    breakRemaining: 'До следующего урока', breakTitle: 'Можно выдохнуть', next: 'Дальше · {subject} в {time}',
    beforeStart: 'ДО НАЧАЛА', firstBell: 'До первого звонка', startsAt: 'Начало в {time}',
    done: 'УРОКИ ЗАКОНЧИЛИСЬ', doneCaption: 'На сегодня всё', free: 'Свободен!', lastEnded: 'Последний урок закончился в {time}',
    quiet: 'ТИШИНА', noLessons: 'День без уроков', addIfNeeded: 'Добавь занятия, если они появятся',
    connectionOnline: 'Можно без сети', connectionOffline: 'Офлайн готов', offlineUnavailable: 'Офлайн-режим недоступен',
    overlap: 'Проверь время: уроки не должны пересекаться', saveFailed: 'Не удалось сохранить расписание на этом устройстве',
    saved: 'Расписание сохранено на устройстве', resetLoaded: 'Исходное расписание загружено. Нажми «Сохранить»', installed: 'Приложение установлено',
    lessonStarted: 'Урок начался', breakStarted: 'Началась перемена', lessonsDone: 'Уроки на сегодня закончились',
    reminderTitle: 'До урока 5 минут', reminderDetail: '{subject} · начало в {time}',
    notificationTitle: 'Уведомления об уроках', notificationDescription: 'Напомню о скором уроке и покажу, что будет дальше.',
    notificationEnable: 'Включить уведомления', notificationLater: 'Может быть позже',
    notificationIosInstall: 'На iPhone сначала добавь Przerwa на экран «Домой»: Safari → Поделиться → На экран «Домой». Затем открой установленное приложение и включи уведомления здесь.',
    notificationLimit: 'Уведомления из расписания приходят, пока приложение открыто. Чтобы получать их после закрытия, нужен сервер push-уведомлений.',
    notificationUnsupported: 'Этот браузер не поддерживает уведомления. Открой приложение в Safari на iPhone или Chrome на Android.',
    notificationGranted: 'Уведомления включены', notificationDenied: 'Разрешение отключено в настройках браузера',
    notificationNeedInstall: 'Сначала установи приложение на экран «Домой»',
    themeLabel: 'Тема оформления', themeDark: 'Тёмная', themeLiquid: 'Liquid Glass', themeAurora: 'Неон', themePastel: 'Пастель', themeCustom: 'Своя тема',
    customColorLabel: 'Свой RGB-цвет', backgroundLabel: 'Свой фон', backgroundHelp: 'Статичное изображение, до 6 МБ. Анимированные файлы не поддерживаются.',
    chooseBackground: 'Выбрать изображение', removeBackground: 'Убрать фон', backgroundInvalid: 'Выбери статичное изображение PNG, JPEG, WebP, AVIF или BMP до 6 МБ.',
    backgroundAnimated: 'Похоже, изображение анимированное. Выбери статичный файл.', backgroundSaved: 'Фон сохранён на устройстве', backgroundRemoved: 'Свой фон удалён', backgroundStorageError: 'Не удалось сохранить фон. Попробуй изображение меньшего размера.',
    days: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'],
    daysShort: ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'],
    sample: ['Математика', 'Русский язык', 'Информатика', 'История', 'Английский язык', 'Физкультура', 'Биология'],
  },
  pl: {
    brand: 'przerwa', siteTitle: 'Przerwa — plan lekcji', description: 'Plan lekcji i odliczanie do dzwonka. Działa offline.',
    home: 'Przerwa — strona główna', editSchedule: 'Edytuj plan lekcji', install: 'Zainstaluj aplikację',
    todayLabel: 'TWÓJ PLAN NA DZIŚ', anotherDay: 'PLAN NA WYBRANY DZIEŃ', pageTitle: 'Plan lekcji',
    dashboardLabel: 'Bieżąca lekcja i plan', countdownLabel: 'Pozostały czas', dayPlan: 'PLAN DNIA', lessonsHeading: 'Lekcje', change: 'Edytuj',
    completionSummary: 'Zrealizowano {done} z {total}', moreLessons: 'Jeszcze {count} lekcji · do {end}', showLess: 'Pokaż mniej',
    emptyDay: 'Na ten dzień nie zaplanowano jeszcze lekcji.', addLessons: 'Dodaj lekcje', tagline: '© 2026 nex0nyy copyright reserved',
    settings: 'USTAWIENIA', editorTitle: 'Mój plan lekcji', close: 'Zamknij', languageLabel: 'Język', weekdayLabel: 'Dzień tygodnia',
    showSaturday: 'Pokaż sobotę', showSunday: 'Pokaż niedzielę',
    railNavigation: 'Nawigacja', railHome: 'Początek', railDays: 'Dni tygodnia', railSchedule: 'Lista lekcji', railSettings: 'Ustawienia planu',
    timeHeading: 'Godziny · sala', addLesson: 'Dodaj lekcję', resetExample: 'Przywróć plan początkowy', save: 'Zapisz',
    subject: 'Przedmiot', room: 'Sala · nauczyciel', start: 'Początek', end: 'Koniec', cancelled: 'Lekcja odwołana',
    removeLesson: 'Usuń lekcję {number}', subjectNumber: 'Przedmiot, lekcja {number}',
    startNumber: 'Początek lekcji {number}', endNumber: 'Koniec lekcji {number}', roomNumber: 'Sala, lekcja {number}',
    today: 'TWÓJ PLAN NA DZIŚ', selectedDay: 'PLAN NA WYBRANY DZIEŃ', lessonNow: 'LEKCJA TRWA',
    lessonRemaining: 'Do końca lekcji', lessonNumber: 'Lekcja {number}', breakNow: 'PRZERWA',
    breakRemaining: 'Do następnej lekcji', breakTitle: 'Chwila oddechu', next: 'Następnie · {subject} o {time}',
    beforeStart: 'PRZED LEKCJAMI', firstBell: 'Do pierwszego dzwonka', startsAt: 'Początek o {time}',
    done: 'KONIEC LEKCJI', doneCaption: 'Na dziś koniec', free: 'Wolne!', lastEnded: 'Ostatnia lekcja skończyła się o {time}',
    quiet: 'PUSTY PLAN', noLessons: 'Dzień bez lekcji', addIfNeeded: 'Dodaj zajęcia, jeśli się pojawią',
    connectionOnline: 'Działa offline', connectionOffline: 'Gotowe offline', offlineUnavailable: 'Tryb offline niedostępny',
    overlap: 'Sprawdź godziny: lekcje nie mogą się nakładać', saveFailed: 'Nie udało się zapisać planu na tym urządzeniu',
    saved: 'Plan zapisany na urządzeniu', resetLoaded: 'Plan początkowy wczytany. Kliknij „Zapisz”', installed: 'Aplikacja zainstalowana',
    lessonStarted: 'Lekcja się zaczęła', breakStarted: 'Zaczęła się przerwa', lessonsDone: 'Koniec lekcji na dziś',
    reminderTitle: 'Lekcja za 5 minut', reminderDetail: '{subject} · początek o {time}',
    notificationTitle: 'Powiadomienia o lekcjach', notificationDescription: 'Przypomnę o zbliżającej się lekcji i pokażę, co będzie dalej.',
    notificationEnable: 'Włącz powiadomienia', notificationLater: 'Może później',
    notificationIosInstall: 'Na iPhonie najpierw dodaj Przerwa do ekranu początkowego: Safari → Udostępnij → Do ekranu początkowego. Następnie otwórz zainstalowaną aplikację i włącz tu powiadomienia.',
    notificationLimit: 'Powiadomienia z planu przychodzą, gdy aplikacja jest otwarta. Do powiadomień po jej zamknięciu potrzebny jest serwer push.',
    notificationUnsupported: 'Ta przeglądarka nie obsługuje powiadomień. Otwórz aplikację w Safari na iPhonie lub Chrome na Androidzie.',
    notificationGranted: 'Powiadomienia są włączone', notificationDenied: 'Zezwolenie jest wyłączone w ustawieniach przeglądarki',
    notificationNeedInstall: 'Najpierw dodaj aplikację do ekranu początkowego',
    themeLabel: 'Motyw', themeDark: 'Ciemny', themeLiquid: 'Liquid Glass', themeAurora: 'Neon', themePastel: 'Pastelowy', themeCustom: 'Własny motyw',
    customColorLabel: 'Własny kolor RGB', backgroundLabel: 'Własne tło', backgroundHelp: 'Statyczny obraz, do 6 MB. Animowane pliki nie są obsługiwane.',
    chooseBackground: 'Wybierz obraz', removeBackground: 'Usuń tło', backgroundInvalid: 'Wybierz statyczny obraz PNG, JPEG, WebP, AVIF lub BMP do 6 MB.',
    backgroundAnimated: 'Wygląda na to, że obraz jest animowany. Wybierz statyczny plik.', backgroundSaved: 'Tło zapisane na urządzeniu', backgroundRemoved: 'Własne tło usunięte', backgroundStorageError: 'Nie udało się zapisać tła. Wybierz mniejszy obraz.',
    days: ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'],
    daysShort: ['PON', 'WT', 'ŚR', 'CZW', 'PT', 'SOB', 'ND'],
    sample: ['Matematyka', 'Język polski', 'Informatyka', 'Historia', 'Język angielski', 'Wychowanie fizyczne', 'Biologia'],
  },
};

const CUSTOM_SETTINGS = window.PRZERWA_CUSTOM && typeof window.PRZERWA_CUSTOM === 'object'
  ? window.PRZERWA_CUSTOM
  : {};
if (typeof CUSTOM_SETTINGS.footer === 'string') {
  TEXT.ru.tagline = CUSTOM_SETTINGS.footer;
  TEXT.pl.tagline = CUSTOM_SETTINGS.footer;
}

function loadLanguage() {
  try {
    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (savedLanguage === 'ru' || savedLanguage === 'pl') return savedLanguage;
    return CUSTOM_SETTINGS.defaultLanguage === 'ru' ? 'ru' : 'pl';
  } catch {
    return CUSTOM_SETTINGS.defaultLanguage === 'ru' ? 'ru' : 'pl';
  }
}

function loadTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'lavender') return 'liquid';
    return ['dark', 'liquid', 'aurora', 'pastel', 'custom'].includes(savedTheme) ? savedTheme : 'dark';
  } catch {
    return 'dark';
  }
}

function loadCustomColor() {
  try {
    const savedColor = localStorage.getItem(CUSTOM_COLOR_STORAGE_KEY);
    return /^#[\da-f]{6}$/i.test(savedColor || '') ? savedColor : '#d7f45b';
  } catch {
    return '#d7f45b';
  }
}

function loadWeekendVisibility() {
  try {
    const saved = JSON.parse(localStorage.getItem(WEEKEND_VISIBILITY_KEY));
    return { saturday: saved?.saturday !== false, sunday: saved?.sunday === true };
  } catch {
    return { saturday: true, sunday: false };
  }
}

let language = loadLanguage();
let theme = loadTheme();
let customColor = loadCustomColor();
let weekendVisibility = loadWeekendVisibility();
let customBackgroundUrl = '';
let DAY_NAMES = TEXT[language].days;
let DAY_SHORT = TEXT[language].daysShort;

function t(key, values = {}) {
  return (TEXT[language][key] || key).replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
}

function createSubjectIcon(subject) {
  const normalized = String(subject).toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const kind = /matem|math/.test(normalized) ? 'math'
    : /hist/.test(normalized) ? 'history'
      : /ang|english|jezyk|język|polski|polish/.test(normalized) ? 'language'
        : /informat|system|technik|computer/.test(normalized) ? 'technology'
          : /fizy|chem|biol|science/.test(normalized) ? 'science'
            : /geograf|geog/.test(normalized) ? 'geography'
              : /wf|wychowanie fizyczne|sport/.test(normalized) ? 'sport' : 'language';
  const paths = {
    math: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2m-8 3h2m4 0h2"/>',
    history: '<path d="M3 9h18M5 9v9m4-9v9m6-9v9m4-9v9M3 20h18M12 4 3 8h18z"/>',
    language: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22zM4 5.5v14A2.5 2.5 0 0 1 6.5 17H20"/>',
    technology: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
    science: '<path d="M9 3h6m-5 0v6l-5.5 9.2A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.8L14 9V3M8 16h8"/>',
    geography: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    sport: '<path d="m4 17 5-5 3 3 7-8M14 7h5v5"/>',
  };
  const icon = document.createElement('span');
  icon.className = `lesson-subject-icon is-${kind}`;
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = `<svg viewBox="0 0 24 24" focusable="false">${paths[kind]}</svg>`;
  return icon;
}

function makeDefaultSchedule() {
  const dayLessons = [
    [
      ['08:15', '09:00', 'Język polski', '204 · Cieślak Katarzyna'],
      ['09:10', '09:55', 'urządzenia techniki komputerowej', 'in1 · Kys Jakub'],
      ['10:05', '10:50', 'administrowanie systemami operacyjnymi [er]', 'in2 · Prusisz Marcin'],
      ['11:05', '11:50', 'administrowanie systemami operacyjnymi [er]', 'in2 · Prusisz Marcin'],
      ['12:00', '12:45', 'eksploatacja urządzeń techniki komputerowej [er]', 'in1 · Kys Jakub'],
      ['12:55', '13:40', 'eksploatacja urządzeń techniki komputerowej [er]', 'in1 · Kys Jakub'],
      ['13:55', '14:40', 'bezpieczeństwo i higiena pracy', '204 · Banat Dariusz'],
      ['14:50', '15:35', 'Wychowanie fizyczne ICH', 'sg1 · Wójtowicz Aleksander'],
    ],
    [
      ['08:15', '09:00', 'Biznes i zarządzanie', '202 · Błoch Marta'],
      ['09:10', '09:55', 'Fizyka', '113 · Banat Dariusz'],
      ['10:05', '10:50', 'Matematyka', '205 · Jakubowska Joanna'],
      ['11:05', '11:50', 'Historia', '201 · Błoch Agnieszka'],
      ['12:00', '12:45', 'Język polski', '204 · Cieślak Katarzyna'],
      ['12:55', '13:40', 'Język polski', '204 · Cieślak Katarzyna'],
      ['13:55', '14:40', 'Geografia', '115 · Ludwiśniak Joanna'],
    ],
    [
      ['08:15', '09:00', 'urządzenia techniki komputerowej', 'in1 · Kys Jakub'],
      ['09:10', '09:55', 'Matematyka', '205 · Jakubowska Joanna'],
      ['10:05', '10:50', 'urządzenia techniki komputerowej', 'in1 · Kys Jakub'],
      ['11:05', '11:50', 'Filozofia', '212 · Błoch Agnieszka'],
      ['12:00', '12:45', 'Zajęcia z wychowawcą', '212 · Błoch Agnieszka'],
      ['12:55', '13:40', 'systemy operacyjne', 'in2 · Prusisz Marcin'],
      ['13:55', '14:40', 'Biologia', '217 · Chemerys Svitlana'],
    ],
    [
      ['08:15', '09:00', 'Informatyka [g1]', 'in2 · Prusisz Marcin'],
      ['09:10', '09:55', 'Informatyka [g1]', 'in2 · Prusisz Marcin'],
      ['10:05', '10:50', 'Chemia', '212 · Matusiak Eliza'],
      ['11:05', '11:50', 'Edukacja dla bezpieczeństwa', '202 · Błoch Marta'],
      ['12:00', '12:45', 'Matematyka', '205 · Jakubowska Joanna'],
      ['12:55', '13:40', 'rysunek techniczny', 'w3 · Banat Dariusz'],
    ],
    [
      ['08:15', '09:00', 'Język angielski [g1]', '210 · Hans Marta'],
      ['09:10', '09:55', 'Język angielski [g1]', '210 · Hans Marta'],
      ['10:05', '10:50', 'systemy operacyjne', 'in2 · Prusisz Marcin'],
      ['11:05', '11:50', 'Wychowanie fizyczne ICH', 'Wójtowicz Aleksander'],
      ['12:00', '12:45', 'Wychowanie fizyczne ICH', 'Wójtowicz Aleksander'],
      ['12:55', '13:40', 'Język niemiecki Niem', '103 · Długosz Iwona'],
      ['13:55', '14:40', 'Język niemiecki Niem', '103 · Długosz Iwona'],
    ],
  ];

  return Object.fromEntries(TEXT.ru.days.map((_, dayIndex) => [
    String(dayIndex), (dayLessons[dayIndex] || []).map(([start, end, subject, room]) => ({ start, end, subject, room, cancelled: false })),
  ]));
}

function loadSchedule() {
  for (const key of [STORAGE_KEY, ...LEGACY_STORAGE_KEYS]) {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (!saved || typeof saved !== 'object' || !TEXT.ru.days.some((_, index) => Array.isArray(saved[index]))) continue;
      const migrated = Object.fromEntries(TEXT.ru.days.map((_, index) => [String(index), Array.isArray(saved[index])
        ? saved[index].map((lesson) => ({ ...lesson, room: lesson.room || '', cancelled: Boolean(lesson.cancelled) }))
        : []]));
      if (key !== STORAGE_KEY) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        } catch { /* Keep the original schedule available if storage is full. */ }
      }
      return migrated;
    } catch { /* Try the next known key before using the starter schedule. */ }
  }
  return makeDefaultSchedule();
}

let schedule = loadSchedule();
const currentWeekday = (new Date().getDay() + 6) % 7;
let selectedDay = currentWeekday < 6 ? currentWeekday : 0;
let editorDay = selectedDay;
let editorDraft = null;
let toastTimeout;
let renderedLessonState = '';
let lastNotifiedTimerState = null;
let showAllLessons = false;
const notifiedReminders = new Set();

const elements = {
  brandName: document.querySelector('#brand-name'),
  description: document.querySelector('meta[name="description"]'),
  dayTabs: document.querySelector('#day-tabs'),
  dateLabel: document.querySelector('#date-label'),
  todayLabel: document.querySelector('#today-label'),
  scheduleDayName: document.querySelector('#schedule-day-name'),
  lessonList: document.querySelector('#lesson-list'),
  moreLessonsButton: document.querySelector('#more-lessons-button'),
  emptyState: document.querySelector('#empty-state'),
  lessonCounter: document.querySelector('#lesson-counter'),
  timerState: document.querySelector('#timer-state'),
  timerCaption: document.querySelector('#timer-caption'),
  timerTitle: document.querySelector('#timer-title'),
  timerMeta: document.querySelector('#timer-meta'),
  countdown: document.querySelector('#countdown'),
  progressTrack: document.querySelector('#progress-track'),
  progressBar: document.querySelector('#progress-bar'),
  progressStart: document.querySelector('#progress-start'),
  progressEnd: document.querySelector('#progress-end'),
  timerPanel: document.querySelector('#timer-panel'),
  timerFooter: document.querySelector('.timer-footer'),
  completionSummary: document.querySelector('#completion-summary'),
  completionLabel: document.querySelector('#completion-label'),
  completionSegments: document.querySelector('#completion-segments'),
  clockLabel: document.querySelector('#clock-label'),
  dialog: document.querySelector('#editor-dialog'),
  editorDay: document.querySelector('#editor-day'),
  showSaturday: document.querySelector('#show-saturday'),
  showSunday: document.querySelector('#show-sunday'),
  editorRows: document.querySelector('#editor-rows'),
  languageOptions: [...document.querySelectorAll('[data-language]')],
  themeOptions: [...document.querySelectorAll('[data-theme-option]')],
  themeColorPicker: document.querySelector('#theme-color-picker'),
  themeBackgroundUpload: document.querySelector('#theme-background-upload'),
  removeBackgroundButton: document.querySelector('#remove-background-button'),
  installButton: document.querySelector('#install-button'),
  notificationButton: document.querySelector('#notification-button'),
  notificationDialog: document.querySelector('#notification-dialog'),
  notificationDescription: document.querySelector('#notification-description'),
  notificationPlatformNote: document.querySelector('#notification-platform-note'),
  notificationEnable: document.querySelector('#notification-enable'),
  notificationLater: document.querySelector('#notification-later'),
  connection: document.querySelector('.connection'),
  connectionLabel: document.querySelector('#connection-label'),
  toast: document.querySelector('#toast'),
  islandTitle: document.querySelector('#island-title'),
  islandDetail: document.querySelector('#island-detail'),
};

function applyLanguage() {
  DAY_NAMES = TEXT[language].days;
  DAY_SHORT = TEXT[language].daysShort;
  document.documentElement.lang = language;
  document.title = t('siteTitle');
  elements.description.content = t('description');
  elements.brandName.firstChild.textContent = t('brand');
  elements.brandName.parentElement.setAttribute('aria-label', t('home'));
  document.querySelector('#edit-button').setAttribute('aria-label', t('editSchedule'));
  document.querySelector('#edit-button').title = t('editSchedule');
  document.querySelector('.close-button').setAttribute('aria-label', t('close'));
  elements.installButton.setAttribute('aria-label', t('install'));
  elements.installButton.title = t('install');
  elements.notificationButton.setAttribute('aria-label', t('notificationTitle'));
  elements.notificationButton.title = t('notificationTitle');
  document.querySelector('.notification-close').setAttribute('aria-label', t('close'));
  elements.dayTabs.setAttribute('aria-label', t('weekdayLabel'));
  document.querySelectorAll('[data-rail-label]').forEach((button) => {
    const label = t(`rail${button.dataset.railLabel[0].toUpperCase()}${button.dataset.railLabel.slice(1)}`);
    button.setAttribute('aria-label', label);
    button.title = label;
  });
  elements.languageOptions.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
    const languageName = button.querySelector('[data-language-name]');
    if (languageName) languageName.textContent = CUSTOM_SETTINGS.languageNames?.[button.dataset.language]
      || (button.dataset.language === 'ru' ? 'Русский' : 'Polski');
  });
  elements.notificationEnable.textContent = t('notificationEnable');
  elements.notificationLater.textContent = t('notificationLater');
  elements.themeOptions.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.themeOption === theme));
    const label = button.querySelector('[data-theme-label]');
    if (label) label.textContent = t(`theme${button.dataset.themeOption[0].toUpperCase()}${button.dataset.themeOption.slice(1)}`);
  });
  if (elements.notificationDialog.open) updateNotificationDialog();
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    element.setAttribute('aria-label', t(element.dataset.i18nAria));
  });
  elements.showSaturday.checked = weekendVisibility.saturday;
  elements.showSunday.checked = weekendVisibility.sunday;
  if (elements.editorDay.options.length) renderEditorDayOptions();
  if (elements.editorRows.children.length) labelEditorRows();
  renderAll();
  updateConnection();
}

function setTheme(nextTheme) {
  if (!['dark', 'liquid', 'aurora', 'pastel', 'custom'].includes(nextTheme)) return;
  theme = nextTheme;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = ({
    dark: '#101114',
    liquid: '#f1effb',
    aurora: '#10101b',
    pastel: '#edf3ff',
    custom: customColor,
  })[theme];
  applyCustomColor();
  if (elements.themeColorPicker) elements.themeColorPicker.value = customColor;
  elements.themeOptions.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.themeOption === theme));
  });
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch { /* Theme still applies for the current session. */ }
}

function applyCustomColor() {
  const hex = customColor.slice(1);
  const red = Number.parseInt(hex.slice(0, 2), 16);
  const green = Number.parseInt(hex.slice(2, 4), 16);
  const blue = Number.parseInt(hex.slice(4, 6), 16);
  const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
  document.documentElement.style.setProperty('--user-accent', customColor);
  document.documentElement.style.setProperty('--user-accent-rgb', `${red}, ${green}, ${blue}`);
  document.documentElement.style.setProperty('--user-accent-ink', luminance > 0.58 ? '#181721' : '#fff');
  document.documentElement.style.setProperty('--user-background-image', customBackgroundUrl ? `url("${customBackgroundUrl}")` : 'none');
  document.body.classList.toggle('has-custom-background', Boolean(customBackgroundUrl));
  elements.removeBackgroundButton.hidden = !customBackgroundUrl;
}

function openBackgroundDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(BACKGROUND_DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(BACKGROUND_STORE_NAME);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function storeBackground(blob) {
  const database = await openBackgroundDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(BACKGROUND_STORE_NAME, 'readwrite');
    transaction.objectStore(BACKGROUND_STORE_NAME).put(blob, 'active');
    transaction.oncomplete = () => { database.close(); resolve(); };
    transaction.onerror = () => { database.close(); reject(transaction.error); };
    transaction.onabort = () => { database.close(); reject(transaction.error); };
  });
}

async function readBackground() {
  const database = await openBackgroundDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(BACKGROUND_STORE_NAME, 'readonly');
    const request = transaction.objectStore(BACKGROUND_STORE_NAME).get('active');
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => database.close();
    transaction.onerror = () => { database.close(); reject(transaction.error); };
  });
}

async function deleteBackground() {
  const database = await openBackgroundDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(BACKGROUND_STORE_NAME, 'readwrite');
    transaction.objectStore(BACKGROUND_STORE_NAME).delete('active');
    transaction.oncomplete = () => { database.close(); resolve(); };
    transaction.onerror = () => { database.close(); reject(transaction.error); };
  });
}

async function clearCustomBackground() {
  try {
    await deleteBackground();
    if (customBackgroundUrl) URL.revokeObjectURL(customBackgroundUrl);
    customBackgroundUrl = '';
    applyCustomColor();
    showToast(t('backgroundRemoved'));
  } catch {
    showToast(t('backgroundStorageError'));
  }
}

async function restoreBackground() {
  try {
    const blob = await readBackground();
    if (!blob) return;
    customBackgroundUrl = URL.createObjectURL(blob);
    applyCustomColor();
  } catch {
    customBackgroundUrl = '';
  }
}

function gifFrameCount(bytes) {
  if (bytes.length < 13) return 0;
  const globalTableFlag = (bytes[10] & 0x80) !== 0;
  const globalTableSize = globalTableFlag ? 3 * (2 ** ((bytes[10] & 0x07) + 1)) : 0;
  let offset = 13 + globalTableSize;
  let frames = 0;

  while (offset < bytes.length) {
    const blockType = bytes[offset];
    if (blockType === 0x3b) break;
    if (blockType === 0x21) {
      offset += 2;
      while (offset < bytes.length) {
        const blockSize = bytes[offset];
        offset += 1;
        if (blockSize === 0) break;
        offset += blockSize;
      }
      continue;
    }
    if (blockType !== 0x2c || offset + 10 > bytes.length) return 0;

    frames += 1;
    const localTableFlag = (bytes[offset + 9] & 0x80) !== 0;
    const localTableSize = localTableFlag ? 3 * (2 ** ((bytes[offset + 9] & 0x07) + 1)) : 0;
    offset += 10 + localTableSize + 1;
    while (offset < bytes.length) {
      const blockSize = bytes[offset];
      offset += 1;
      if (blockSize === 0) break;
      offset += blockSize;
    }
  }
  return frames;
}

async function isAnimatedImage(file) {
  if ('ImageDecoder' in window) {
    try {
      const decoder = new ImageDecoder({ data: await file.arrayBuffer(), type: file.type });
      await decoder.tracks.ready;
      const animated = (decoder.tracks.selectedTrack?.frameCount || 1) > 1;
      decoder.close();
      return animated;
    } catch { /* Fall back to format-specific animation markers. */ }
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const text = new TextDecoder('latin1').decode(bytes);
  if (file.type === 'image/gif') return gifFrameCount(bytes) > 1;
  if (file.type === 'image/png' && text.includes('acTL')) return true;
  if (file.type === 'image/webp' && (text.includes('ANIM') || text.includes('ANMF'))) return true;
  if (file.type === 'image/avif' && text.includes('avis')) return true;
  return false;
}

async function saveBackgroundFile(file) {
  const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/bmp', 'image/gif'];
  if (!file || !allowedTypes.includes(file.type) || file.size > 6 * 1024 * 1024) {
    showToast(t('backgroundInvalid'));
    return;
  }
  if (await isAnimatedImage(file)) {
    showToast(t('backgroundAnimated'));
    return;
  }
  try {
    await createImageBitmap(file).then((bitmap) => bitmap.close());
    await storeBackground(file);
    if (customBackgroundUrl) URL.revokeObjectURL(customBackgroundUrl);
    customBackgroundUrl = URL.createObjectURL(file);
    applyCustomColor();
    showToast(t('backgroundSaved'));
  } catch {
    showToast(t('backgroundStorageError'));
  }
}

function dateForWeekday(index) {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  monday.setHours(12, 0, 0, 0);
  monday.setDate(monday.getDate() + index);
  return monday;
}

function formatTime(date) {
  return date.toLocaleTimeString(language === 'pl' ? 'pl-PL' : 'ru-RU', { hour: '2-digit', minute: '2-digit' });
}

function toMinutes(value) {
  const [hours, minutes] = String(value || '').split(':').map(Number);
  return (hours || 0) * 60 + (minutes || 0);
}

function sortedLessons(dayIndex = selectedDay) {
  return [...(schedule[String(dayIndex)] || [])]
    .filter((lesson) => lesson && lesson.start && lesson.end && lesson.subject)
    .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
}

function renderDate() {
  const today = new Date();
  const selectedDate = dateForWeekday(selectedDay);
  const locale = language === 'pl' ? 'pl-PL' : 'ru-RU';
  const dateText = selectedDate.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' });
  elements.dateLabel.textContent = `${dateText.charAt(0).toLocaleUpperCase(locale)}${dateText.slice(1)}`;
  elements.todayLabel.textContent = t(selectedDay === (today.getDay() + 6) % 7 ? 'today' : 'selectedDay');
}

function renderTabs() {
  elements.dayTabs.replaceChildren();
  const visibleDays = [0, 1, 2, 3, 4];
  if (weekendVisibility.saturday) visibleDays.push(5);
  if (weekendVisibility.sunday) visibleDays.push(6);
  elements.dayTabs.style.gridTemplateColumns = `repeat(${visibleDays.length}, minmax(0, 1fr))`;
  visibleDays.forEach((index) => {
    const day = DAY_NAMES[index];
    const button = document.createElement('button');
    button.className = 'day-tab';
    button.type = 'button';
    const weekday = document.createElement('span');
    weekday.className = 'day-label';
    weekday.textContent = DAY_SHORT[index];
    const date = document.createElement('span');
    date.className = 'day-date';
    date.textContent = String(dateForWeekday(index).getDate());
    button.append(weekday, date);
    button.setAttribute('aria-label', `${day}, ${date.textContent}`);
    button.setAttribute('aria-pressed', String(index === selectedDay));
    button.addEventListener('click', () => {
      selectedDay = index;
      showAllLessons = false;
      renderAll();
    });
    elements.dayTabs.append(button);
  });
}

function getDayStatus(lessons, now) {
  const minute = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  for (let index = 0; index < lessons.length; index += 1) {
    const lesson = lessons[index];
    const start = toMinutes(lesson.start);
    const end = toMinutes(lesson.end);
    if (minute >= start && minute < end) return { type: 'lesson', lesson, index, start, end };
    if (minute < start) {
      return index === 0
        ? { type: 'before', lesson, index, start, end }
        : { type: 'break', lesson, index, start, end, previous: lessons[index - 1] };
    }
  }
  return lessons.length ? { type: 'done', lesson: lessons.at(-1), index: lessons.length - 1 } : { type: 'empty' };
}

function getSelectedDayStatus(lessons, now) {
  if (!lessons.length) return { type: 'empty' };

  const selectedDate = dateForWeekday(selectedDay);
  const selectedDayKey = selectedDate.toDateString();
  const todayKey = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toDateString();
  if (selectedDayKey === todayKey) return getDayStatus(lessons, now);
  if (selectedDate > now) {
    return { type: 'before', lesson: lessons[0], index: 0, start: toMinutes(lessons[0].start), end: toMinutes(lessons[0].end), dayOffset: true };
  }
  return { type: 'done', lesson: lessons.at(-1), index: lessons.length - 1 };
}

function updateTimer() {
  const lessons = sortedLessons().filter((lesson) => !lesson.cancelled);
  const now = new Date();
  const selectedDate = dateForWeekday(selectedDay);
  const status = getSelectedDayStatus(lessons, now);
  elements.clockLabel.textContent = formatTime(now);
  elements.scheduleDayName.textContent = DAY_NAMES[selectedDay].toLocaleLowerCase(language === 'pl' ? 'pl-PL' : 'ru-RU');
  elements.lessonCounter.textContent = lessons.length ? `${String(Math.max(0, status.index ?? 0) + 1).padStart(2, '0')} / ${String(lessons.length).padStart(2, '0')}` : '';
  elements.progressTrack.hidden = true;
  elements.timerFooter.hidden = true;
  elements.completionSummary.hidden = status.type !== 'done';
  elements.timerPanel.classList.toggle('is-done', status.type === 'done');
  elements.timerPanel.classList.toggle('is-active-lesson', status.type === 'lesson');
  elements.timerPanel.classList.toggle('is-break', status.type === 'break' || status.type === 'before');
  elements.progressBar.style.width = '0%';

  if (status.type === 'lesson') {
    const end = new Date(now);
    end.setHours(Math.floor(status.end / 60), status.end % 60, 0, 0);
    const start = new Date(now);
    start.setHours(Math.floor(status.start / 60), status.start % 60, 0, 0);
    const total = end - start;
    const remaining = Math.max(0, end - now);
    const elapsed = Math.max(0, now - start);
    elements.timerState.textContent = t('lessonNow');
    elements.timerCaption.textContent = t('lessonRemaining');
    elements.timerTitle.textContent = status.lesson.subject;
    elements.timerMeta.textContent = `${t('lessonNumber', { number: status.index + 1 })}${status.lesson.room ? ` · ${status.lesson.room}` : ''}`;
    elements.countdown.textContent = formatRemaining(remaining);
    elements.progressTrack.hidden = false;
    elements.timerFooter.hidden = false;
    elements.progressBar.style.width = `${Math.min(100, total ? (elapsed / total) * 100 : 0)}%`;
    elements.progressStart.textContent = status.lesson.start;
    elements.progressEnd.textContent = status.lesson.end;
  } else if (status.type === 'break' || status.type === 'before') {
    const target = new Date(status.dayOffset ? selectedDate : now);
    target.setHours(Math.floor(status.start / 60), status.start % 60, 0, 0);
    const remaining = Math.max(0, target - now);
    elements.timerState.textContent = t(status.type === 'break' ? 'breakNow' : 'beforeStart');
    elements.timerCaption.textContent = t(status.type === 'break' ? 'breakRemaining' : 'firstBell');
    elements.timerTitle.textContent = status.type === 'break' ? t('breakTitle') : status.lesson.subject;
    elements.timerMeta.textContent = status.type === 'break'
      ? t('next', { subject: status.lesson.subject, time: status.lesson.start })
      : `${t('startsAt', { time: status.lesson.start })}${status.lesson.room ? ` · ${status.lesson.room}` : ''}`;
    elements.countdown.textContent = formatRemaining(remaining);
  } else if (status.type === 'done') {
    elements.timerState.textContent = t('done');
    elements.timerCaption.textContent = t('doneCaption');
    elements.timerTitle.textContent = t('free');
    elements.timerMeta.textContent = t('lastEnded', { time: status.lesson.end });
    elements.countdown.textContent = '✓';
    elements.completionLabel.textContent = t('completionSummary', { done: lessons.length, total: lessons.length });
    if (elements.completionSegments.childElementCount !== lessons.length) {
      elements.completionSegments.replaceChildren();
      lessons.forEach(() => {
        const segment = document.createElement('span');
        segment.className = 'is-complete';
        elements.completionSegments.append(segment);
      });
      elements.completionSegments.style.gridTemplateColumns = `repeat(${lessons.length}, minmax(0, 1fr))`;
    }
  } else {
    elements.timerState.textContent = t('quiet');
    elements.timerCaption.textContent = t('noLessons');
    elements.timerTitle.textContent = t('noLessons');
    elements.timerMeta.textContent = t('addIfNeeded');
    elements.countdown.textContent = '—';
  }
}

function formatRemaining(milliseconds) {
  const seconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  return hours > 0
    ? `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`
    : `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
}

function renderLessons() {
  const allLessons = sortedLessons();
  const lessons = allLessons.filter((lesson) => !lesson.cancelled);
  const status = getSelectedDayStatus(lessons, new Date());
  renderedLessonState = `${selectedDay}:${status.type}:${status.index ?? ''}`;
  elements.lessonList.replaceChildren();
  elements.emptyState.hidden = allLessons.length > 0;
  elements.lessonList.hidden = allLessons.length === 0;
  const visibleCount = showAllLessons ? allLessons.length : Math.min(5, allLessons.length);
  allLessons.slice(0, visibleCount).forEach((lesson, index) => {
    const row = document.createElement('div');
    row.style.setProperty('--row-order', String(index));
    const activeIndex = lessons.indexOf(lesson);
    row.className = `lesson-row lesson-accent-${index % 5}${lesson.cancelled ? ' is-cancelled' : ''}${status.type === 'lesson' && status.lesson === lesson ? ' is-current' : ''}`;
    const time = document.createElement('span');
    time.className = 'lesson-time';
    const timeStart = document.createElement('span');
    timeStart.className = 'lesson-time-start';
    timeStart.textContent = lesson.start;
    const timeEnd = document.createElement('span');
    timeEnd.className = 'lesson-time-end';
    timeEnd.textContent = lesson.end;
    time.append(timeStart, timeEnd);
    const name = document.createElement('span');
    name.className = 'lesson-name';
    name.textContent = lesson.subject;
    const room = document.createElement('span');
    room.className = 'lesson-room';
    room.textContent = lesson.cancelled ? t('cancelled') : lesson.room || `${lesson.start}–${lesson.end}`;
    const number = document.createElement('span');
    number.className = 'lesson-index';
    number.textContent = String(index + 1).padStart(2, '0');
    const card = document.createElement('div');
    card.className = 'lesson-card';
    if (lesson.cancelled) row.setAttribute('aria-label', `${lesson.subject}, ${t('cancelled')}`);
    else if (activeIndex >= 0) row.dataset.activeLesson = String(activeIndex + 1);
    card.append(createSubjectIcon(lesson.subject), name, room, number);
    row.append(time, card);
    elements.lessonList.append(row);
  });
  const remainingCount = allLessons.length - visibleCount;
  elements.moreLessonsButton.hidden = allLessons.length <= 5;
  elements.moreLessonsButton.textContent = showAllLessons
    ? t('showLess')
    : t('moreLessons', { count: remainingCount, end: allLessons.at(-1)?.end || '' });
}

function renderAll() {
  renderDate();
  renderTabs();
  renderLessons();
  updateTimer();
}

function renderEditorDayOptions() {
  elements.editorDay.replaceChildren();
  DAY_NAMES.forEach((day, index) => {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = day;
    elements.editorDay.append(option);
  });
  elements.editorDay.value = String(editorDay);
}

function labelEditorRows() {
  [...elements.editorRows.querySelectorAll('.editor-row')].forEach((row, index) => {
    row.querySelector('[data-field="subject"]').placeholder = t('subject');
    row.querySelector('[data-field="subject"]').setAttribute('aria-label', t('subjectNumber', { number: index + 1 }));
    row.querySelector('[data-field="start"]').setAttribute('aria-label', t('startNumber', { number: index + 1 }));
    row.querySelector('[data-field="end"]').setAttribute('aria-label', t('endNumber', { number: index + 1 }));
    row.querySelector('[data-field="room"]').placeholder = t('room');
    row.querySelector('[data-field="room"]').setAttribute('aria-label', t('roomNumber', { number: index + 1 }));
    row.querySelector('.remove-lesson').setAttribute('aria-label', t('removeLesson', { number: index + 1 }));
    row.querySelector('[data-i18n="cancelled"]').textContent = t('cancelled');
  });
}

function readEditorRows() {
  return [...elements.editorRows.querySelectorAll('.editor-row')].map((row) => ({
    subject: row.querySelector('[data-field="subject"]').value.trim(),
    start: row.querySelector('[data-field="start"]').value,
    end: row.querySelector('[data-field="end"]').value,
    room: row.querySelector('[data-field="room"]').value.trim(),
    cancelled: row.querySelector('[data-field="cancelled"]').checked,
  }));
}

function captureEditorRows() {
  editorDraft[String(editorDay)] = readEditorRows();
}

function openEditor() {
  editorDay = selectedDay;
  editorDraft = JSON.parse(JSON.stringify(schedule));
  renderEditorDayOptions();
  renderEditorRows();
  elements.dialog.showModal();
}

function renderEditorRows() {
  elements.editorRows.replaceChildren();
  (editorDraft[String(editorDay)] || []).forEach((lesson, index) => {
    const row = document.createElement('div');
    row.className = 'editor-row';
    const subject = document.createElement('input');
    subject.type = 'text';
    subject.maxLength = 36;
    subject.value = lesson.subject || '';
    subject.dataset.field = 'subject';
    const start = document.createElement('input');
    start.type = 'time';
    start.value = lesson.start || '08:30';
    start.dataset.field = 'start';
    const end = document.createElement('input');
    end.type = 'time';
    end.value = lesson.end || '09:15';
    end.dataset.field = 'end';
    const room = document.createElement('input');
    room.type = 'text';
    room.maxLength = 24;
    room.value = lesson.room || '';
    room.dataset.field = 'room';
    const cancelledLabel = document.createElement('label');
    cancelledLabel.className = 'cancelled-toggle';
    const cancelled = document.createElement('input');
    cancelled.type = 'checkbox';
    cancelled.checked = Boolean(lesson.cancelled);
    cancelled.dataset.field = 'cancelled';
    const cancelledText = document.createElement('span');
    cancelledText.dataset.i18n = 'cancelled';
    cancelledText.textContent = t('cancelled');
    cancelledLabel.append(cancelled, cancelledText);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-lesson';
    remove.textContent = '×';
    remove.setAttribute('aria-label', t('removeLesson', { number: index + 1 }));
    remove.addEventListener('click', () => {
      captureEditorRows();
      editorDraft[String(editorDay)].splice(index, 1);
      renderEditorRows();
    });
    row.append(subject, start, end, room, cancelledLabel, remove);
    elements.editorRows.append(row);
  });
  labelEditorRows();
}

function showToast(message, detail = '') {
  elements.islandTitle.textContent = message;
  elements.islandDetail.textContent = detail;
  elements.islandDetail.hidden = !detail;
  elements.toast.classList.remove('is-idle');
  elements.toast.classList.add('is-visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    elements.toast.classList.remove('is-visible');
    elements.toast.classList.add('is-idle');
  }, 3900);
}

function isIosDevice() {
  return /iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function isStandaloneApp() {
  return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}

function updateNotificationDialog() {
  const supported = 'Notification' in window && 'serviceWorker' in navigator;
  const needsIosInstall = isIosDevice() && !isStandaloneApp();
  elements.notificationEnable.disabled = !supported || needsIosInstall || Notification.permission !== 'default';
  elements.notificationPlatformNote.hidden = true;
  elements.notificationDescription.textContent = t('notificationDescription');

  if (!supported) {
    elements.notificationDescription.textContent = t('notificationUnsupported');
    elements.notificationPlatformNote.hidden = true;
    return;
  }
  if (needsIosInstall) {
    elements.notificationPlatformNote.textContent = t('notificationIosInstall');
    elements.notificationPlatformNote.hidden = false;
    elements.notificationEnable.textContent = t('notificationNeedInstall');
    return;
  }
  if (Notification.permission === 'granted') {
    elements.notificationDescription.textContent = t('notificationGranted');
    elements.notificationEnable.disabled = true;
  } else if (Notification.permission === 'denied') {
    elements.notificationDescription.textContent = t('notificationDenied');
    elements.notificationEnable.disabled = true;
  }
}

function openNotificationDialog() {
  updateNotificationDialog();
  if (!elements.notificationDialog.open) elements.notificationDialog.showModal();
}

async function requestNotificationPermission() {
  if (!('Notification' in window) || !('serviceWorker' in navigator)) {
    updateNotificationDialog();
    return;
  }

  try {
    const permission = await Notification.requestPermission();
    elements.notificationDialog.close();
    if (permission === 'granted') {
      showToast(t('notificationGranted'));
    } else if (permission === 'denied') {
      showToast(t('notificationDenied'));
    }
  } catch {
    showToast(t('notificationUnsupported'));
  }
}

async function showNativeNotification(title, body, tag) {
  if (!('Notification' in window) || Notification.permission !== 'granted' || !('serviceWorker' in navigator)) return;
  try {
    const registration = await navigator.serviceWorker.ready;
    await registration.showNotification(title, {
      body,
      tag,
      icon: './icon.svg',
      badge: './icon.svg',
      renotify: false,
      data: { url: './' },
    });
  } catch {
    // Notification delivery is optional when browser or OS background restrictions apply.
  }
}

function updateLessonNotifications() {
  const now = new Date();
  const todayIndex = (now.getDay() + 6) % 7;
  if (selectedDay !== todayIndex) return;

  const lessons = sortedLessons(todayIndex).filter((lesson) => !lesson.cancelled);
  const status = getDayStatus(lessons, now);
  const stateKey = `${status.type}:${status.index ?? ''}`;
  if (lastNotifiedTimerState !== null && lastNotifiedTimerState !== stateKey) {
    if (status.type === 'lesson') {
      const detail = `${status.lesson.subject} · ${status.lesson.start}–${status.lesson.end}`;
      showToast(t('lessonStarted'), detail);
      void showNativeNotification(t('lessonStarted'), detail, `lesson-${now.toDateString()}-${status.lesson.start}`);
    } else if (status.type === 'break') {
      const detail = t('next', { subject: status.lesson.subject, time: status.lesson.start });
      showToast(t('breakStarted'), detail);
      void showNativeNotification(t('breakStarted'), detail, `break-${now.toDateString()}-${status.lesson.start}`);
    } else if (status.type === 'done') {
      showToast(t('lessonsDone'));
      void showNativeNotification(t('lessonsDone'), '', `done-${now.toDateString()}`);
    }
  }
  lastNotifiedTimerState = stateKey;

  if (status.type !== 'break' && status.type !== 'before') return;
  const lessonDate = new Date(now);
  lessonDate.setHours(Math.floor(status.start / 60), status.start % 60, 0, 0);
  const remaining = lessonDate.getTime() - now.getTime();
  const reminderKey = `${now.toDateString()}:${status.lesson.start}`;
  if (remaining <= 5 * 60_000 && remaining > 4 * 60_000 && !notifiedReminders.has(reminderKey)) {
    notifiedReminders.add(reminderKey);
    const detail = t('reminderDetail', { subject: status.lesson.subject, time: status.lesson.start });
    showToast(t('reminderTitle'), detail);
    void showNativeNotification(t('reminderTitle'), detail, `reminder-${reminderKey}`);
  }
}

function saveEditor() {
  captureEditorRows();
  const cleanedSchedule = Object.fromEntries(TEXT.ru.days.map((_, dayIndex) => {
    const lessons = (editorDraft[String(dayIndex)] || [])
      .filter((lesson) => lesson.subject && lesson.start && lesson.end)
      .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
    const activeLessons = lessons.filter((lesson) => !lesson.cancelled);
    const hasInvalidRange = activeLessons.some((lesson, index) => toMinutes(lesson.end) <= toMinutes(lesson.start)
      || (index > 0 && toMinutes(lesson.start) < toMinutes(activeLessons[index - 1].end)));
    return [String(dayIndex), { lessons, hasInvalidRange }];
  }));
  const hasInvalidRange = Object.values(cleanedSchedule).some((day) => day.hasInvalidRange);
  if (hasInvalidRange) {
    showToast(t('overlap'));
    return;
  }
  const nextSchedule = Object.fromEntries(Object.entries(cleanedSchedule).map(([day, value]) => [day, value.lessons]));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSchedule));
  } catch {
    showToast(t('saveFailed'));
    return;
  }
  schedule = nextSchedule;
  selectedDay = editorDay < 5 || (editorDay === 5 && weekendVisibility.saturday)
    || (editorDay === 6 && weekendVisibility.sunday) ? editorDay : 4;
  elements.dialog.close();
  renderAll();
  showToast(t('saved'));
}

elements.editorDay.addEventListener('change', () => {
  captureEditorRows();
  editorDay = Number(elements.editorDay.value);
  renderEditorRows();
});
function updateWeekendVisibility() {
  weekendVisibility = {
    saturday: elements.showSaturday.checked,
    sunday: elements.showSunday.checked,
  };
  try {
    localStorage.setItem(WEEKEND_VISIBILITY_KEY, JSON.stringify(weekendVisibility));
  } catch { /* The selected days still apply for this session. */ }
  if ((selectedDay === 5 && !weekendVisibility.saturday)
    || (selectedDay === 6 && !weekendVisibility.sunday)) selectedDay = 4;
  renderAll();
}
elements.showSaturday.addEventListener('change', updateWeekendVisibility);
elements.showSunday.addEventListener('change', updateWeekendVisibility);
elements.languageOptions.forEach((button) => button.addEventListener('click', () => {
  language = button.dataset.language;
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch { /* The selected language still applies for this session. */ }
  applyLanguage();
}));
elements.themeOptions.forEach((button) => button.addEventListener('click', () => setTheme(button.dataset.themeOption)));
elements.themeColorPicker.addEventListener('input', () => {
  customColor = elements.themeColorPicker.value;
  try {
    localStorage.setItem(CUSTOM_COLOR_STORAGE_KEY, customColor);
  } catch { /* The picked color remains active for this session. */ }
  setTheme('custom');
});
elements.themeBackgroundUpload.addEventListener('change', async () => {
  await saveBackgroundFile(elements.themeBackgroundUpload.files[0]);
  elements.themeBackgroundUpload.value = '';
});
elements.removeBackgroundButton.addEventListener('click', clearCustomBackground);
document.querySelector('#edit-button').addEventListener('click', openEditor);
document.querySelector('#edit-button-secondary').addEventListener('click', openEditor);
document.querySelector('#empty-edit-button').addEventListener('click', openEditor);
document.querySelectorAll('[data-rail-action]').forEach((button) => button.addEventListener('click', () => {
  const targets = { home: '#page-title', days: '#day-tabs', schedule: '#schedule-heading' };
  if (button.dataset.railAction === 'settings') {
    openEditor();
    return;
  }
  document.querySelector(targets[button.dataset.railAction])?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}));
document.querySelector('#add-lesson-button').addEventListener('click', () => {
  captureEditorRows();
  if (!Array.isArray(editorDraft[String(editorDay)])) editorDraft[String(editorDay)] = [];
  editorDraft[String(editorDay)].push({ subject: '', start: '08:30', end: '09:15', room: '', cancelled: false });
  renderEditorRows();
  elements.editorRows.lastElementChild?.querySelector('[data-field="subject"]').focus();
});
document.querySelector('#save-button').addEventListener('click', saveEditor);
document.querySelector('#reset-button').addEventListener('click', () => {
  editorDraft = makeDefaultSchedule();
  renderEditorRows();
  showToast(t('resetLoaded'));
});
elements.moreLessonsButton.addEventListener('click', () => {
  showAllLessons = !showAllLessons;
  renderLessons();
});
elements.notificationButton.addEventListener('click', openNotificationDialog);
elements.notificationEnable.addEventListener('click', requestNotificationPermission);
elements.notificationLater.addEventListener('click', () => elements.notificationDialog.close());
elements.notificationDialog.addEventListener('close', () => {
  try {
    localStorage.setItem(NOTIFICATION_PROMPT_DISMISSED_KEY, 'true');
  } catch { /* The prompt can still be reopened from the bell button. */ }
});

function updateConnection() {
  const online = navigator.onLine;
  elements.connection.classList.toggle('online', online);
  elements.connectionLabel.textContent = t(online ? 'connectionOnline' : 'connectionOffline');
}

let installPrompt;
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  elements.installButton.hidden = false;
});
elements.installButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  elements.installButton.hidden = true;
});
window.addEventListener('appinstalled', () => showToast(t('installed')));
window.addEventListener('online', updateConnection);
window.addEventListener('offline', updateConnection);

setTheme(theme);
applyLanguage();
void restoreBackground();
updateLessonNotifications();
setInterval(() => {
  updateTimer();
  const status = getSelectedDayStatus(sortedLessons().filter((lesson) => !lesson.cancelled), new Date());
  const lessonState = `${selectedDay}:${status.type}:${status.index ?? ''}`;
  if (lessonState !== renderedLessonState) renderLessons();
  updateLessonNotifications();
}, 1000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    updateTimer();
    updateLessonNotifications();
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('./sw.js');
      await navigator.serviceWorker.ready;
      const dismissed = localStorage.getItem(NOTIFICATION_PROMPT_DISMISSED_KEY) === 'true';
      const shouldAsk = 'Notification' in window && Notification.permission === 'default' && !dismissed;
      if (shouldAsk) setTimeout(openNotificationDialog, 450);
    } catch {
      elements.connectionLabel.textContent = t('offlineUnavailable');
    }
  });
}
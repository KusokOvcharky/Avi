// Виджет «Ави - До встречи» для приложения Scriptable на iPhone
// Установка: скопируй этот скрипт в Scriptable и добавь средний или малый виджет на экран Домой.

const TARGET_UTC_MS = Date.UTC(2026, 11, 29, 8, 22, 0); // 29.12.2026 11:22 МСК (UTC+3)
const PWA_URL = 'https://kusokovcharky.github.io/Avi/';

const PHRASES = [
  'Миша считает каждую минуту до вашей встречи.',
  'Ты самое тёплое чудо на свете, Амалия.',
  'Ещё чуть-чуть - и самые крепкие объятия вживую!',
  'Не забудь улыбнуться и попить водички сегодня.',
  'Фырк! Ави охраняет ваше тепло каждую секунду.',
  'Даже через километры вы совсем рядом сердцем.',
  'Скоро 29 декабря, и всё расстояние исчезнет.'
];

function plural(n, one, few, many) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

function buildWidget() {
  const w = new ListWidget();
  const bg = new LinearGradient();
  bg.locations = [0, 1];
  bg.colors = [new Color('#141418'), new Color('#211920')];
  w.backgroundGradient = bg;
  w.setPadding(14, 16, 14, 16);
  w.url = PWA_URL;

  const nowMs = Date.now();
  const diffMs = Math.max(0, TARGET_UTC_MS - nowMs);
  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);

  const header = w.addStack();
  header.layoutHorizontally();
  header.centerAlignContent();

  const title = header.addText('Ави • До встречи');
  title.font = Font.semiboldSystemFont(13);
  title.textColor = new Color('#e57a35');

  header.addSpacer();

  const dateBadge = header.addText('29.12 • 11:22');
  dateBadge.font = Font.mediumSystemFont(11);
  dateBadge.textColor = new Color('#a1a1aa');

  w.addSpacer(8);

  if (diffMs === 0) {
    const doneTxt = w.addText('Вы уже вместе!');
    doneTxt.font = Font.boldSystemFont(22);
    doneTxt.textColor = new Color('#f472b6');
  } else {
    const mainCounter = w.addText(`${days} ${plural(days, 'день', 'дня', 'дней')}`);
    mainCounter.font = Font.boldSystemFont(26);
    mainCounter.textColor = new Color('#f4f4f5');

    const subCounter = w.addText(
      `${String(hours).padStart(2, '0')} ч ${String(mins).padStart(2, '0')} м (МСК)`
    );
    subCounter.font = Font.mediumSystemFont(13);
    subCounter.textColor = new Color('#fbbf24');
  }

  w.addSpacer(8);

  const daySeed = Math.floor(nowMs / (1000 * 60 * 60 * 6));
  const phraseText = PHRASES[daySeed % PHRASES.length];
  const phrase = w.addText(phraseText);
  phrase.font = Font.regularSystemFont(12);
  phrase.textColor = new Color('#d4d4d8');
  phrase.lineLimit = 2;

  w.refreshAfterDate = new Date(nowMs + 5 * 60 * 1000);
  return w;
}

if (typeof config !== 'undefined' && config.runsInWidget) {
  Script.setWidget(buildWidget());
} else if (typeof ListWidget !== 'undefined') {
  const widget = buildWidget();
  widget.presentMedium();
}
if (typeof Script !== 'undefined') {
  Script.complete();
}

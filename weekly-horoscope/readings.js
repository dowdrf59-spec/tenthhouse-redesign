const switcher = document.querySelector('.switch');
const buttons = switcher.querySelectorAll('button');
const signs = document.querySelectorAll('.sign');
const readingHelp = document.querySelector('#reading-help');
const readingStatus = document.querySelector('#reading-status');

switcher.hidden = false;
switcher.addEventListener('click', (event) => {
  const selected = event.target.closest('button');
  if (!selected || selected.getAttribute('aria-pressed') === 'true') return;
  const period = selected.dataset.period;

  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const sign of signs) {
    const name = sign.querySelector('strong').textContent;
    const original = `https://weeklyhoroscope.com/horoscopes/${period}-horoscope-${sign.dataset.sign}.php`;
    sign.href = period === 'daily' && sign.dataset.dailyHref ? sign.dataset.dailyHref : original;
    sign.setAttribute('aria-label', `${name} ${period} horoscope`);
  }
  readingHelp.textContent = `Select a sign to open its ${period} reading.`;
  readingStatus.textContent = `${selected.textContent} horoscope links are now available.`;
});

const majorArcana = [
  ['The Fool', '✦', 'A fresh start asks for curiosity and a willingness to learn as you go.'],
  ['The Magician', '✴', 'Look at the skills and resources already within reach. One purposeful action can bring an idea closer to reality.'],
  ['The High Priestess', '☾', 'Give yourself a quiet moment. There may be something you’ve sensed but haven’t had time to put into words.'],
  ['The Empress', '❀', 'Notice what grows when you give it consistent care, including your own energy and attention.'],
  ['The Emperor', '♜', 'A clear boundary or a practical structure can make the next decision easier.'],
  ['The Hierophant', '✧', 'A tradition, mentor or shared practice may offer perspective. Consider which parts are worth keeping.'],
  ['The Lovers', '♡', 'Ask whether your choices reflect what you value, especially when someone else is involved.'],
  ['The Chariot', '➶', 'Progress calls for a direction. Gather scattered efforts around one goal you can pursue.'],
  ['Strength', '∞', 'Patience and steady courage can carry you through a moment that tempts you to force the issue.'],
  ['The Hermit', '✷', 'Step back long enough to hear your own thoughts. Clarity may arrive when there’s less noise.'],
  ['Wheel of Fortune', '◉', 'Circumstances change. Notice what has shifted and where you still have room to act.'],
  ['Justice', '⚖', 'Look carefully at the facts, the tradeoffs and who will be affected by your choice.'],
  ['The Hanged Man', '◇', 'A pause can give you a different angle. Let the question sit before trying the same approach again.'],
  ['Death', '❧', 'An ending can make space for change. Consider what has run its course and what you’re ready to release.'],
  ['Temperance', '≈', 'Look for a pace you can sustain. Small adjustments may bring competing needs into balance.'],
  ['The Devil', '⛓', 'Name a habit, obligation or fear that limits you. Seeing the pattern may reveal a choice you hadn’t noticed.'],
  ['The Tower', 'ϟ', 'When an old structure stops holding up, focus on what you can rebuild on firmer ground.'],
  ['The Star', '☆', 'Make time for what restores your confidence. A small act of care can help you see farther ahead.'],
  ['The Moon', '☽', 'If the situation feels unclear, separate what you know from what you’re assuming. Give yourself time to learn more.'],
  ['The Sun', '☉', 'Notice what feels clear, energizing or worth celebrating. Let that guide where you put your attention.'],
  ['Judgement', '♢', 'Take an honest look at what you’ve learned. That perspective can help you choose what to carry forward.'],
  ['The World', '◎', 'Give a completed chapter its due. What you learned from it can shape how you begin the next one.'],
];

const positions = ['Past', 'Present', 'Possible direction'];
const prompts = [
  'What did this pattern teach you about how you got here?',
  'Where do you see this theme showing up right now?',
  'What small action could you take in this direction?',
];
const deck = document.querySelector('#cards');
const shuffleButton = document.querySelector('#shuffle');
const status = document.querySelector('#draw-status');
const spots = [...document.querySelectorAll('#reading li')];
const placeholders = spots.map(spot => spot.querySelector('p').textContent);
let drawn = 0;

function shuffleCards() {
  const cards = [...majorArcana];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

function reveal(button, card) {
  if (button.getAttribute('aria-disabled') === 'true' || drawn === positions.length) return;
  const [name, symbol, meaning] = card;
  button.classList.add('is-flipped');
  button.setAttribute('aria-label', name);
  button.setAttribute('aria-disabled', 'true');
  const slot = spots[drawn];
  const title = document.createElement('strong');
  const interpretation = document.createElement('p');
  const prompt = document.createElement('p');
  title.textContent = symbol + ' ' + name;
  interpretation.textContent = meaning;
  prompt.textContent = prompts[drawn];
  prompt.className = 'reading-prompt';
  slot.querySelector('p').replaceWith(title, interpretation, prompt);
  drawn++;
  if (drawn === positions.length) {
    for (const cardButton of deck.querySelectorAll('button')) cardButton.setAttribute('aria-disabled', 'true');
    shuffleButton.textContent = 'Start a new reading';
    status.textContent = positions[drawn - 1] + ' card: ' + name + '. Your reading is ready below.';
  } else {
    status.textContent = positions[drawn - 1] + ' card: ' + name + '. Choose a card for ' + positions[drawn] + '.';
  }
}

function reset() {
  drawn = 0;
  for (const [index, spot] of spots.entries()) {
    const placeholder = document.createElement('p');
    placeholder.textContent = placeholders[index];
    spot.replaceChildren(spot.querySelector('h3'), placeholder);
  }
  const buttons = shuffleCards().map((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tarot-card';
    button.setAttribute('aria-label', 'Flip card ' + (index + 1));
    button.innerHTML = '<span class="tarot-card-inner" aria-hidden="true"><span class="tarot-back">✷</span><span class="tarot-face"><span></span><small></small></span></span>';
    button.querySelector('.tarot-face span').textContent = card[1];
    button.querySelector('small').textContent = card[0];
    button.addEventListener('click', () => reveal(button, card));
    return button;
  });
  deck.replaceChildren(...buttons);
  shuffleButton.textContent = 'Shuffle deck';
  status.textContent = 'Choose a card for the Past position.';
}

shuffleButton.addEventListener('click', () => {
  reset();
  status.textContent = 'Deck shuffled. Choose a card for the Past position.';
});
shuffleButton.hidden = false;
reset();

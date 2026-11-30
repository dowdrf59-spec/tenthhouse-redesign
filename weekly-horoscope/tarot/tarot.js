const majorArcana = [
  ['The Fool', '✦', 'A fresh start asks for curiosity and a willingness to learn as you go.', 'starting fresh'],
  ['The Magician', '✴', 'Look at the skills and resources already within reach. One purposeful action can bring an idea closer to reality.', 'using the tools you already have'],
  ['The High Priestess', '☾', 'Give yourself a quiet moment. There may be something you’ve sensed but haven’t had time to put into words.', 'trusting what you sense'],
  ['The Empress', '❀', 'Notice what grows when you give it consistent care, including your own energy and attention.', 'giving something room to grow'],
  ['The Emperor', '♜', 'A clear boundary or a practical structure can make the next decision easier.', 'creating structure'],
  ['The Hierophant', '✧', 'A tradition, mentor or shared practice may offer perspective. Consider which parts are worth keeping.', 'revisiting what you were taught'],
  ['The Lovers', '♡', 'Ask whether your choices reflect what you value, especially when someone else is involved.', 'choosing in line with your values'],
  ['The Chariot', '➶', 'Progress calls for a direction. Gather scattered efforts around one goal you can pursue.', 'committing to a direction'],
  ['Strength', '∞', 'Patience and steady courage can carry you through a moment that tempts you to force the issue.', 'responding with patience'],
  ['The Hermit', '✷', 'Step back long enough to hear your own thoughts. Clarity may arrive when there’s less noise.', 'making space for solitude'],
  ['Wheel of Fortune', '◉', 'Circumstances change. Notice what has shifted and where you still have room to act.', 'adapting to change'],
  ['Justice', '⚖', 'Look carefully at the facts, the tradeoffs and who will be affected by your choice.', 'weighing the facts fairly'],
  ['The Hanged Man', '◇', 'A pause can give you a different angle. Let the question sit before trying the same approach again.', 'seeing it from another angle'],
  ['Death', '❧', 'An ending can make space for change. Consider what has run its course and what you’re ready to release.', 'letting an old chapter end'],
  ['Temperance', '≈', 'Look for a pace you can sustain. Small adjustments may bring competing needs into balance.', 'finding a sustainable balance'],
  ['The Devil', '⛓', 'Name a habit, obligation or fear that limits you. Seeing the pattern may reveal a choice you hadn’t noticed.', 'noticing a limiting pattern'],
  ['The Tower', 'ϟ', 'When an old structure stops holding up, focus on what you can rebuild on firmer ground.', 'rebuilding after disruption'],
  ['The Star', '☆', 'Make time for what restores your confidence. A small act of care can help you see farther ahead.', 'renewing hope'],
  ['The Moon', '☽', 'If the situation feels unclear, separate what you know from what you’re assuming. Give yourself time to learn more.', 'making room for uncertainty'],
  ['The Sun', '☉', 'Notice what feels clear, energizing or worth celebrating. Let that guide where you put your attention.', 'following what feels clear'],
  ['Judgement', '♢', 'Take an honest look at what you’ve learned. That perspective can help you choose what to carry forward.', 'learning from what has passed'],
  ['The World', '◎', 'Give a completed chapter its due. What you learned from it can shape how you begin the next one.', 'recognizing what is complete'],
];

const decks = {
  rohrig: ['Röhrig', '✷', 'Look at what’s changing and how you’re responding to it.',
    'Where could you respond differently the next time this pattern shows up?'],
  mythic: ['Mythic', '♜', 'Read the spread as a story with a turning point.',
    'If this were a turning point in your story, what would you do in the next scene?'],
  rider: ['Rider', '✦', 'Start with a practical question about the situation you’re facing.',
    'What is one small thing you can do this week to put the reading into practice?'],
  psychic: ['Psychic', '☾', 'Pay attention to which parts of the reading feel familiar or surprising.',
    'Which part of this spread resonates most, and what real experience might explain that?'],
  'art-deco': ['Art Deco', '◇', 'Look for a useful pattern among the three cards.',
    'Which expectation, boundary, or habit could you simplify?'],
  fortune: ['Fortune', '◎', 'Look for choices and opportunities you can explore.',
    'Which opportunity could you test on a small scale before making a larger commitment?'],
};
const deckPicker = document.querySelector('#deck-picker');
const deckOptions = document.querySelector('#deck-options');
const deckGuide = document.querySelector('#deck-guide');
const originalDeck = document.querySelector('#original-deck');
const summary = document.querySelector('#spread-summary');
const spreadStory = document.querySelector('#spread-story');
const spreadQuestion = document.querySelector('#spread-question');
let activeDeck = 'rider';
const revealed = [];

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
let shuffling = false;
let cardOrder = [];

function shuffleCards(source = majorArcana) {
  const cards = [...source];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

function reveal(button, card) {
  if (shuffling || button.getAttribute('aria-disabled') === 'true' || drawn === positions.length) return;
  const [name, symbol, meaning] = card;
  revealed.push(card);
  button.classList.add('is-flipped');
  button.setAttribute('aria-label', name);
  button.setAttribute('aria-disabled', 'true');
  const slot = spots[drawn];
  slot.classList.remove('is-next');
  slot.classList.add('is-revealed');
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
    const [past, present, direction] = revealed;
    spreadStory.textContent = `${past[0]} frames the past around ${past[3]}. ${present[0]} shifts attention to ${present[3]}. In light of that shift, ${direction[0]} offers a possible next step: ${direction[3]}.`;
    spreadQuestion.textContent = decks[activeDeck][3];
    summary.hidden = false;
    status.textContent = positions[drawn - 1] + ' card: ' + name + '. Your reading is ready below.';
  } else {
    spots[drawn].classList.add('is-next');
    status.textContent = positions[drawn - 1] + ' card: ' + name + '. Choose a card for ' + positions[drawn] + '.';
  }
}

function reset(order = shuffleCards()) {
  cardOrder = order;
  drawn = 0;
  revealed.length = 0;
  summary.hidden = true;
  for (const [index, spot] of spots.entries()) {
    const placeholder = document.createElement('p');
    placeholder.textContent = placeholders[index];
    spot.replaceChildren(spot.querySelector('h3'), placeholder);
    spot.classList.remove('is-revealed');
    spot.classList.toggle('is-next', index === 0);
  }
  const buttons = order.map((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tarot-card';
    button.setAttribute('aria-label', 'Flip card ' + (index + 1));
    button.innerHTML = '<span class="tarot-card-inner" aria-hidden="true"><span class="tarot-back">✷</span><span class="tarot-face"><span></span><small></small></span></span>';
    button.querySelector('.tarot-back').textContent = decks[activeDeck][1];
    button.querySelector('.tarot-face span').textContent = card[1];
    button.querySelector('small').textContent = card[0];
    button.addEventListener('click', () => reveal(button, card));
    return button;
  });
  deck.replaceChildren(...buttons);
  shuffleButton.textContent = 'Shuffle deck';
  status.textContent = 'Choose a card for the Past position.';
}

shuffleButton.addEventListener('click', async () => {
  if (shuffling) return;
  const nextOrder = shuffleCards(cardOrder);
  const buttons = [...deck.querySelectorAll('button')];
  shuffling = true;
  status.textContent = 'Shuffling the deck…';
  deck.setAttribute('aria-busy', 'true');
  shuffleButton.setAttribute('aria-disabled', 'true');
  deck.classList.add('is-shuffling');

  try {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && typeof buttons[0]?.animate === 'function') {
      const slots = buttons.map(button => button.getBoundingClientRect());
      const positions = new Map(nextOrder.map((card, index) => [card, index]));
      const table = deck.getBoundingClientRect();

      for (const button of buttons) button.classList.remove('is-flipped');
      const animations = buttons.map((button, index) => {
        const start = slots[index];
        const end = slots[positions.get(cardOrder[index])];
        const inwardX = (table.left + table.width / 2 - start.left - start.width / 2) * .48;
        const inwardY = (table.top + table.height / 2 - start.top - start.height / 2) * .48;
        const tilt = index % 2 === 0 ? -14 : 14;
        return button.animate([
          { transform: 'translate(0, 0) rotate(0)' },
          { transform: `translate(${inwardX}px, ${inwardY}px) rotate(${tilt}deg) scale(.91)`, offset: .46 },
          { transform: `translate(${end.left - start.left}px, ${end.top - start.top}px) rotate(0)` },
        ], { duration: 680, delay: (index % 7) * 18, easing: 'ease-in-out', fill: 'both' });
      });
      await Promise.allSettled(animations.map(animation => animation.finished));
    }
  } finally {
    reset(nextOrder);
    deck.classList.remove('is-shuffling');
    deck.removeAttribute('aria-busy');
    shuffleButton.removeAttribute('aria-disabled');
    shuffling = false;
    status.textContent = 'Deck shuffled. Choose a card for the Past position.';
  }
});
for (const [key, [name, symbol]] of Object.entries(decks)) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'deck-option';
  button.dataset.deck = key;
  button.setAttribute('aria-pressed', 'false');
  const icon = document.createElement('span');
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = symbol;
  icon.className = 'deck-thumbnail';
  button.append(icon, name);
  button.addEventListener('click', () => {
    if (!shuffling && activeDeck !== key) selectDeck(key);
  });
  deckOptions.append(button);
}

function selectDeck(key) {
  activeDeck = key;
  document.body.dataset.deck = key;
  for (const button of deckOptions.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.deck === key));
  }
  deckGuide.textContent = decks[key][2];
  originalDeck.href = 'https://weeklyhoroscope.com/tarot/tarot-select-reading.php?d=' + key;
  originalDeck.textContent = 'Open the original ' + decks[key][0] + ' deck';
  reset();
  status.textContent = decks[key][0] + ' deck ready. Choose a card for the Past position.';
}

deckPicker.hidden = false;
shuffleButton.hidden = false;
selectDeck(activeDeck);

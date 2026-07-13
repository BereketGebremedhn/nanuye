const rounds = [
  'Choose who looks more beautiful.',
  'Choose who is more funny.',
  'Choose who is more silly.',
  'Choose who is more kind.',
  'Choose who is more charming.',
  'Choose who is more adorable.',
  'Choose who is sweeter.',
  'Choose who is more dramatic.',
  'Choose who is more cute.',
  'Choose who is more playful.',
  'Choose who is more romantic.',
  'Choose who is more magical.',
  'Choose who is more mischievous.',
  'Choose who is more lovable.',
  'Choose who wins the final heart.'
];

const promptEl = document.getElementById('prompt');
const statusEl = document.getElementById('status');
const messageEl = document.getElementById('message');
const scoreYouEl = document.getElementById('score-you');
const scoreHerEl = document.getElementById('score-her');
const choiceButtons = document.querySelectorAll('.choice-card');

let roundIndex = 0;
let score = { you: 0, her: 0 };

const poems = [
  'A tiny cow and a bunny in moonlit grace,\nLove wrote their names in the softest place.',
  'Cow said, “I am goofy,” Bunny said, “I am sweet,”\nTogether they giggled and made love complete.',
  'A cow with a wink and a bunny with a smile,\nTurned every silly moment into a dreamy mile.',
  'The cow hummed softly, the bunny blushed bright,\nAnd love made the whole night feel just right.'
];

function updateScore() {
  scoreYouEl.textContent = score.you;
  scoreHerEl.textContent = score.her;
}

function finishGame() {
  const winner = score.you > score.her ? 'Cow' : score.her > score.you ? 'Bunny' : 'Both of you';
  const finalMessage = winner === 'Cow'
    ? 'Ohh who won yeahhh me bye my love 💋💕'
    : winner === 'Bunny'
      ? 'Ohh who won yeahhh me bye my love 💋💕'
      : 'Ohh who won yeahhh me bye my love 💋💕';

  statusEl.textContent = 'Final verdict';
  promptEl.textContent = `The winner is ${winner}!`;
  messageEl.innerHTML = `${finalMessage}<br><br>${poems[3]}<br><br>That was silly, sweet, and very cute.`;

  choiceButtons.forEach((button) => {
    button.disabled = true;
    button.style.opacity = '0.8';
  });
}

choiceButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const player = button.dataset.player;
    if (player === 'you') {
      score.you += 1;
    } else {
      score.her += 1;
    }

    updateScore();

    if (roundIndex < rounds.length - 1) {
      roundIndex += 1;
      const poem = poems[roundIndex % poems.length];
      statusEl.textContent = `Round ${roundIndex + 1} of ${rounds.length}`;
      promptEl.textContent = rounds[roundIndex];
      messageEl.innerHTML = `${player === 'you' ? 'Cow' : 'Bunny'} got a point. Keep going, babe!<br><br>${poem}`;
    } else {
      finishGame();
    }
  });
});

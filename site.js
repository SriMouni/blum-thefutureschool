{
const $ = (s) => document.querySelector(s);
document.documentElement.classList.add('js');

// Menu on small screens
const menu = $('.menu'), nav = $('#nav');
const setMenu = (on) => { menu.setAttribute('aria-expanded', on); nav.classList.toggle('on', on); };
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('on')) { setMenu(false); menu.focus(); } });

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Multiple intelligences: [what children love, strength, idea to try at home]
const ideas = [
  ['Writing stories', 'Word strength', 'Write a story in exactly 50 words. Then cut it to 25 without losing the ending.'],
  ['Puzzles and numbers', 'Number and logic strength', 'Plan a family snack for ₹100. List the prices and work out the change.'],
  ['Drawing and building', 'Picture strength', 'Build the tallest tower you can from 10 sheets of newspaper and tape.'],
  ['Music and rhythm', 'Music strength', 'Turn a times table into a song, and teach it to someone at home.'],
  ['Sports and movement', 'Body strength', 'Invent a game with three rules. Play it, then change one rule to make it better.'],
  ['Leading and helping', 'People strength', 'Interview a grandparent about their school days and share what surprised you.'],
  ['Thinking and planning', 'Self strength', 'Set one goal for the week. Write down what helped and what got in the way.'],
  ['Nature and science', 'Nature strength', 'Grow methi in sun and in shade. Measure both every day and compare.'],
];
const icons = [
  '<svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><path d="M8 10h36v46H8z" fill="#fff"/><path d="M14 20h22M14 29h22M14 38h14" stroke="#2f8fe0" stroke-width="3" stroke-linecap="round"/><path d="m29 47 22-27 8 6-22 27-10 4z" fill="#f28b30"/><path d="m29 47-2 10 10-4z" fill="#ffe3b8"/></svg>',
  '<svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><rect x="4" y="4" width="26" height="26" rx="6" fill="#e5484d"/><rect x="34" y="4" width="26" height="26" rx="6" fill="#fff"/><rect x="4" y="34" width="26" height="26" rx="6" fill="#fff"/><rect x="34" y="34" width="26" height="26" rx="6" fill="#17407a"/><g stroke-width="4" stroke-linecap="round"><path d="M17 10v14M10 17h14M41 47h12" stroke="#fff"/><path d="m42 12 10 10M52 12 42 22M10 43h14M10 51h14" stroke="#17407a"/></g></svg>',
  '<svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6C15 6 4 18 4 32s11 26 25 26c8 0 5-8 3-12-1-5 3-8 8-8h10c7 0 10-5 10-10C60 15 48 6 32 6z" fill="#fff"/><circle cx="18" cy="26" r="5" fill="#e5484d"/><circle cx="30" cy="16" r="5" fill="#ffb01f"/><circle cx="45" cy="20" r="5" fill="#2f8fe0"/><circle cx="17" cy="40" r="5" fill="#4aa85a"/></svg>',
  '<svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><path d="M22 12 54 5v36h-6V18l-20 4v28h-6z" fill="#17407a"/><ellipse cx="19" cy="50" rx="10" ry="8" fill="#e5484d"/><ellipse cx="45" cy="42" rx="10" ry="8" fill="#e5484d"/></svg>',
  '<svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="#fff"/><path d="m32 20 12 9-5 14H25l-5-14z" fill="#17407a"/><path d="M32 20V6M44 29l14-5M39 43l8 12M25 43l-8 12M20 29 6 24" stroke="#17407a" stroke-width="4"/></svg>',
  '<svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><circle cx="14" cy="22" r="8" fill="#b8743f"/><circle cx="50" cy="22" r="8" fill="#8a5a33"/><circle cx="32" cy="17" r="10" fill="#d1925a"/><path d="M2 54c0-14 4-21 12-21s12 7 12 21z" fill="#4aa85a"/><path d="M38 54c0-14 4-21 12-21s12 7 12 21z" fill="#f28b30"/><path d="M16 58c0-18 6-28 16-28s16 10 16 28z" fill="#7b5cc4"/></svg>',
  '<svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><circle cx="30" cy="34" r="26" fill="#e5484d"/><circle cx="30" cy="34" r="18" fill="#fff"/><circle cx="30" cy="34" r="10" fill="#e5484d"/><path d="M30 34 52 12" stroke="#17407a" stroke-width="4" stroke-linecap="round"/><path d="m48 8 8-6 1 6 6 1-6 8-7-1z" fill="#ffc93c"/></svg>',
  '<svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 46V24" stroke="#2f7f44" stroke-width="5" stroke-linecap="round"/><path d="M32 28C32 14 22 8 8 9c0 14 9 21 24 19z" fill="#7cc86c"/><path d="M32 24C33 11 43 5 57 7c0 13-10 20-25 17z" fill="#4aa85a"/><path d="M14 44h36l-5 16H19z" fill="#c8693a"/><path d="M11 41h42v7H11z" fill="#a9532b"/></svg>',
];
const idea = $('#idea');
const chips = ideas.map((row, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.style.setProperty('--k', ['#ffd466', '#9ed4ff', '#ffb3c6', '#a5e3b8', '#ffbd8a', '#d6c4ff', '#a5e3b8', '#ffd466'][i]); b.innerHTML = icons[i]; b.append(row[0]);
  b.addEventListener('click', () => {
    pick(i);
    if (!calm) idea.querySelectorAll('h3, p').forEach((x, n) => x.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: n * 50, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
  });
  $('#chips').append(b);
  return b;
});
function pick(i) {
  const [title, kind, tryIt] = ideas[i];
  chips.forEach((c, n) => c.setAttribute('aria-pressed', n === i));
  idea.querySelector('h3').textContent = title;
  idea.querySelector('.kind').textContent = kind;
  idea.querySelector('.try').textContent = tryIt;
}
pick(0);

// A small digital folding activity.
const craftSky = $('#craft-sky');
const craftAction = $('#craft-action');
const craftStatus = $('#craft-status');
const swatches = [...document.querySelectorAll('.swatch')];
const craftSteps = [
  ['Make the first fold', 'Your paper is ready.'],
  ['Shape the wings', 'Nice fold! Your paper is now a triangle.'],
  ['Let it fly', 'Your bird has wings. Ready for take-off?'],
  ['Make another bird', 'Your bird took flight!'],
];
let craftStep = 0;
swatches.forEach((button) => button.addEventListener('click', () => {
  craftSky.dataset.paper = button.dataset.paper;
  swatches.forEach((swatch) => swatch.setAttribute('aria-pressed', String(swatch === button)));
}));
craftAction.addEventListener('click', () => {
  craftStep = (craftStep + 1) % craftSteps.length;
  craftSky.dataset.step = String(craftStep);
  const [action, status] = craftSteps[craftStep];
  craftAction.textContent = action;
  craftStatus.textContent = status;
});
$('#craft-controls').hidden = false;

// Question cards: tap to turn over. The hidden side stays out of reach of screen readers.
document.querySelectorAll('.flip-card').forEach((card) => {
  const front = card.querySelector('.front'), back = card.querySelector('.back');
  const turn = (on) => { card.setAttribute('aria-expanded', on); front.ariaHidden = String(on); back.ariaHidden = String(!on); };
  turn(false);
  card.addEventListener('click', () => turn(card.getAttribute('aria-expanded') !== 'true'));
});

// Puzzles by grade: [question, right answer, other answers, why]
const puzzles = {
  1: [['3 birds sit on a tree. 4 more birds join them. How many birds are there now?', '7', ['6', '8'], '3 and 4 make 7.'],
      ['Which word rhymes with “cat”?', 'hat', ['cup', 'dog'], 'Cat and hat both end with the same sound.'],
      ['Which shape has 3 sides?', 'Triangle', ['Square', 'Circle'], 'A triangle has 3 sides and 3 corners.']],
  2: [['What comes next? 5, 10, 15, …', '20', ['16', '25'], 'The numbers go up by 5 each time.'],
      ['A notebook costs ₹20. You pay with a ₹50 note. How much change do you get?', '₹30', ['₹20', '₹70'], '50 take away 20 is 30.'],
      ['Which word means the opposite of “heavy”?', 'light', ['big', 'strong'], 'A feather is light. A rock is heavy.']],
  3: [['6 boxes hold 8 pencils each. How many pencils are there?', '48', ['42', '14'], '6 groups of 8 make 48.'],
      ['Which of these is not an insect?', 'Spider', ['Ant', 'Butterfly'], 'Insects have 6 legs. A spider has 8.'],
      ['Which word is a verb?', 'jump', ['happy', 'table'], 'A verb can be an action, and jumping is something you do.']],
  4: [['What is ¾ of 20?', '15', ['12', '16'], 'One quarter of 20 is 5, so three quarters is 15.'],
      ['A film starts at 4:45 and lasts 90 minutes. When does it end?', '6:15', ['5:35', '6:35'], 'One hour takes you to 5:45, and 30 more minutes to 6:15.'],
      ['Which planet is closest to the Sun?', 'Mercury', ['Venus', 'Mars'], 'Mercury is first, then Venus, Earth and Mars.']],
  5: [['A square garden has a perimeter of 36 m. What is its area?', '81 sq m', ['36 sq m', '144 sq m'], 'Each side is 36 ÷ 4 = 9 m, and 9 × 9 = 81.'],
      ['Which number is the largest?', '0.5', ['0.45', '0.405'], '0.5 is the same as 0.500, which is more than 0.450.'],
      ['Which gas do plants take from the air to make food?', 'Carbon dioxide', ['Oxygen', 'Nitrogen'], 'Plants use carbon dioxide, water and sunlight.']],
};
const ask = $('#ask'), answers = $('#answers'), reply = $('#reply'), next = $('#next'), starRow = $('#stars');
let level = 1, turnNo = 0;
const levelButtons = [1, 2, 3, 4, 5].map((n) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = n; b.setAttribute('aria-label', `Grade ${n}`);
  b.addEventListener('click', () => start(n));
  $('#levels').append(b);
  return b;
});
starRow.innerHTML = '<img src="assets/star.webp" alt="">'.repeat(3);
const showStars = (n) => { [...starRow.children].forEach((s, i) => s.classList.toggle('on', i < n)); };
function start(n) {
  level = n; turnNo = 0;
  levelButtons.forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === n));
  showStars(0); showPuzzle();
}
function showPuzzle() {
  const [question, right, others, why] = puzzles[level][turnNo];
  ask.textContent = question; reply.textContent = ''; next.hidden = true;
  const options = [...others]; options.splice((level + turnNo * 2) % 3, 0, right);
  answers.replaceChildren(...options.map((text) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = text;
    b.addEventListener('click', () => {
      if (text !== right) { b.className = 'no'; b.disabled = true; reply.textContent = 'Not quite. Have another go!'; return; }
      b.className = 'yes'; [...answers.children].forEach((x) => { x.disabled = true; });
      turnNo += 1; showStars(turnNo);
      const done = turnNo === 3;
      reply.textContent = `Yes! ${why}` + (done ? ` You finished the Grade ${level} puzzles.` : '');
      next.textContent = !done ? 'Next puzzle' : level < 5 ? `Try Grade ${level + 1}` : 'Start again';
      next.hidden = false; next.focus({ preventScroll: true });
    });
    return b;
  }));
}
next.addEventListener('click', () => { if (turnNo < 3) showPuzzle(); else start(level < 5 ? level + 1 : 1); ask.tabIndex = -1; ask.focus({ preventScroll: true }); });
start(1);
$('#quiz').hidden = false;

// Find the five bluebirds
const birds = [...document.querySelectorAll('.hb')], hunt = $('#hunt');
const left = () => birds.filter((b) => !b.classList.contains('found'));
let huntOver = false;
const showHunt = () => { hunt.hidden = huntOver || scrollY < 500; };
addEventListener('scroll', showHunt, { passive: true }); showHunt();
birds.forEach((bird) => bird.addEventListener('click', () => {
  if (bird.classList.contains('found')) return;
  bird.classList.add('found');
  const n = birds.length - left().length;
  $('#hunt-count').textContent = `${n}/5`;
  $('#hunt-text').textContent = n < 5 ? 'Find 5 bluebirds' : 'You found them all!';
  $('#hunt-say').textContent = n < 5 ? `${n} of 5 bluebirds found.` : 'You found all five bluebirds!';
  if (n < 5) return;
  hunt.classList.add('won');
  if (!calm) for (let i = 0; i < 9; i += 1) {
    const f = new Image(78); f.src = 'assets/birdr.webp'; f.alt = ''; f.className = 'flock'; f.style.top = `${18 + (i * 37) % 60}vh`;
    document.body.append(f);
    f.animate([{ transform: 'none' }, { transform: `translate(${innerWidth + 200}px, -${60 + i * 12}px)` }], { duration: 2600 + i * 190, delay: i * 130, easing: 'ease-in-out' }).onfinish = () => f.remove();
  }
}));
// Tapping the counter gives a hint: it moves to the next hidden bird.
hunt.addEventListener('click', () => {
  const bird = left()[0];
  if (!bird) { huntOver = true; showHunt(); return; }
  bird.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
});

// Enquiry: opens WhatsApp or the parent's email app with the details filled in. Nothing is sent or stored by this page.
const form = $('#enquiry'), val = (id) => $('#' + id).value.trim();
const enquiry = () => `Name: ${val('parent')}\nPhone: ${val('phone')}\nGrade: ${val('grade')}` + (val('message') ? `\n\n${val('message')}` : '');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const byEmail = e.submitter?.value === 'email';
  $('#ready').hidden = false;
  $('#note').textContent = `Your enquiry is ready. Press send in ${byEmail ? 'your email app' : 'WhatsApp'} to reach us.`;
  if (byEmail) location.href = `mailto:connectwithblum@gmail.com?subject=${encodeURIComponent('Admission enquiry: ' + val('grade'))}&body=${encodeURIComponent(enquiry().replace(/\n/g, '\r\n'))}`;
  else window.open(`https://wa.me/918790955033?text=${encodeURIComponent('Admission enquiry for BLU-M\n' + enquiry())}`, '_blank', 'noopener');
});
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(enquiry()); $('#copy').textContent = 'Copied'; }
  catch { $('#copy').textContent = 'Couldn’t copy. Please call us instead.'; }
});
}

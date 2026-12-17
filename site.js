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
const idea = $('#idea');
const chips = ideas.map((row, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.style.setProperty('--k', ['#ffd466', '#9ed4ff', '#ffb3c6', '#a5e3b8', '#ffbd8a', '#d6c4ff', '#a5e3b8', '#ffd466'][i]); b.textContent = row[0];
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

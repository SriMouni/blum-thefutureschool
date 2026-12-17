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

// Show which section you are in
const spy = new IntersectionObserver((es) => es.forEach((e) => {
  const a = nav.querySelector(`[href="#${e.target.id}"]`);
  if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
}), { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('main section[id]').forEach((x) => spy.observe(x));

// Opening scene: the bird flies in, and the layers follow the mouse a little
if (!calm) {
  $('#fly').beginElement();
  if (matchMedia('(hover: hover)').matches) $('.hero').addEventListener('pointermove', (e) => {
    $('#stage').style.setProperty('--mx', (e.clientX / innerWidth * 2 - 1).toFixed(2));
    $('#stage').style.setProperty('--my', (e.clientY / innerHeight * 2 - 1).toFixed(2));
  });
}

// B, L, U, M panels open on hover, tap or keyboard focus
const panels = [...document.querySelectorAll('.letters li')];
const open = (p) => panels.forEach((x) => x.classList.toggle('on', x === p));
panels.forEach((p) => ['pointerenter', 'click', 'focusin'].forEach((t) => p.addEventListener(t, () => open(p))));
open(panels[0]);

// Multiple intelligences: [what children love, strength, idea to try at home]
const ideas = [
  ['Telling stories', 'Word strength', 'Start a story with one sentence, then take turns adding the next.'],
  ['Puzzles and numbers', 'Number and logic strength', 'Sort the kitchen spoons, lids or dals, and ask your child to explain the rule.'],
  ['Drawing and building', 'Picture strength', 'Draw a map of your home together, then use it to hide and find a toy.'],
  ['Singing and rhythm', 'Music strength', 'Clap a pattern and let your child copy it. Then swap, and you copy theirs.'],
  ['Running and dancing', 'Body strength', 'Act out an animal without any sound, and guess each other’s.'],
  ['Playing with friends', 'People strength', 'Ask your child to teach someone a game, then ask how they explained it.'],
  ['Quiet time alone', 'Self strength', 'At bedtime, share one thing that felt good today and one that felt hard.'],
  ['Plants and animals', 'Nature strength', 'Plant a few methi seeds in a cup and draw what changes each day.'],
];
const idea = $('#idea');
const chips = ideas.map((row, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = row[0];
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

// Enquiry: opens the parent's own email app. Nothing is sent or stored by this page.
const form = $('#enquiry'), val = (id) => $('#' + id).value.trim();
const enquiry = () => `Name: ${val('parent')}\nPhone: ${val('phone')}\nGrade: ${val('grade')}` + (val('message') ? `\n\n${val('message')}` : '');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  $('#ready').hidden = false;
  $('#note').textContent = 'Your email is ready. Press send in your email app to reach us.';
  location.href = `mailto:connectwithblum@gmail.com?subject=${encodeURIComponent('Admission enquiry: ' + val('grade'))}&body=${encodeURIComponent(enquiry().replace(/\n/g, '\r\n'))}`;
});
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(enquiry()); $('#copy').textContent = 'Copied'; }
  catch { $('#copy').textContent = 'Couldn’t copy. Please call us instead.'; }
});
}

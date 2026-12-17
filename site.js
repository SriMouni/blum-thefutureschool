{
const $ = (s) => document.querySelector(s);
document.documentElement.classList.add('js');

// Menu on small screens
const menu = $('.menu'), nav = $('#nav');
const setMenu = (on) => { menu.setAttribute('aria-expanded', on); nav.classList.toggle('on', on); };
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('on')) { setMenu(false); menu.focus(); } });

// Multiple intelligences: [what children love, strength, idea to try at home, colour]
const ideas = [
  ['Telling stories', 'Word strength', 'Start a story with one sentence, then take turns adding the next.', '#cfe8f9'],
  ['Puzzles and numbers', 'Number and logic strength', 'Sort the kitchen spoons, lids or dals, and ask your child to explain the rule.', '#ffe2ae'],
  ['Drawing and building', 'Picture strength', 'Draw a map of your home together, then use it to hide and find a toy.', '#c5ebdd'],
  ['Singing and rhythm', 'Music strength', 'Clap a pattern and let your child copy it. Then swap, and you copy theirs.', '#ead6f4'],
  ['Running and dancing', 'Body strength', 'Act out an animal without any sound, and guess each other’s.', '#ffd3c4'],
  ['Playing with friends', 'People strength', 'Ask your child to teach someone a game, then ask how they explained it.', '#c5ebdd'],
  ['Quiet time alone', 'Self strength', 'At bedtime, share one thing that felt good today and one that felt hard.', '#ffe2ae'],
  ['Plants and animals', 'Nature strength', 'Plant a few methi seeds in a cup and draw what changes each day.', '#cfe8f9'],
];
const idea = $('#idea');
const chips = ideas.map((row, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = row[0]; b.style.setProperty('--p', row[3]);
  b.addEventListener('click', () => pick(i));
  $('#chips').append(b);
  return b;
});
function pick(i) {
  const [title, kind, tryIt, colour] = ideas[i];
  chips.forEach((c, n) => c.setAttribute('aria-pressed', n === i));
  idea.style.setProperty('--p', colour);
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

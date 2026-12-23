const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  const open = document.getElementById('nav').classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});

const clock = document.getElementById('countdown');
if (clock) {
  const target = new Date(clock.dataset.date);
  const tick = () => {
    const s = Math.floor((target - Date.now()) / 1000);
    if (s <= 0) {
      const over = Date.now() >= new Date(clock.dataset.end);
      clock.previousElementSibling.textContent = over ? 'That’s a wrap' : 'Gates are open';
      clock.textContent = over ? 'See you next year' : 'The meet has started';
      return;
    }
    clock.textContent = `${Math.floor(s / 86400)}d ${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}m ${s % 60}s`;
  };
  tick();
  setInterval(tick, 1000);
}

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === button));
    document.querySelectorAll('[data-time]').forEach(row => {
      row.hidden = button.dataset.filter !== 'all' && row.dataset.time !== button.dataset.filter;
    });
  });
});

const form = document.getElementById('entry');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('result').textContent = 'Your booking details look complete. This is a demo, so nothing has been sent.';
});

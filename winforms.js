function toggle(header) {
  const block = header.closest('.week-block');
  block.classList.toggle('open');
}

const sections = document.querySelectorAll('.phase-block');
const navItems = document.querySelectorAll('.pnav-item');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navItems.forEach(n => n.classList.remove('active'));
      const active = document.querySelector(`.pnav-item[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-20% 0px -70% 0px' });
sections.forEach(s => observer.observe(s));

document.querySelectorAll('.phase-block').forEach(phase => {
  const first = phase.querySelector('.week-block');
  if (first) first.classList.add('open');
});

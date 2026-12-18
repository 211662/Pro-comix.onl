const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

document.querySelectorAll('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.comic-card').forEach((card) => {
      card.classList.toggle('hidden', filter !== 'all' && !card.dataset.genre.includes(filter));
    });
  });
});

document.querySelector('#menuBtn').addEventListener('click', (event) => {
  const header = document.querySelector('.header');
  const open = header.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-links a').forEach((link) => link.addEventListener('click', () => {
  document.querySelector('.header').classList.remove('open');
  document.querySelector('#menuBtn').setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('[data-query]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('#searchInput').value = button.dataset.query;
    document.querySelector('#searchInput').focus();
  });
});

document.querySelector('#searchForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const query = document.querySelector('#searchInput').value.trim();
  const target = query ? `https://comix.li/search?q=${encodeURIComponent(query)}` : 'https://comix.li/';
  window.open(target, '_blank', 'noopener');
});

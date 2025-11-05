const skillItems = document.querySelectorAll('.skill-item');

window.addEventListener('scroll', () => {
  skillItems.forEach(item => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      item.classList.add('visible');
    } else {
      item.classList.remove('visible');
    }
  });
});
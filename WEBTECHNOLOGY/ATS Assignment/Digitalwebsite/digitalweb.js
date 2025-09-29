
  document.querySelectorAll('.circle').forEach(circle => {
    const value = circle.getAttribute('data-percent');
    circle.style.setProperty('--percent', value + '%');
  });

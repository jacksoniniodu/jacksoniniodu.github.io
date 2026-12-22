const viewer = document.querySelector('.viewer');
const projects = Array.from(document.querySelectorAll('.project'));
for (const project of projects) {
  const preview = project.querySelector('.preview');
  preview.setAttribute('aria-haspopup', 'dialog');
  preview.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const image = viewer.querySelector('img');
    image.src = preview.href;
    image.hidden = false;
    image.alt = preview.querySelector('img').alt;
    document.getElementById('caption').textContent = project.querySelector('h3').textContent;
    viewer.showModal();
  });
}
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});

const actions = [
  { label: 'Selected projects', hint: 'Compare the three apps', run: () => (location.hash = 'work') },
  { label: 'About me', hint: 'Education and experience', run: () => (location.hash = 'about') },
];
for (const project of projects) {
  const name = project.querySelector('h3').textContent;
  const type = project.querySelector('.label').textContent;
  actions.push(
    {
      label: name + ' demo',
      hint: type + ' · Open live app',
      run: () => project.querySelector('.demo').click(),
    },
    {
      label: name + ' source',
      hint: 'Read the code on GitHub',
      run: () => project.querySelector('.source').click(),
    },
    {
      label: name + ' preview',
      hint: 'Enlarge screenshot',
      run: () => project.querySelector('.preview').click(),
    },
  );
}
actions.push({
  label: 'GitHub profile',
  hint: 'Browse all repositories',
  run: () => document.querySelector('.github').click(),
});
attachCommands(document.querySelector('.command-trigger'), () => actions);

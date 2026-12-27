/**
 * Ties each line of the demo's schema to its box in the drawing: pointing at one lights both
 * and says in words what the line means.
 */
const demo = document.querySelector('.demo');
const meaning = document.getElementById('meaning');

function lightDeclaration(name) {
  for (const part of demo.querySelectorAll('[data-declaration]')) {
    part.classList.toggle('lit', part.dataset.declaration === name);
  }
  meaning.textContent = demo.querySelector(`button[data-declaration="${name}"]`).dataset.meaning;
}

for (const part of demo.querySelectorAll('[data-declaration]')) {
  for (const event of ['pointerenter', 'focus', 'click']) {
    part.addEventListener(event, () => lightDeclaration(part.dataset.declaration));
  }
}
// one pair lit from the start shows that the two sides answer each other
lightDeclaration('description');

const addBtn = document.querySelector<HTMLButtonElement>('#add-recipe-btn');
const formContainer = document.querySelector<HTMLDivElement>('#add-recipe');
const recipesList = document.querySelector<HTMLDivElement>('#recipes-list');

function createForm() {
  const form = document.createElement('form');
  form.className = 'add-recipe-form';

  // Champ titre
  const titleInput = document.createElement('input');
  titleInput.type = 'text';
  titleInput.name = 'titre';
  titleInput.placeholder = 'Titre';
  titleInput.maxLength = 32;
  titleInput.required = true;

  // Champ durée
  const durationInput = document.createElement('input');
  durationInput.type = 'number';
  durationInput.name = 'duree';
  durationInput.placeholder = 'Durée (min)';
  durationInput.min = '1';
  durationInput.max = '60';
  durationInput.required = true;

  // Bouton submit
  const submitBtn = document.createElement('button');
  submitBtn.type = 'submit';
  submitBtn.textContent = 'Ajouter';

  form.append(titleInput, durationInput, submitBtn);
  return form;
}

function createRecipeCard(title, duration) {
  const card = document.createElement('div');
  card.className = 'recipe-card';

  const h2 = document.createElement('h2');
  h2.textContent = title;

  const p = document.createElement('p');
  p.textContent = `${duration} min`;

  card.append(h2, p);
  return card;
}

// 3. Clic sur le bouton → afficher le formulaire
addBtn.addEventListener('click', () => {
  // Éviter les doublons
  if (formContainer?.querySelector('form')) return;

  const form = createForm();
  formContainer?.appendChild(form);

  // 4. Soumission → créer la carte + retirer le formulaire
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const title = String(formData.get('titre'));
    const duration = Number(formData.get('duree'));

    if (!title || !duration) return;

    const card = createRecipeCard(title, duration);
    recipesList?.appendChild(card);

    form.remove();
  });
});

const { createElement } = require("react");

const titre = document.querySelector('h1') ; // afficher le titre
console.log(titre.textContent);


// const modifie = document.querySelector('h2') ; ---> 1iere methode
// modifie.textContent = 'Recette modifiée' ;
// console.log(modifie.textContent);


const modifie = document.querySelector('h2') ; //---> 2ieme methode
modifie.innerHTML='<h2>Recette modifiée</h2>'  ;
//console.log(modifie.textContent);

const paragraphe = document.createElement('p'); // cree une balise p
const contenair = document.querySelector('.recipe-card') ; // selection l'endroit ou je veux l'ajouter
paragraphe.innerHTML = '<p>Temps de préparation : 30 min</p>' ; //Met le paragraphe du texte
contenair.appendChild(paragraphe) ; // Ajoute à l a fin

//Tableau de rectte
const recipes = [
    { id: 1, title: 'Pâtes Carbonara', duration: 15 },
     { id: 2, title: 'Risotto', duration: 30 },
    { id: 3, title: 'Soupe Gratinée', duration: 45 } ,
    {id : 4 , title:'Gratin de pommes de Terre' , duration:52},
    {id : 5, title:'Durum aux saveurs' , duration:19}
] ;

const carteParRecette = document.querySelector('#recipes') ;
recipes.forEach(recipe => {
    const card = document.createElement('div') ;
    card.className= 'recipe-card' ;

    card.innerHTML = `<h2>${recipe.title}</h2> <p>⏱ ${recipe.duration} min</p><button data-recipe-id=${recipe.id}>Voir</button>`;
    carteParRecette.appendChild(card) ;
}) ;


//partie 7
/**const nbr = document.createElement('p') ;  -----> ma part 
const ajout = document.querySelector('#count') ;
let i = 0 ;
recipes.forEach(recipe => {
    i++ ;
    if(recipe.duration <= 20) {
       nbr.innerHTML = `<p>count = ${i} </p>`;
    }
}) ;

ajout.appendChild(nbr) ;
**/ 

const countEl = document.querySelector('#count');
let i = 0;

recipes.forEach(recipe => {
  if (recipe.duration <= 20) {
    i++;  // ← on incrémente SEULEMENT si la condition est vraie
  }
});

if (countEl) {
  countEl.textContent = `count = ${i}`;
}



recipes.forEach((recipe , index) => {
  if(recipe.duration <= 20) {
    contenair[index]?.classList.add('quick') ;
  }
});




import type { Question } from "../models/Questions";

export const questions : Question[] = [

     {
        id: 1,
        text: "Quelle est la capitale de la Belgique ?",
        choices: ["Paris", "Bruxelles", "Londres", "Berlin"],
        answerIndex: 1
    },
    {
        id: 2,
        text: "Combien font 5 x 6 ?",
        choices: ["25", "30", "35", "40"],
        answerIndex: 1
    },
    {
        id: 3,
        text: "Quel langage est principalement utilisé pour structurer une page web ?",
        choices: ["CSS", "Java", "HTML", "Python"],
        answerIndex: 2
    },
    {
        id: 4,
        text: "Quelle planète est surnommée la planète rouge ?",
        choices: ["Vénus", "Mars", "Jupiter", "Saturne"],
        answerIndex: 1
    },
    {
        id: 5,
        text: "Quel est le résultat de 2 puissance 3 ?",
        choices: ["6", "8", "9", "12"],
        answerIndex: 1
    }
] ;
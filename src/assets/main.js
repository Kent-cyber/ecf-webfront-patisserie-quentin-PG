/* ECF Patisserie */

import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

// Récupération des données JSON

async function getJson(pathToJson) {
    try {
        // Après cette ligne, notre fonction attendra que l'appel à `fetch()`
        // soit réglé, soit on aura un objet Response dans la variable reponse
        // soit on aura une erreur qui sera levée
        const response = await fetch(pathToJson);

        if (!response.ok) {
            throw new Error(`Erreur du chargement JSON : ${response.status}`);
        }
        // Après cette ligne, notre fonction attendra que l'appel à
        // `response.json()` soit réglé et la variable json contiendra
        // un objet JSON ou alors une erreur sera levée

        const json = await response.json();
        return json;

    } catch (error) {
        console.error('Erreur : ', error);
    }
}

// Application Vue.js

createApp({

    data() {
        return {
            
            // Récupération des données
            myTable: []
        }
    },

    async mounted() {
        this.myTable = await getJson('./data/concours.json');
    },

    computed: {
        candidates() {
            const candidates = {};

            this.myTable.forEach((grade) => { // Regroupement des notes par candidat
                const name = grade.candidate;

                if (!candidates[name]) { // si il voit un nouveau nom
                    candidates[name] = { // ajoute dans un objet
                        candidate: grade.candidate,
                        pastry: grade.pastry,
                        taste: 0,
                        presentation: 0,
                        originality: 0,
                        average: 0,
                        image: grade.image
                    }
                }

                candidates[name].taste += grade.taste;
                candidates[name].presentation += grade.presentation;
                candidates[name].originality += grade.originality;
            });

            // Calcul de la moyenne
            return Object.values(candidates).map((candidate) => {
                
                candidate.average = (candidate.taste + candidate.presentation + candidate.originality) / 3;

                candidate.taste /= 4;
                candidate.presentation /= 4;
                candidate.originality /= 4;
                candidate.average /= 4;
                
                return candidate;
            }).sort((a, b) => b.moyenne - a.moyenne); // Trie le tableau

        }
    }

}).mount('#concours');
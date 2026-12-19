if(localStorage.getItem('boost-theme')==='dark')document.documentElement.classList.add('dark')

const demoHistory = {
  "names": [
    "Inès",
    "Yanis",
    "Salma",
    "Adam",
    "Nour"
  ],
  "events": [
    {
      "day": 22,
      "owner": 2,
      "peer": 0,
      "kind": "resource",
      "data": {
        "title": "Du carré au rectangle",
        "subject": "Mathématiques",
        "level": "1AC",
        "type": "Quiz",
        "lesson": "Pour calculer une aire, multiplie la longueur par la largeur dans la même unité.",
        "exercise": "Quelle est l’aire d’un rectangle de 6 cm sur 4 cm ?",
        "options": [
          "20 cm²",
          "24 cm²",
          "10 cm²"
        ],
        "answer": 1,
        "key": 1,
        "why": "On multiplie 6 par 4. Le résultat est 24 cm²."
      }
    },
    {
      "day": 21,
      "owner": 1,
      "peer": 2,
      "kind": "diagnostic",
      "data": {
        "answers": [
          1,
          0,
          1,
          2,
          0,
          2,
          2,
          1,
          1,
          2
        ],
        "level": "1AC",
        "score": 5
      }
    },
    {
      "day": 21,
      "owner": 3,
      "peer": 2,
      "kind": "diagnostic",
      "data": {
        "answers": [
          0,
          0,
          1,
          1,
          1,
          2,
          1,
          1,
          1,
          2
        ],
        "level": "1AC",
        "score": 7
      }
    },
    {
      "day": 21,
      "owner": 4,
      "peer": 2,
      "kind": "diagnostic",
      "data": {
        "answers": [
          1,
          0,
          2,
          1,
          0,
          2,
          2,
          2,
          0,
          0
        ],
        "level": "1AC",
        "score": 4
      }
    },
    {
      "day": 21,
      "owner": 5,
      "peer": 2,
      "kind": "diagnostic",
      "data": {
        "answers": [
          0,
          2,
          1,
          1,
          0,
          2,
          1,
          1,
          1,
          2
        ],
        "level": "1AC",
        "score": 9
      }
    },
    {
      "day": 21,
      "owner": 6,
      "peer": 2,
      "kind": "diagnostic",
      "data": {
        "answers": [
          1,
          2,
          1,
          2,
          0,
          2,
          1,
          2,
          1,
          2
        ],
        "level": "1AC",
        "score": 6
      }
    },
    {
      "day": 20,
      "owner": 2,
      "peer": 1,
      "kind": "assign",
      "data": {
        "goal": "Calculer une fraction et une aire",
        "ids": [
          -1,
          -4,
          "quiz"
        ],
        "steps": [
          "Additionner à dénominateur commun",
          "Mesurer un carré",
          "Quiz sur le rectangle"
        ]
      }
    },
    {
      "day": 20,
      "owner": 2,
      "peer": 3,
      "kind": "assign",
      "data": {
        "goal": "Calculer une fraction et une aire",
        "ids": [
          -1,
          -4,
          "quiz"
        ],
        "steps": [
          "Additionner à dénominateur commun",
          "Mesurer un carré",
          "Quiz sur le rectangle"
        ]
      }
    },
    {
      "day": 20,
      "owner": 2,
      "peer": 4,
      "kind": "assign",
      "data": {
        "goal": "Calculer une fraction et une aire",
        "ids": [
          -1,
          -4,
          "quiz"
        ],
        "steps": [
          "Additionner à dénominateur commun",
          "Mesurer un carré",
          "Quiz sur le rectangle"
        ]
      }
    },
    {
      "day": 20,
      "owner": 2,
      "peer": 5,
      "kind": "assign",
      "data": {
        "goal": "Calculer une fraction et une aire",
        "ids": [
          -1,
          -4,
          "quiz"
        ],
        "steps": [
          "Additionner à dénominateur commun",
          "Mesurer un carré",
          "Quiz sur le rectangle"
        ]
      }
    },
    {
      "day": 20,
      "owner": 2,
      "peer": 6,
      "kind": "assign",
      "data": {
        "goal": "Calculer une fraction et une aire",
        "ids": [
          -1,
          -4,
          "quiz"
        ],
        "steps": [
          "Additionner à dénominateur commun",
          "Mesurer un carré",
          "Quiz sur le rectangle"
        ]
      }
    },
    {
      "day": 19,
      "owner": 1,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -1
      }
    },
    {
      "day": 19,
      "owner": 1,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -1,
        "answer": 2,
        "ok": false,
        "title": "Additionner des fractions",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 19,
      "owner": 1,
      "peer": 2,
      "kind": "message",
      "data": {
        "text": "Je trouve 5/14. Pourquoi ne faut-il pas additionner les deux 7 ?",
        "rid": -1
      }
    },
    {
      "day": 18,
      "owner": 3,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -1
      }
    },
    {
      "day": 18,
      "owner": 3,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -1,
        "answer": 1,
        "ok": true,
        "title": "Additionner des fractions",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 18,
      "owner": 4,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -1
      }
    },
    {
      "day": 18,
      "owner": 4,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -1,
        "answer": 2,
        "ok": false,
        "title": "Additionner des fractions",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 18,
      "owner": 5,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -1
      }
    },
    {
      "day": 18,
      "owner": 5,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -1,
        "answer": 1,
        "ok": true,
        "title": "Additionner des fractions",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 18,
      "owner": 6,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -1
      }
    },
    {
      "day": 18,
      "owner": 6,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -1,
        "answer": 1,
        "ok": true,
        "title": "Additionner des fractions",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 18,
      "owner": 2,
      "peer": 1,
      "kind": "message",
      "data": {
        "text": "Dessine sept parts égales. Colorie deux parts puis trois autres. Combien de parts y a-t-il en tout, coloriées ou non ?",
        "rid": -1
      }
    },
    {
      "day": 17,
      "owner": 1,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -1
      }
    },
    {
      "day": 17,
      "owner": 1,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -1,
        "answer": 1,
        "ok": true,
        "title": "Additionner des fractions",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 17,
      "owner": 1,
      "peer": 0,
      "kind": "note",
      "data": {
        "rid": -1,
        "text": "2/7 + 3/7 = 5/7. La taille des parts reste la même, donc je garde le 7."
      }
    },
    {
      "day": 15,
      "owner": 1,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -4
      }
    },
    {
      "day": 15,
      "owner": 1,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -4,
        "answer": 0,
        "ok": true,
        "title": "Calculer une aire",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 14,
      "owner": 1,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": "quiz"
      }
    },
    {
      "day": 14,
      "owner": 1,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": "quiz",
        "answer": 1,
        "ok": true,
        "title": "Du carré au rectangle",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 13,
      "owner": 3,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -4
      }
    },
    {
      "day": 13,
      "owner": 3,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -4,
        "answer": 0,
        "ok": true,
        "title": "Calculer une aire",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 13,
      "owner": 5,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -4
      }
    },
    {
      "day": 13,
      "owner": 5,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -4,
        "answer": 0,
        "ok": true,
        "title": "Calculer une aire",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 13,
      "owner": 6,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -4
      }
    },
    {
      "day": 13,
      "owner": 6,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -4,
        "answer": 1,
        "ok": false,
        "title": "Calculer une aire",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 13,
      "owner": 2,
      "peer": 1,
      "kind": "assign",
      "data": {
        "goal": "Observer, mesurer et expliquer",
        "ids": [
          -2,
          -3,
          -10,
          -7,
          -9
        ],
        "steps": [
          "Interpréter un pH",
          "Reconnaître la cellule",
          "Expliquer le rôle du CO₂",
          "Isoler une inconnue",
          "Distinguer masse et quantité de matière"
        ]
      }
    },
    {
      "day": 12,
      "owner": 1,
      "peer": 0,
      "kind": "favorite",
      "data": {
        "rid": -2,
        "on": true
      }
    },
    {
      "day": 12,
      "owner": 1,
      "peer": 2,
      "kind": "lab",
      "data": {
        "fluid": "0",
        "prediction": "Acide",
        "answer": "Acide",
        "result": "Jus de citron · pH 2 · Prédiction correcte. Acide car le pH est inférieur à 7."
      }
    },
    {
      "day": 11,
      "owner": 1,
      "peer": 2,
      "kind": "lab",
      "data": {
        "fluid": "2",
        "prediction": "Neutre",
        "answer": "Basique",
        "result": "Eau savonneuse · pH 10 · Basique car le pH est supérieur à 7."
      }
    },
    {
      "day": 11,
      "owner": 1,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -2
      }
    },
    {
      "day": 11,
      "owner": 1,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -2,
        "answer": 0,
        "ok": true,
        "title": "Interpréter le pH",
        "subject": "Physique-chimie"
      }
    },
    {
      "day": 10,
      "owner": 1,
      "peer": 0,
      "kind": "note",
      "data": {
        "rid": -2,
        "text": "À 25 °C, un pH inférieur à 7 indique une solution acide. Le savon testé avait un pH de 10, il est basique."
      }
    },
    {
      "day": 9,
      "owner": 1,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -3
      }
    },
    {
      "day": 9,
      "owner": 1,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -3,
        "answer": 2,
        "ok": true,
        "title": "Reconnaître la cellule",
        "subject": "SVT"
      }
    },
    {
      "day": 8,
      "owner": 3,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": "quiz"
      }
    },
    {
      "day": 8,
      "owner": 3,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": "quiz",
        "answer": 2,
        "ok": false,
        "title": "Du carré au rectangle",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 8,
      "owner": 5,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": "quiz"
      }
    },
    {
      "day": 8,
      "owner": 5,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": "quiz",
        "answer": 1,
        "ok": true,
        "title": "Du carré au rectangle",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 8,
      "owner": 1,
      "peer": 0,
      "kind": "chat",
      "data": {
        "question": "À quoi sert le dioxyde de carbone dans une plante ?",
        "fr": "Le dioxyde de carbone fournit le carbone nécessaire à la production de sucres pendant la photosynthèse.",
        "ar": "يوفر ثنائي أكسيد الكربون الكربون اللازم لإنتاج السكريات خلال التركيب الضوئي."
      }
    },
    {
      "day": 7,
      "owner": 1,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -10
      }
    },
    {
      "day": 7,
      "owner": 1,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -10,
        "answer": 1,
        "ok": true,
        "title": "Photosynthèse",
        "subject": "SVT"
      }
    },
    {
      "day": 6,
      "owner": 1,
      "peer": 0,
      "kind": "favorite",
      "data": {
        "rid": -10,
        "on": true
      }
    },
    {
      "day": 5,
      "owner": 1,
      "peer": 2,
      "kind": "diagnostic",
      "data": {
        "answers": [
          0,
          2,
          1,
          1,
          0,
          2,
          2,
          1,
          1,
          2
        ],
        "level": "1AC",
        "score": 8
      }
    },
    {
      "day": 4,
      "owner": 2,
      "peer": 0,
      "kind": "favorite",
      "data": {
        "rid": -7,
        "on": true
      }
    },
    {
      "day": 3,
      "owner": 1,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -7
      }
    },
    {
      "day": 3,
      "owner": 1,
      "peer": 2,
      "kind": "attempt",
      "data": {
        "rid": -7,
        "answer": 0,
        "ok": false,
        "title": "Résoudre une équation",
        "subject": "Mathématiques"
      }
    },
    {
      "day": 2,
      "owner": 1,
      "peer": 2,
      "kind": "message",
      "data": {
        "text": "Pour 5x = 20, j’ai soustrait 5. Comment savoir quelle opération choisir ?",
        "rid": -7
      }
    },
    {
      "day": 1,
      "owner": 2,
      "peer": 1,
      "kind": "message",
      "data": {
        "text": "Tu es passée de 5 à 8 sur 10 ! Dans 5x, le 5 multiplie x. Divise les deux membres par 5, puis vérifie ta réponse par multiplication.",
        "rid": -7
      }
    },
    {
      "day": 0,
      "owner": 1,
      "peer": 2,
      "kind": "use",
      "data": {
        "rid": -7
      }
    }
  ]
}

const questions = {
  "1AC": [
    {
      "level": "1AC",
      "subject": "Mathématiques",
      "title": "Additionner des fractions",
      "question": "Quelle est la somme de 1/4 et 2/4 ?",
      "ar": "ما مجموع الكسرين ⁦1/4⁩ و ⁦2/4⁩؟",
      "choices": [
        "3/4",
        "1/2",
        "1"
      ],
      "arabic": [
        "3/4",
        "1/2",
        "1"
      ],
      "answer": 0,
      "why": "On conserve le dénominateur commun et on additionne les numérateurs.",
      "lesson": "On conserve le dénominateur commun et on additionne les numérateurs.",
      "exercise": "Calcule 2/7 + 3/7.",
      "options": [
        "5/14",
        "5/7",
        "6/7"
      ],
      "key": 1
    },
    {
      "level": "1AC",
      "subject": "Physique-chimie",
      "title": "Interpréter le pH",
      "question": "Une solution de pH 2 à 25 °C est…",
      "ar": "كيف نصنف محلولا أسه الهيدروجيني 2 عند ⁦25 °C⁩؟",
      "choices": [
        "Basique",
        "Neutre",
        "Acide"
      ],
      "arabic": [
        "قاعدي",
        "متعادل",
        "حمضي"
      ],
      "answer": 2,
      "why": "À 25 °C, un pH inférieur à 7 indique une solution acide. Au-dessus de 7, elle est basique.",
      "lesson": "À 25 °C, un pH inférieur à 7 indique une solution acide. Au-dessus de 7, elle est basique.",
      "exercise": "À 25 °C, une solution de pH 9 est…",
      "options": [
        "Basique",
        "Acide",
        "Neutre"
      ],
      "key": 0
    },
    {
      "level": "1AC",
      "subject": "SVT",
      "title": "Reconnaître la cellule",
      "question": "Quelle est l’unité de base du vivant ?",
      "ar": "ما الوحدة الأساسية للكائن الحي؟",
      "choices": [
        "Le tissu",
        "La cellule",
        "L’organe"
      ],
      "arabic": [
        "النسيج",
        "الخلية",
        "العضو"
      ],
      "answer": 1,
      "why": "Les cellules constituent les tissus, qui forment les organes.",
      "lesson": "Les cellules constituent les tissus, qui forment les organes.",
      "exercise": "Quelle structure est constituée de cellules organisées ?",
      "options": [
        "Un atome",
        "Une molécule",
        "Un tissu"
      ],
      "key": 2
    },
    {
      "level": "1AC",
      "subject": "Mathématiques",
      "title": "Calculer une aire",
      "question": "Quelle est l’aire d’un carré de côté 2 cm ?",
      "ar": "ما مساحة مربع طول ضلعه ⁦2 cm⁩؟",
      "choices": [
        "2 cm²",
        "4 cm²",
        "6 cm²"
      ],
      "arabic": [
        "2 cm²",
        "4 cm²",
        "6 cm²"
      ],
      "answer": 1,
      "why": "Multiplie la longueur du côté par elle-même. L’unité est au carré.",
      "lesson": "Multiplie la longueur du côté par elle-même. L’unité est au carré.",
      "exercise": "Aire d’un carré de côté 5 cm ?",
      "options": [
        "25 cm²",
        "20 cm²",
        "10 cm²"
      ],
      "key": 0
    },
    {
      "level": "1AC",
      "subject": "Physique-chimie",
      "title": "Identifier la fusion",
      "question": "Quand la glace devient liquide, on parle de…",
      "ar": "ماذا يسمى تحول الجليد إلى ماء سائل؟",
      "choices": [
        "Fusion",
        "Évaporation",
        "Condensation"
      ],
      "arabic": [
        "انصهار",
        "تبخر",
        "تكاثف"
      ],
      "answer": 0,
      "why": "La fusion transforme un solide en liquide. L’évaporation transforme un liquide en gaz.",
      "lesson": "La fusion transforme un solide en liquide. L’évaporation transforme un liquide en gaz.",
      "exercise": "Quel changement est une fusion ?",
      "options": [
        "L’eau bout",
        "La glace fond",
        "L’eau gèle"
      ],
      "key": 1
    },
    {
      "level": "1AC",
      "subject": "SVT",
      "title": "Comprendre la digestion",
      "question": "Que produit la digestion des aliments ?",
      "ar": "ماذا ينتج عن هضم الأغذية؟",
      "choices": [
        "Des organes",
        "Des roches",
        "Des nutriments"
      ],
      "arabic": [
        "أعضاء",
        "صخور",
        "مواد اقتياتية"
      ],
      "answer": 2,
      "why": "La digestion transforme les aliments en nutriments qui peuvent être absorbés.",
      "lesson": "La digestion transforme les aliments en nutriments qui peuvent être absorbés.",
      "exercise": "Que peut absorber l’intestin ?",
      "options": [
        "Un nutriment",
        "Un organe",
        "Un tissu"
      ],
      "key": 0
    },
    {
      "level": "1AC",
      "subject": "Mathématiques",
      "title": "Résoudre une équation",
      "question": "Quelle valeur de x vérifie l’équation 2x = 6 ?",
      "ar": "ما حل المعادلة ⁦2x = 6⁩؟",
      "choices": [
        "2",
        "3",
        "4"
      ],
      "arabic": [
        "2",
        "3",
        "4"
      ],
      "answer": 1,
      "why": "Divise les deux membres par le coefficient de x.",
      "lesson": "Divise les deux membres par le coefficient de x.",
      "exercise": "Résous 5x = 20.",
      "options": [
        "5",
        "15",
        "4"
      ],
      "key": 2
    },
    {
      "level": "1AC",
      "subject": "Physique-chimie",
      "title": "Mesurer une force",
      "question": "Quelle unité mesure une force ?",
      "ar": "ما وحدة قياس القوة؟",
      "choices": [
        "Le mètre",
        "Le newton",
        "La seconde"
      ],
      "arabic": [
        "المتر",
        "النيوتن",
        "الثانية"
      ],
      "answer": 1,
      "why": "Le newton (N) mesure une force. Le mètre mesure une distance.",
      "lesson": "Deux corps de masses m et M s’attirent. La force exercée par chacun sur l’autre a la même intensité. Elle agit le long de la droite qui relie leurs centres.\n\nF = G × m × M / d²\n\nLa distance d sépare les centres des deux corps. Imagine un satellite que l’on éloigne de la Terre sans changer sa masse. Comment évolue la force qui le retient ?\n\nLa distance intervient au carré. Avec 2d au dénominateur, on obtient (2d)² = 4d². La force vaut donc F/4.",
      "exercise": "Si la distance entre les centres double, que devient la force ?",
      "options": [
        "Elle double",
        "Elle est divisée par deux",
        "Elle est divisée par quatre"
      ],
      "key": 2
    },
    {
      "level": "1AC",
      "subject": "Physique-chimie",
      "title": "Quantité de matière",
      "question": "Quelle est l’unité de quantité de matière ?",
      "ar": "ما وحدة قياس كمية المادة؟",
      "choices": [
        "La mole",
        "Le gramme",
        "Le litre"
      ],
      "arabic": [
        "المول",
        "الغرام",
        "اللتر"
      ],
      "answer": 0,
      "why": "La mole mesure une quantité de matière, le gramme une masse.",
      "lesson": "La mole permet de compter les entités chimiques par lots. Pour un corps pur, sa masse molaire M indique la masse d’une mole.\n\nn = m / M\n\nSi m est exprimée en grammes et M en grammes par mole, la quantité n s’exprime en moles.\n\nOn divise la masse de l’échantillon par la masse d’une mole. 36 / 18 = 2.",
      "exercise": "Quelle quantité représentent 36 g d’eau si M = 18 g/mol ?",
      "options": [
        "2 mol",
        "0,5 mol",
        "18 mol"
      ],
      "key": 0
    },
    {
      "level": "1AC",
      "subject": "SVT",
      "title": "Photosynthèse",
      "question": "Quel gaz la plante absorbe-t-elle pour la photosynthèse ?",
      "ar": "ما الغاز الذي تمتصه النبتة للقيام بالتركيب الضوئي؟",
      "choices": [
        "Le dioxygène",
        "Le diazote",
        "Le dioxyde de carbone"
      ],
      "arabic": [
        "ثنائي الأكسجين",
        "ثنائي الآزوت",
        "ثنائي أكسيد الكربون"
      ],
      "answer": 2,
      "why": "La plante utilise le CO₂ pour fabriquer des sucres.",
      "lesson": "Dans les cellules chlorophylliennes, les chloroplastes captent l’énergie lumineuse. La plante utilise cette énergie pour produire des sucres à partir d’eau et de dioxyde de carbone.\n\nDu dioxygène est libéré au cours de cette transformation.\n\nLe CO₂ fournit les atomes de carbone incorporés aux sucres. Ni H₂O ni O₂ ne contiennent de carbone.",
      "exercise": "D’où vient le carbone des sucres produits ?",
      "options": [
        "De l’eau",
        "Du dioxyde de carbone",
        "Du dioxygène"
      ],
      "key": 1
    }
  ],
  "2AC": [
    {
      "level": "2AC",
      "subject": "Mathématiques",
      "title": "Additionner des fractions",
      "question": "Quelle est la somme de 1/5 et 3/5 ?",
      "ar": "ما مجموع الكسرين ⁦1/5⁩ و ⁦3/5⁩؟",
      "choices": [
        "4/5",
        "1/2",
        "1"
      ],
      "arabic": [
        "4/5",
        "1/2",
        "1"
      ],
      "answer": 0,
      "why": "On conserve le dénominateur commun et on additionne les numérateurs.",
      "lesson": "On conserve le dénominateur commun et on additionne les numérateurs.",
      "exercise": "Calcule 2/7 + 3/7.",
      "options": [
        "5/14",
        "5/7",
        "6/7"
      ],
      "key": 1
    },
    {
      "level": "2AC",
      "subject": "Physique-chimie",
      "title": "Interpréter le pH",
      "question": "Une solution de pH 3 à 25 °C est…",
      "ar": "كيف نصنف محلولا أسه الهيدروجيني 3 عند ⁦25 °C⁩؟",
      "choices": [
        "Basique",
        "Neutre",
        "Acide"
      ],
      "arabic": [
        "قاعدي",
        "متعادل",
        "حمضي"
      ],
      "answer": 2,
      "why": "À 25 °C, un pH inférieur à 7 indique une solution acide. Au-dessus de 7, elle est basique.",
      "lesson": "À 25 °C, un pH inférieur à 7 indique une solution acide. Au-dessus de 7, elle est basique.",
      "exercise": "À 25 °C, une solution de pH 9 est…",
      "options": [
        "Basique",
        "Acide",
        "Neutre"
      ],
      "key": 0
    },
    {
      "level": "2AC",
      "subject": "SVT",
      "title": "Reconnaître la cellule",
      "question": "Quelle est l’unité de base du vivant ?",
      "ar": "ما الوحدة الأساسية للكائن الحي؟",
      "choices": [
        "Le tissu",
        "La cellule",
        "L’organe"
      ],
      "arabic": [
        "النسيج",
        "الخلية",
        "العضو"
      ],
      "answer": 1,
      "why": "Les cellules constituent les tissus, qui forment les organes.",
      "lesson": "Les cellules constituent les tissus, qui forment les organes.",
      "exercise": "Quelle structure est constituée de cellules organisées ?",
      "options": [
        "Un atome",
        "Une molécule",
        "Un tissu"
      ],
      "key": 2
    },
    {
      "level": "2AC",
      "subject": "Mathématiques",
      "title": "Calculer une aire",
      "question": "Quelle est l’aire d’un carré de côté 3 cm ?",
      "ar": "ما مساحة مربع طول ضلعه ⁦3 cm⁩؟",
      "choices": [
        "3 cm²",
        "9 cm²",
        "11 cm²"
      ],
      "arabic": [
        "3 cm²",
        "9 cm²",
        "11 cm²"
      ],
      "answer": 1,
      "why": "Multiplie la longueur du côté par elle-même. L’unité est au carré.",
      "lesson": "Multiplie la longueur du côté par elle-même. L’unité est au carré.",
      "exercise": "Aire d’un carré de côté 5 cm ?",
      "options": [
        "25 cm²",
        "20 cm²",
        "10 cm²"
      ],
      "key": 0
    },
    {
      "level": "2AC",
      "subject": "Physique-chimie",
      "title": "Identifier la fusion",
      "question": "Quand la glace devient liquide, on parle de…",
      "ar": "ماذا يسمى تحول الجليد إلى ماء سائل؟",
      "choices": [
        "Fusion",
        "Évaporation",
        "Condensation"
      ],
      "arabic": [
        "انصهار",
        "تبخر",
        "تكاثف"
      ],
      "answer": 0,
      "why": "La fusion transforme un solide en liquide. L’évaporation transforme un liquide en gaz.",
      "lesson": "La fusion transforme un solide en liquide. L’évaporation transforme un liquide en gaz.",
      "exercise": "Quel changement est une fusion ?",
      "options": [
        "L’eau bout",
        "La glace fond",
        "L’eau gèle"
      ],
      "key": 1
    },
    {
      "level": "2AC",
      "subject": "SVT",
      "title": "Comprendre la digestion",
      "question": "Que produit la digestion des aliments ?",
      "ar": "ماذا ينتج عن هضم الأغذية؟",
      "choices": [
        "Des organes",
        "Des roches",
        "Des nutriments"
      ],
      "arabic": [
        "أعضاء",
        "صخور",
        "مواد اقتياتية"
      ],
      "answer": 2,
      "why": "La digestion transforme les aliments en nutriments qui peuvent être absorbés.",
      "lesson": "La digestion transforme les aliments en nutriments qui peuvent être absorbés.",
      "exercise": "Que peut absorber l’intestin ?",
      "options": [
        "Un nutriment",
        "Un organe",
        "Un tissu"
      ],
      "key": 0
    },
    {
      "level": "2AC",
      "subject": "Mathématiques",
      "title": "Résoudre une équation",
      "question": "Quelle valeur de x vérifie l’équation 3x = 9 ?",
      "ar": "ما حل المعادلة ⁦3x = 9⁩؟",
      "choices": [
        "2",
        "3",
        "4"
      ],
      "arabic": [
        "2",
        "3",
        "4"
      ],
      "answer": 1,
      "why": "Divise les deux membres par le coefficient de x.",
      "lesson": "Divise les deux membres par le coefficient de x.",
      "exercise": "Résous 5x = 20.",
      "options": [
        "5",
        "15",
        "4"
      ],
      "key": 2
    },
    {
      "level": "2AC",
      "subject": "Physique-chimie",
      "title": "Mesurer une force",
      "question": "Quelle unité mesure une force ?",
      "ar": "ما وحدة قياس القوة؟",
      "choices": [
        "Le mètre",
        "Le newton",
        "La seconde"
      ],
      "arabic": [
        "المتر",
        "النيوتن",
        "الثانية"
      ],
      "answer": 1,
      "why": "Le newton (N) mesure une force. Le mètre mesure une distance.",
      "lesson": "Deux corps de masses m et M s’attirent. La force exercée par chacun sur l’autre a la même intensité. Elle agit le long de la droite qui relie leurs centres.\n\nF = G × m × M / d²\n\nLa distance d sépare les centres des deux corps. Imagine un satellite que l’on éloigne de la Terre sans changer sa masse. Comment évolue la force qui le retient ?\n\nLa distance intervient au carré. Avec 2d au dénominateur, on obtient (2d)² = 4d². La force vaut donc F/4.",
      "exercise": "Si la distance entre les centres double, que devient la force ?",
      "options": [
        "Elle double",
        "Elle est divisée par deux",
        "Elle est divisée par quatre"
      ],
      "key": 2
    },
    {
      "level": "2AC",
      "subject": "Physique-chimie",
      "title": "Quantité de matière",
      "question": "Quelle est l’unité de quantité de matière ?",
      "ar": "ما وحدة قياس كمية المادة؟",
      "choices": [
        "La mole",
        "Le gramme",
        "Le litre"
      ],
      "arabic": [
        "المول",
        "الغرام",
        "اللتر"
      ],
      "answer": 0,
      "why": "La mole mesure une quantité de matière, le gramme une masse.",
      "lesson": "La mole permet de compter les entités chimiques par lots. Pour un corps pur, sa masse molaire M indique la masse d’une mole.\n\nn = m / M\n\nSi m est exprimée en grammes et M en grammes par mole, la quantité n s’exprime en moles.\n\nOn divise la masse de l’échantillon par la masse d’une mole. 36 / 18 = 2.",
      "exercise": "Quelle quantité représentent 36 g d’eau si M = 18 g/mol ?",
      "options": [
        "2 mol",
        "0,5 mol",
        "18 mol"
      ],
      "key": 0
    },
    {
      "level": "2AC",
      "subject": "SVT",
      "title": "Photosynthèse",
      "question": "Quel gaz la plante absorbe-t-elle pour la photosynthèse ?",
      "ar": "ما الغاز الذي تمتصه النبتة للقيام بالتركيب الضوئي؟",
      "choices": [
        "Le dioxygène",
        "Le diazote",
        "Le dioxyde de carbone"
      ],
      "arabic": [
        "ثنائي الأكسجين",
        "ثنائي الآزوت",
        "ثنائي أكسيد الكربون"
      ],
      "answer": 2,
      "why": "La plante utilise le CO₂ pour fabriquer des sucres.",
      "lesson": "Dans les cellules chlorophylliennes, les chloroplastes captent l’énergie lumineuse. La plante utilise cette énergie pour produire des sucres à partir d’eau et de dioxyde de carbone.\n\nDu dioxygène est libéré au cours de cette transformation.\n\nLe CO₂ fournit les atomes de carbone incorporés aux sucres. Ni H₂O ni O₂ ne contiennent de carbone.",
      "exercise": "D’où vient le carbone des sucres produits ?",
      "options": [
        "De l’eau",
        "Du dioxyde de carbone",
        "Du dioxygène"
      ],
      "key": 1
    }
  ],
  "3AC": [
    {
      "level": "3AC",
      "subject": "Mathématiques",
      "title": "Additionner des fractions",
      "question": "Quelle est la somme de 1/6 et 4/6 ?",
      "ar": "ما مجموع الكسرين ⁦1/6⁩ و ⁦4/6⁩؟",
      "choices": [
        "5/6",
        "1/2",
        "1"
      ],
      "arabic": [
        "5/6",
        "1/2",
        "1"
      ],
      "answer": 0,
      "why": "On conserve le dénominateur commun et on additionne les numérateurs.",
      "lesson": "On conserve le dénominateur commun et on additionne les numérateurs.",
      "exercise": "Calcule 2/7 + 3/7.",
      "options": [
        "5/14",
        "5/7",
        "6/7"
      ],
      "key": 1
    },
    {
      "level": "3AC",
      "subject": "Physique-chimie",
      "title": "Interpréter le pH",
      "question": "Une solution de pH 4 à 25 °C est…",
      "ar": "كيف نصنف محلولا أسه الهيدروجيني 4 عند ⁦25 °C⁩؟",
      "choices": [
        "Basique",
        "Neutre",
        "Acide"
      ],
      "arabic": [
        "قاعدي",
        "متعادل",
        "حمضي"
      ],
      "answer": 2,
      "why": "À 25 °C, un pH inférieur à 7 indique une solution acide. Au-dessus de 7, elle est basique.",
      "lesson": "À 25 °C, un pH inférieur à 7 indique une solution acide. Au-dessus de 7, elle est basique.",
      "exercise": "À 25 °C, une solution de pH 9 est…",
      "options": [
        "Basique",
        "Acide",
        "Neutre"
      ],
      "key": 0
    },
    {
      "level": "3AC",
      "subject": "SVT",
      "title": "Reconnaître la cellule",
      "question": "Quelle est l’unité de base du vivant ?",
      "ar": "ما الوحدة الأساسية للكائن الحي؟",
      "choices": [
        "Le tissu",
        "La cellule",
        "L’organe"
      ],
      "arabic": [
        "النسيج",
        "الخلية",
        "العضو"
      ],
      "answer": 1,
      "why": "Les cellules constituent les tissus, qui forment les organes.",
      "lesson": "Les cellules constituent les tissus, qui forment les organes.",
      "exercise": "Quelle structure est constituée de cellules organisées ?",
      "options": [
        "Un atome",
        "Une molécule",
        "Un tissu"
      ],
      "key": 2
    },
    {
      "level": "3AC",
      "subject": "Mathématiques",
      "title": "Calculer une aire",
      "question": "Quelle est l’aire d’un carré de côté 4 cm ?",
      "ar": "ما مساحة مربع طول ضلعه ⁦4 cm⁩؟",
      "choices": [
        "4 cm²",
        "16 cm²",
        "18 cm²"
      ],
      "arabic": [
        "4 cm²",
        "16 cm²",
        "18 cm²"
      ],
      "answer": 1,
      "why": "Multiplie la longueur du côté par elle-même. L’unité est au carré.",
      "lesson": "Multiplie la longueur du côté par elle-même. L’unité est au carré.",
      "exercise": "Aire d’un carré de côté 5 cm ?",
      "options": [
        "25 cm²",
        "20 cm²",
        "10 cm²"
      ],
      "key": 0
    },
    {
      "level": "3AC",
      "subject": "Physique-chimie",
      "title": "Identifier la fusion",
      "question": "Quand la glace devient liquide, on parle de…",
      "ar": "ماذا يسمى تحول الجليد إلى ماء سائل؟",
      "choices": [
        "Fusion",
        "Évaporation",
        "Condensation"
      ],
      "arabic": [
        "انصهار",
        "تبخر",
        "تكاثف"
      ],
      "answer": 0,
      "why": "La fusion transforme un solide en liquide. L’évaporation transforme un liquide en gaz.",
      "lesson": "La fusion transforme un solide en liquide. L’évaporation transforme un liquide en gaz.",
      "exercise": "Quel changement est une fusion ?",
      "options": [
        "L’eau bout",
        "La glace fond",
        "L’eau gèle"
      ],
      "key": 1
    },
    {
      "level": "3AC",
      "subject": "SVT",
      "title": "Comprendre la digestion",
      "question": "Que produit la digestion des aliments ?",
      "ar": "ماذا ينتج عن هضم الأغذية؟",
      "choices": [
        "Des organes",
        "Des roches",
        "Des nutriments"
      ],
      "arabic": [
        "أعضاء",
        "صخور",
        "مواد اقتياتية"
      ],
      "answer": 2,
      "why": "La digestion transforme les aliments en nutriments qui peuvent être absorbés.",
      "lesson": "La digestion transforme les aliments en nutriments qui peuvent être absorbés.",
      "exercise": "Que peut absorber l’intestin ?",
      "options": [
        "Un nutriment",
        "Un organe",
        "Un tissu"
      ],
      "key": 0
    },
    {
      "level": "3AC",
      "subject": "Mathématiques",
      "title": "Résoudre une équation",
      "question": "Quelle valeur de x vérifie l’équation 4x = 12 ?",
      "ar": "ما حل المعادلة ⁦4x = 12⁩؟",
      "choices": [
        "2",
        "3",
        "4"
      ],
      "arabic": [
        "2",
        "3",
        "4"
      ],
      "answer": 1,
      "why": "Divise les deux membres par le coefficient de x.",
      "lesson": "Divise les deux membres par le coefficient de x.",
      "exercise": "Résous 5x = 20.",
      "options": [
        "5",
        "15",
        "4"
      ],
      "key": 2
    },
    {
      "level": "3AC",
      "subject": "Physique-chimie",
      "title": "Mesurer une force",
      "question": "Quelle unité mesure une force ?",
      "ar": "ما وحدة قياس القوة؟",
      "choices": [
        "Le mètre",
        "Le newton",
        "La seconde"
      ],
      "arabic": [
        "المتر",
        "النيوتن",
        "الثانية"
      ],
      "answer": 1,
      "why": "Le newton (N) mesure une force. Le mètre mesure une distance.",
      "lesson": "Deux corps de masses m et M s’attirent. La force exercée par chacun sur l’autre a la même intensité. Elle agit le long de la droite qui relie leurs centres.\n\nF = G × m × M / d²\n\nLa distance d sépare les centres des deux corps. Imagine un satellite que l’on éloigne de la Terre sans changer sa masse. Comment évolue la force qui le retient ?\n\nLa distance intervient au carré. Avec 2d au dénominateur, on obtient (2d)² = 4d². La force vaut donc F/4.",
      "exercise": "Si la distance entre les centres double, que devient la force ?",
      "options": [
        "Elle double",
        "Elle est divisée par deux",
        "Elle est divisée par quatre"
      ],
      "key": 2
    },
    {
      "level": "3AC",
      "subject": "Physique-chimie",
      "title": "Quantité de matière",
      "question": "Quelle est l’unité de quantité de matière ?",
      "ar": "ما وحدة قياس كمية المادة؟",
      "choices": [
        "La mole",
        "Le gramme",
        "Le litre"
      ],
      "arabic": [
        "المول",
        "الغرام",
        "اللتر"
      ],
      "answer": 0,
      "why": "La mole mesure une quantité de matière, le gramme une masse.",
      "lesson": "La mole permet de compter les entités chimiques par lots. Pour un corps pur, sa masse molaire M indique la masse d’une mole.\n\nn = m / M\n\nSi m est exprimée en grammes et M en grammes par mole, la quantité n s’exprime en moles.\n\nOn divise la masse de l’échantillon par la masse d’une mole. 36 / 18 = 2.",
      "exercise": "Quelle quantité représentent 36 g d’eau si M = 18 g/mol ?",
      "options": [
        "2 mol",
        "0,5 mol",
        "18 mol"
      ],
      "key": 0
    },
    {
      "level": "3AC",
      "subject": "SVT",
      "title": "Photosynthèse",
      "question": "Quel gaz la plante absorbe-t-elle pour la photosynthèse ?",
      "ar": "ما الغاز الذي تمتصه النبتة للقيام بالتركيب الضوئي؟",
      "choices": [
        "Le dioxygène",
        "Le diazote",
        "Le dioxyde de carbone"
      ],
      "arabic": [
        "ثنائي الأكسجين",
        "ثنائي الآزوت",
        "ثنائي أكسيد الكربون"
      ],
      "answer": 2,
      "why": "La plante utilise le CO₂ pour fabriquer des sucres.",
      "lesson": "Dans les cellules chlorophylliennes, les chloroplastes captent l’énergie lumineuse. La plante utilise cette énergie pour produire des sucres à partir d’eau et de dioxyde de carbone.\n\nDu dioxygène est libéré au cours de cette transformation.\n\nLe CO₂ fournit les atomes de carbone incorporés aux sucres. Ni H₂O ni O₂ ne contiennent de carbone.",
      "exercise": "D’où vient le carbone des sucres produits ?",
      "options": [
        "De l’eau",
        "Du dioxyde de carbone",
        "Du dioxygène"
      ],
      "key": 1
    }
  ]
}

const glossary = [
  [
    1,
    "Force",
    "قوة",
    "Action mécanique capable de déformer un objet ou de modifier son mouvement."
  ],
  [
    1,
    "Gravitation",
    "تجاذب كوني",
    "Attraction entre les corps ayant une masse."
  ],
  [
    1,
    "Masse",
    "كتلة",
    "Grandeur qui s’exprime en kilogrammes."
  ],
  [
    1,
    "Distance",
    "مسافة",
    "Longueur qui sépare deux points."
  ],
  [
    1,
    "Mole",
    "مول",
    "Unité de quantité de matière."
  ],
  [
    1,
    "Masse molaire",
    "كتلة مولية",
    "Masse d’une mole d’une substance."
  ],
  [
    2,
    "Photosynthèse",
    "تركيب ضوئي",
    "Production de matière organique grâce à la lumière."
  ],
  [
    2,
    "Chloroplaste",
    "بلاستيدة خضراء",
    "Compartiment cellulaire où se déroule la photosynthèse chez les plantes."
  ],
  [
    2,
    "Dioxyde de carbone",
    "ثنائي أكسيد الكربون",
    "Gaz de formule CO₂."
  ],
  [
    0,
    "Fraction",
    "كسر",
    "Nombre écrit comme le quotient de deux entiers, avec un dénominateur non nul."
  ],
  [
    0,
    "Numérateur",
    "بسط",
    "Nombre au-dessus de la barre de fraction."
  ],
  [
    0,
    "Dénominateur",
    "مقام",
    "Nombre sous la barre de fraction."
  ],
  [
    0,
    "Somme",
    "مجموع",
    "Résultat d’une addition."
  ],
  [
    0,
    "Produit",
    "جداء",
    "Résultat d’une multiplication."
  ],
  [
    0,
    "Quotient",
    "خارج القسمة",
    "Résultat d’une division."
  ],
  [
    0,
    "Différence",
    "فرق",
    "Résultat d’une soustraction."
  ],
  [
    0,
    "Angle",
    "زاوية",
    "Ouverture entre deux demi-droites de même origine."
  ],
  [
    0,
    "Triangle",
    "مثلث",
    "Polygone à trois côtés."
  ],
  [
    0,
    "Carré",
    "مربع",
    "Quadrilatère à quatre angles droits et quatre côtés égaux."
  ],
  [
    0,
    "Périmètre",
    "محيط",
    "Longueur du contour d’une figure."
  ],
  [
    0,
    "Aire",
    "مساحة",
    "Mesure d’une surface."
  ],
  [
    0,
    "Rayon",
    "شعاع",
    "Distance entre le centre et un point du cercle."
  ],
  [
    0,
    "Diamètre",
    "قطر",
    "Segment qui passe par le centre et relie deux points du cercle."
  ],
  [
    0,
    "Équation",
    "معادلة",
    "Égalité comportant une inconnue à déterminer."
  ],
  [
    0,
    "Inconnue",
    "مجهول",
    "Valeur que l’on cherche."
  ],
  [
    0,
    "Pourcentage",
    "نسبة مئوية",
    "Proportion rapportée à cent."
  ],
  [
    0,
    "Moyenne",
    "متوسط حسابي",
    "Somme des valeurs divisée par leur nombre."
  ],
  [
    0,
    "Droite",
    "مستقيم",
    "Ligne rectiligne sans extrémités."
  ],
  [
    0,
    "Abscisse",
    "أفصول",
    "Première coordonnée dans un repère du plan."
  ],
  [
    1,
    "Volume",
    "حجم",
    "Mesure de l’espace occupé."
  ],
  [
    1,
    "Vitesse",
    "سرعة",
    "Distance parcourue par unité de temps pour un mouvement uniforme."
  ],
  [
    1,
    "Énergie",
    "طاقة",
    "Grandeur qui peut être transférée ou transformée."
  ],
  [
    1,
    "Tension",
    "توتر كهربائي",
    "Différence de potentiel entre deux points, en volts."
  ],
  [
    1,
    "Intensité",
    "شدة التيار",
    "Débit de charge électrique, en ampères."
  ],
  [
    1,
    "Circuit",
    "دارة كهربائية",
    "Ensemble de composants reliés par des conducteurs."
  ],
  [
    1,
    "Atome",
    "ذرة",
    "Entité constituée d’un noyau et d’électrons."
  ],
  [
    1,
    "Molécule",
    "جزيء",
    "Assemblage électriquement neutre d’atomes liés."
  ],
  [
    1,
    "Solution",
    "محلول",
    "Mélange homogène d’un solvant et de solutés."
  ],
  [
    1,
    "Acide",
    "حمضي",
    "À 25 °C, une solution aqueuse de pH inférieur à 7 est acide."
  ],
  [
    1,
    "Basique",
    "قاعدي",
    "À 25 °C, une solution aqueuse de pH supérieur à 7 est basique."
  ],
  [
    1,
    "pH",
    "الأس الهيدروجيني",
    "Indicateur de l’acidité d’une solution."
  ],
  [
    1,
    "Fusion",
    "انصهار",
    "Passage de l’état solide à l’état liquide."
  ],
  [
    1,
    "Évaporation",
    "تبخر",
    "Passage à l’état gazeux à la surface d’un liquide."
  ],
  [
    2,
    "Cellule",
    "خلية",
    "Unité de base du vivant."
  ],
  [
    2,
    "Noyau",
    "نواة",
    "Compartiment qui contient l’essentiel de l’ADN des cellules eucaryotes."
  ],
  [
    2,
    "Tissu",
    "نسيج",
    "Ensemble organisé de cellules."
  ],
  [
    2,
    "Organe",
    "عضو",
    "Partie du corps qui remplit une fonction."
  ],
  [
    2,
    "Respiration",
    "تنفس",
    "Processus qui permet aux cellules de libérer de l’énergie à partir de nutriments."
  ],
  [
    2,
    "Dioxygène",
    "ثنائي الأكسجين",
    "Gaz de formule O₂ utilisé dans la respiration aérobie."
  ],
  [
    2,
    "Digestion",
    "هضم",
    "Transformation des aliments en nutriments absorbables."
  ],
  [
    2,
    "Nutriment",
    "مادة اقتياتية",
    "Substance utilisable par l’organisme."
  ],
  [
    2,
    "Sang",
    "دم",
    "Liquide qui transporte notamment des gaz et des nutriments."
  ],
  [
    2,
    "Écosystème",
    "نظام بيئي",
    "Un milieu et les êtres vivants qui y interagissent."
  ],
  [
    2,
    "Séisme",
    "زلزال",
    "Secousse du sol liée à une libération brusque d’énergie."
  ],
  [
    2,
    "Volcan",
    "بركان",
    "Édifice par lequel des matériaux magmatiques atteignent la surface."
  ],
  [
    2,
    "Roche",
    "صخرة",
    "Matériau naturel composé notamment de minéraux."
  ]
]

const subjects = [
  "Mathématiques",
  "Physique-chimie",
  "SVT"
]

// ---- static-adapter.js ----
// Démonstration autonome. Aucun contrôle de sécurité côté serveur.
// N'utiliser que des identités fictives. Les données restent sur cet appareil.
const storeName='scienceboost-static-v1'
const sessionName='scienceboost-static-profile'
const contact='' // Coordonnées publiques à renseigner
function sampleSchool(){
 return {
  users:[
   {id:1,name:'Yasmine',email:'eleve@demo.ma',role:'student',cls:1,joincode:'ATLAS01'},
   {id:2,name:'M. Amrani',email:'prof@demo.ma',role:'teacher',cls:0}
  ],
  classes:[{id:1,name:'Atlas',level:'1AC',teacher:2}],
  events:[]
 }
}
function addDemoHistory(db){
 if(db.demoVersion)return
 const ids=[0,1,2]
 for(const name of demoHistory.names){
  const id=db.users.length+1
  ids.push(id)
  db.users.push({id,name,role:'student',cls:1})
 }
 const base=db.events.length?Date.parse(db.events[0].stamp):Date.now()
 const quiz=db.events.length+1
 const past=demoHistory.events.map((e,i,rows)=>{
  const data={...e.data}
  if(data.rid==='quiz')data.rid=quiz
  if(data.ids)data.ids=data.ids.map(k=>k==='quiz'?quiz:k)
  const stamp=new Date(base-e.day*86400000-(rows.length-i)*180000).toISOString()
  return {id:i?i-rows.length:quiz,owner:ids[e.owner],peer:ids[e.peer],kind:e.kind,data,stamp}
 })
 db.events=past.concat(db.events)
 db.demoVersion=1
 localStorage.setItem(storeName,JSON.stringify(db))
}
async function demoHash(password,salt){
 const bytes=new TextEncoder().encode(salt+password)
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).join('-')
}
async function localRequest(path,p){
 const db=JSON.parse(localStorage.getItem(storeName)||'null')||sampleSchool()
 addDemoHistory(db)
 const base={demo:true,contact}
 if(path==='logout'){sessionStorage.removeItem(sessionName);return base}
 let u=db.users.find(x=>x.id===Number(sessionStorage.getItem(sessionName)))
 const email=p.email?.trim().toLowerCase()
 if(path==='login'){
  u=db.users.find(x=>x.email===email)
  const ok=u&&(u.id<=2?p.password===(u.id===1?'1111':'9999'):await demoHash(p.password,u.salt)===u.hash)
  if(!ok)throw Error('Adresse ou mot de passe incorrect.')
 }
 if(path==='register'){
  if(db.users.some(x=>x.email===email))throw Error('Adresse déjà utilisée sur cet appareil.')
  if(!p.name.trim()||p.password.length<12)throw Error('Indiquez un nom et au moins 12 caractères.')
  const salt=crypto.randomUUID()
  u={id:db.users.length+1,role:p.role,email,name:p.name.trim(),cls:0,joincode:salt.slice(0,8),salt,hash:await demoHash(p.password,salt)}
  db.users.push(u)
 }
 if(!u){
  if(path==='state')return base
  throw Error('Reconnectez-vous.')
 }
 const prof=u.role==='teacher'
 const groups=()=>db.classes.filter(c=>prof?c.teacher===u.id:c.id===u.cls)
 const pupils=()=>prof?db.users.filter(s=>s.role==='student'&&groups().some(c=>c.id===s.cls)):[]
 const mentor=prof?0:groups()[0]?.teacher||0
 if(path==='bot')throw Error('ScienceBot nécessite un serveur. La question reste dans cet onglet.')
 if(path==='prefs'){u.name=p.name;u.prefs=p}
 if(path==='rename'&&prof)groups().find(c=>c.id===p.cls).name=p.name
 if(path==='class'&&prof)db.classes.push({id:db.classes.length+1,teacher:u.id,name:p.name,level:p.level})
 if(path==='add'&&prof){
  const child=db.users.find(s=>s.role==='student'&&!s.cls&&s.joincode===p.code.trim())
  if(!child||!groups().some(c=>c.id===p.cls))throw Error('Code invalide ou élève déjà rattaché.')
  child.cls=p.cls
 }
 if(path==='event'){
  const {kind}=p
  let data=p.data,peer=0
  if(['message','assign','route'].includes(kind)){
   peer=p.peer
   if(!peer||!(prof?pupils().some(s=>s.id===peer):peer===mentor))throw Error('Destinataire indisponible.')
  }else if(!prof&&['diagnostic','attempt','lab','use','study'].includes(kind))peer=mentor
  const grade=groups()[0]?.level||'1AC'
  if(kind==='study')data=gradeStudy(data)
  if(kind==='diagnostic'){
   data={answers:data.answers,level:grade,score:questions[grade].filter((q,i)=>q.answer===data.answers[i]).length}
  }
  if(kind==='attempt'){
   const r=data.rid<0?questions[grade][-data.rid-1]:db.events.find(e=>e.id===data.rid&&e.kind==='resource'&&e.owner===mentor)?.data
   if(!r)throw Error('Activité introuvable.')
   data={...data,title:r.title,subject:r.subject,ok:data.answer===(r.key??r.answer)}
  }
  db.events.push({id:db.events.length+1,kind,owner:u.id,peer,data,stamp:new Date().toISOString()})
 }
 if(path!=='state')localStorage.setItem(storeName,JSON.stringify(db))
 sessionStorage.setItem(sessionName,u.id)
 const {id,name,role,joincode}=u
 return {...base,user:{id,name,role,joincode,email:u.email},prefs:u.prefs||{},
  classes:groups().map(c=>({...c,mentor:db.users.find(x=>x.id===c.teacher)?.name})),
  students:pupils().map(({id,name,cls})=>({id,name,cls})),
  events:db.events.filter(e=>e.owner===id||e.peer===id||(e.kind==='resource'&&e.owner===mentor))}
}


// ---- lang.js ----
const translations=`Accueil|Home|الرئيسية
Classes|Classes|الأقسام
Ma classe|My class|قسمي
Suivi|Tracking|التتبع
Dossier|Student record|ملف التلميذ
Parcours|Learning paths|المسارات
Ressources|Resources|الموارد
Évaluations|Assessments|التقييمات
Statistiques|Statistics|الإحصائيات
Résultats|Results|النتائج
Laboratoires|Labs|المختبرات
Lexique français-arabe|French-Arabic glossary|المعجم الفرنسي العربي
Notes|Notes|الملاحظات
Messages|Messages|الرسائل
Paramètres|Settings|الإعدادات
Contact|Contact|اتصل بنا
Déconnexion|Log out|تسجيل الخروج
Bonjour|Hello|مرحبا
Tableau de bord|Dashboard|لوحة القيادة
Mode lecture|Reading mode|وضع القراءة
Écouter|Listen|استمع
Arrêter|Stop|توقف
Langue|Language|اللغة
Nom|Name|الاسم
Fuseau horaire|Time zone|المنطقة الزمنية
Lecture DYS|Dyslexia-friendly text|خط ميسر
Interligne élargi|Line spacing|تباعد الأسطر
Contraste élevé|High contrast|تباين عال
Notifications à la connexion|Sign-in notifications|إشعارات الدخول
Enregistrer|Save|حفظ
Aucun diagnostic passé|No assessment taken|لم يتم إجراء التشخيص
Diagnostic|Assessment|التشخيص
Passer mon diagnostic|Start assessment|بدء التشخيص
Reprendre le diagnostic|Resume assessment|متابعة التشخيص
Suivant|Next|التالي
Précédent|Previous|السابق
Voir mes résultats|View results|عرض النتائج
Traduire en arabe|Translate to Arabic|ترجم إلى العربية
Masquer la traduction|Hide translation|إخفاء الترجمة
Reprendre mon parcours|Continue learning|متابعة المسار
Consulter mes résultats|My results|نتائجي
Lire le retour de mon professeur|Read feedback|قراءة الملاحظات
Explorer les ressources|Browse resources|تصفح الموارد
Ouvrir|Open|فتح
Créer une classe|Create a class|إنشاء قسم
Ajouter un élève|Add a student|إضافة تلميذ
Créer un parcours|Create a path|إنشاء مسار
Créer un quiz|Create a quiz|إنشاء اختبار
Ajouter une ressource|Add resource|إضافة مورد
Attribuer|Assign|إسناد
Classe|Class|القسم
Activité|Activity|نشاط
Envoyer|Send|إرسال
Destinataire|Recipient|المستلم
Recherche en français ou en arabe|Search in French or Arabic|البحث بالفرنسية أو العربية
Matière|Subject|المادة
Niveau|Grade|المستوى
Toutes|All|الكل
Tous|All|الكل
Rechercher|Search|بحث
Favoris|Favorites|المفضلة
Fermer|Close|إغلاق
Vérifier ma réponse|Check answer|تحقق من الإجابة
Réessayer|Retry|أعد المحاولة
Mon parcours|My path|مساري
Bonne réponse|Correct answer|إجابة صحيحة
À revoir|Review|للمراجعة
Historique|History|السجل
Écrire à mon enseignant|Message teacher|مراسلة الأستاذ
Lancer l’expérience|Start experiment|بدء التجربة
Expérience|Experiment|تجربة
Revoir cette notion|Review this concept|مراجعة المفهوم
Pratiquer|Practice|تدرب`.split('\n').map(r=>r.split('|'))
function t(s){
 const pos={fr:0,en:1,ar:2}[prefs.lang]
 return translations.find(a=>a[0]===s)?.[pos]??s
}


// ---- learning.js ----
let answers=[],labState,chatDraft=''
function termsIn(s){
 const re=new RegExp('(?<![\\p{L}])('+glossary.map(x=>x[1]).sort((a,b)=>b.length-a.length).join('|')+')(?:s)?(?![\\p{L}])','giu')
 return esc(s).replace(re,(full,m)=>button(full,'defineTerm('+glossary.findIndex(x=>x[1].toLowerCase()===m.toLowerCase())+')','term'))
}
function defineTerm(i){
 const [,fr,ar,def]=glossary[i]
 modal(title(fr)+'<p dir="rtl" lang="ar">'+ar+'</p><p>'+def+'</p>')
}
const translate=()=>button('Traduire en arabe','toggleArabic(this)')
function toggleArabic(b){
 const list=b.parentElement.querySelectorAll('[lang=ar]')
 const hidden=list[0].hidden
 list.forEach(e=>e.hidden=!hidden);b.textContent=t(hidden?'Masquer la traduction':'Traduire en arabe')
}
const arabic=s=>'<span hidden lang="ar" dir="rtl">'+esc(s).replace(/([0-9]+(?:\/[0-9]+)?(?: cm²)?)/g,'<bdi dir="ltr">$1</bdi>')+'</span>'
function options(choices,ar=[],selected){
 return choices.map((v,i)=>`<div class="choice"><input id="a${i}" aria-label="${esc(v)}" type="radio" name="answer" value="${i}" required ${i===selected?'checked':''}><label for="a${i}">${ar.length?termsIn(v):esc(v)} ${ar.length?arabic(ar[i]):''}</label></div>`).join('')
}
function quiz(i=0){
 const q=questions[level][i]
 return '<small>'+level+' · '+q.subject+' · '+(i+1)+' / 10</small><progress value="'+(i+1)+'" max="10"></progress>'+
 form('diagnose','<h2>'+termsIn(q.question.replace(' ?', ' ?'))+'</h2>'+arabic(q.ar)+translate()+options(q.choices,q.arabic,answers[i])+(i?go('Précédent','Diagnostic',i-1):''),i===9?'Voir mes résultats':'Suivant')
}
function startQuiz(){
 answers=last('draft')?.data.answers||[]
 view('Diagnostic',Math.min(9,answers.length))
}
const assessment=()=>button(last('draft')?.data.answers?.length?'Reprendre le diagnostic':'Passer mon diagnostic','startQuiz()','primary')
function results(id=user.id){
 const d=last('diagnostic',id)?.data
 if(!d)return box(title('Aucun diagnostic passé')+(teacher?go('Écrire à l’élève','Messages',id):assessment()))
 const qs=questions[d.level],bad=qs.findIndex((q,i)=>q.answer!==d.answers[i])
 return box('<small>'+d.level+' · Diagnostic</small>'+title(d.score+' / 10')+(bad<0?'Toutes les notions sont acquises.':teacher?button('Attribuer une activité ciblée','assign('+id+','+(-1-bad)+')','primary'):go('Revoir cette notion','Activité',-1-bad,'primary')))+
 qs.map((q,i)=>{
 const ok=q.answer===d.answers[i]
 return box('<small>'+q.subject+' · '+(ok?'Acquis':'À revoir')+'</small>'+title(q.title)+'<p>'+q.question+'<br>Réponse donnée · '+q.choices[d.answers[i]]+'</p><strong>'+q.choices[q.answer]+'</strong><p>'+q.why+'</p>'+(teacher?button('Attribuer','assign('+id+','+(-i-1)+')'):go('Pratiquer','Activité',-1-i)))
 }).join('')
}
function lexicon(){
 return field('Recherche en français ou en arabe','keyword','search','',false).replace('<input','<input oninput="filterTerms()"')+select('Matière','area',['Toutes',...subjects]).replace('<select','<select onchange="filterTerms()"')+
 '<p id="termcount">56 termes</p>'+glossary.map(([n,fr,ar,def])=>'<details data-area="'+subjects[n]+'"><summary>'+fr+' · <bdi dir="rtl" lang="ar">'+ar+'</bdi></summary><p>'+def+'</p></details>').join('')
}
function filterTerms(){
 let norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
 const a=$('[name=area]').value
 all('details').forEach(d=>d.hidden=(a!=='Toutes'&&a!==d.dataset.area)||!norm(d.firstChild.textContent).includes(norm($('[name=keyword]').value)))
 $('#termcount').textContent=all('details:not([hidden])').length+' termes'
}
function activity(id){
 const r=res(id)
 if(!r)return 'Activité indisponible'
 const note=items('note').filter(e=>e.data.rid===id).at(-1)
 const url=/^https:\/\//i.test(r.url)?'<a target="_blank" rel="noopener noreferrer" href="'+esc(r.url)+'">Ouvrir le support ↗</a>':''
 return '<small>'+esc(r.subject)+'</small>'+title(esc(r.title))+'<p class="prose">'+esc(r.lesson)+(r.simple?'<details><summary>Consigne simplifiée</summary>'+esc(r.simple)+'</details>':'')+'</p>' +url+attachmentLink(r)+
 (teacher||!user?box(esc(r.exercise))+(user?button('Attribuer','assign(0,'+id+')'):button('Se connecter','auth()')):form('attempt',title(esc(r.exercise))+options(r.options),'Vérifier ma réponse')+form('note','<label>Ma synthèse<textarea required name="text">'+esc(note?.data.text)+'</textarea></label>','Enregistrer ma note')+go('Poser une question','Messages',id))
}
async function openResource(id){
 if(user&&!teacher)await log('use',{rid:id})
 view('Activité',id)
}
function feedback(e){
 const r=res(e.data.rid)
 return box(title(e.data.ok?'Bonne réponse':'À revoir')+'<p>'+esc(r.title)+' · '+esc(r.options[e.data.answer])+'</p><strong>'+esc(r.options[r.key])+'</strong><p>'+esc(r.why)+'</p>'+go(e.data.ok?'Mon parcours':'Réessayer',e.data.ok?'Parcours':'Activité',r.id,'primary'))
}
const fluids=[['Jus de citron',2],['Eau pure',7],['Eau savonneuse',10]],categories=['Acide','Neutre','Basique']
function labs(){
 return (user&&!teacher?modePage('lab'):'')+box(title('Réaction acido-basique')+'<p>Classe trois solutions à 25 °C selon leur pH simulé.</p>'+(user?button('Lancer l’expérience','beginLab()','primary'):button('Se connecter','auth()')))+row('Optique · lentilles','En préparation')+(user&&!teacher?startLink(5,'lab','Circuit électrique'):'')+items('lab').reverse().map(e=>row(esc(e.data.result),date(e))).join('')
}
function beginLab(){
 view('Expérience')
}
function labPage(){
 if(!labState)return form('predict',select('Solution virtuelle','fluid',fluids.map(([s],i)=>[i,s]))+select('Ma prédiction','prediction',categories),'Mesurer le pH')
 const [name,ph]=fluids[labState.fluid]
 return box(title(name+' · pH '+ph)+'<meter min="0" max="14" value="'+ph+'"></meter><p>À 25 °C, le pH neutre est 7.</p>')+form('interpret',options(categories),'Interpréter la mesure')
}
function bot(){
 return items('chat').map(({data:d})=>box('<strong>'+esc(d.question)+'</strong><p class="prose">'+termsIn(d.fr)+'</p>'+arabic(d.ar)+translate())).join('')+
 form('ask','<label>Question scientifique<textarea name="question" required maxlength="1200" oninput="chatDraft=this.value">'+esc(chatDraft||sessionStorage.getItem('question'+user.id))+'</textarea></label><p role="status" id="status"></p>','Envoyer')
}
function setupLearning(){
 Object.assign(pages,{'Diagnostic':quiz,'Lexique français-arabe':lexicon,'Activité':activity,'Correction':()=>feedback(last('attempt')),'ScienceBot':bot,'Laboratoires':labs,'Expérience':labPage,'Notes':()=>resources.map(r=>{
 const n=items('note').filter(e=>e.data.rid===r.id).at(-1)
 return n?box(title(esc(r.title))+'<p>'+esc(n.data.text)+'</p>'+go('Modifier','Activité',r.id)):''
 }).join('')||'Enregistre une synthèse depuis une activité.'})
 Object.assign(actions,{
 diagnose:async p=>{
 answers[param]=+p.answer
 if(param<9){await log('draft',{answers});view('Diagnostic',param+1)}
 else{await log('diagnostic',{answers});await log('draft',{answers:[]});view('Résultats')}
 },
 attempt:async p=>{await log('attempt',{rid:param,answer:+p.answer});view('Correction')},
 note:async p=>{await log('note',{rid:param,text:p.text});warn('Note enregistrée')},
 predict:p=>{labState=p;view('Expérience')},
 interpret:async p=>{
 const k=+labState.fluid
 const result=fluids[k][0]+' · pH '+fluids[k][1]+' · '+(k===+p.answer?'Bravo !':'À revoir.')+' '+categories[k]+' car le pH est '+['inférieur à','égal à','supérieur à'][k]+' 7.'
 await log('lab',{...labState,answer:categories[p.answer],result});labState=null;view('Laboratoires');modal(title('Résultat')+result)
 },
 ask:async p=>{
 $('#status').textContent='ScienceBot…';chatDraft=p.question;sessionStorage.setItem('question'+user.id,chatDraft)
 try{
 const reply=await api('bot',{...p,context:botContext(),previous:last('chat')?.data})
 await log('chat',{...p,...reply});chatDraft='';sessionStorage.removeItem('question'+user.id);if(page==='ScienceBot'){view(page);scrollTo(0,document.body.scrollHeight)}
 }catch(e){if($('#status'))$('#status').textContent=e.message+' Réessayez.'}
 }
 })
}


// ---- views.js ----
const levels=['1AC','2AC','3AC'],types=['Exercice','Cours interactif','Fiche','Vidéo','Quiz','Activité']
const score=id=>{let d=last('diagnostic',id);return d?d.data.score+' / 10':t('Aucun diagnostic passé')}
const done=(a,id,ev=events)=>ev.some(e=>e.kind==='attempt'&&e.owner===a.peer&&e.id>a.id&&e.data.rid===id&&e.data.ok)
const pending=a=>a.data.ids.find(id=>!done(a,id))
const percent=(n,d)=>d?Math.round(n*100/d)+' %':'—'
const studentName=id=>esc(students.find(s=>s.id===id)?.name)
function nextAction(){
 if(!last('diagnostic')||last('draft')?.data.answers?.length)return assessment()
 const recent=last('use')
 let a=items('assign').find(e=>recent&&e.data.ids.includes(recent.data.rid)&&!done(e,recent.data.rid))
 if(a)return button('Reprendre mon parcours','openResource('+recent.data.rid+')','primary')
 a=items('assign').find(pending)
 if(a)return button('Reprendre mon parcours','openResource('+pending(a)+')','primary')
 if(last('message')?.peer===user.id)return go('Lire le retour de mon professeur','Messages',0,'primary')
 return go('Consulter mes résultats','Résultats',0,'primary')
}
function overview(ev,group=false){
 const attempts=ev.filter(e=>e.kind==='attempt')
 const tests=ev.filter(e=>e.kind==='diagnostic')
 const plans=ev.filter(e=>e.kind==='assign')
 const steps=plans.flatMap(a=>a.data.ids.map(id=>done(a,id,ev)))
 const wins=attempts.filter(e=>e.data.ok).length
 const completed=steps.filter(Boolean).length
 const latest=[...new Map(tests.map(e=>[e.owner,e.data.score])).values()]
 const marks=group?(latest.length?(latest.reduce((x,y)=>x+y,0)/latest.length).toLocaleString('fr',{maximumFractionDigits:1})+' / 10':'—'):tests.length?tests.at(-1).data.score+' / 10':'—'
 const details=group?latest.length+' élèves évalués sur '+students.length:tests.length>1?'Précédent · '+tests.at(-2).data.score+' / 10':tests.length?'Premier diagnostic':'Aucun diagnostic passé'
 return '<div class="snapshot">'+[
 [group?'Diagnostic moyen':'Dernier diagnostic',marks,details],
 ['Réussite',percent(wins,attempts.length),wins+' bonnes réponses sur '+attempts.length],
 ['Progression',percent(completed,steps.length),completed+' étapes sur '+steps.length]
 ].map(([label,value,detail])=>'<div><small>'+label+'</small><strong>'+value+'</strong><span>'+detail+'</span></div>').join('')+'</div>'
}
function dashboard(){
 if(!teacher)return '<h1>'+t('Bonjour')+', '+esc(user.name)+'</h1>'+overview(events)+box('<small>'+level+' · Prochaine étape</small>'+title(esc(last('diagnostic')?res(pending(items('assign').find(pending)||{data:{ids:[]}}))?.title||'Mon parcours':'Aucun diagnostic passé'))+nextAction()+ (last('message')?.peer===user.id?go('Lire le retour de mon professeur','Messages'):'') )+studentHub()+paths()+classInfo()
 return '<h1>'+t('Tableau de bord')+'</h1>'+overview(events,true)+box(title(classes.length+' classe(s) · '+students.length+' élève(s)')+button('Créer un parcours','assign()','primary')+button('Créer un quiz','createResource(true)')+go('Rapport','Statistiques'))+
 classes.map(c=>row(esc(c.name)+' · '+c.level,students.filter(s=>s.cls===c.id).length+' élève(s)')).join('')+teacherHub()+title('Activités récentes')+activityHistory(events.slice(-8))
}
function classInfo(){
 return classes.length?box(title(esc(classes[0].name)+' · '+level)+'<p>'+esc(classes[0].mentor)+'</p>'+go('Écrire à mon enseignant','Messages')):box('Code à transmettre uniquement à ton enseignant pour rejoindre sa classe : <strong>'+user.joincode+'</strong>')
}
function activityHistory(list){
 return list.slice().reverse().map(e=>{
 let d=e.data
 let x={study:e.kind==='study'?studyLabel(d):'',diagnostic:'Diagnostic · '+d.score+' / 10',attempt:esc(d.title)+' · '+(d.ok?'Acquis':'À revoir'),lab:esc(d.result),assign:'Parcours · '+esc(d.goal),message:'Message',use:'Consultation · '+esc(res(d.rid)?.title)}[e.kind]
 if(!x)return ''
 let r=e.kind==='attempt'&&res(d.rid)
 return row((teacher?studentName(e.owner===user.id?e.peer:e.owner)+' · ':'')+x+(r?'<p>'+esc(r.options[d.answer])+' → '+esc(r.options[r.key])+'</p>':''),date(e))
 }).join('')
}
function roster(){
 return classTools()+button('Créer une classe','newClass()','primary')+button('Ajouter un élève','addStudent()')+
 field('Classe ou élève','search','search','',false).replace('<input','<input oninput="filterRoster()"')+
 select('Niveau','grade',['Tous',...levels]).replace('<select','<select onchange="filterRoster()"')+
 classes.map(c=>'<section data-grade="'+c.level+'">'+title(esc(c.name)+' · '+c.level)+students.filter(s=>s.cls===c.id).map(s=>row(esc(s.name)+' · '+score(s.id),go('Dossier','Dossier',s.id))).join('')+'</section>').join('')
}
function filterRoster(){
 let g=$('[name=grade]').value,q=$('[name=search]').value.toLowerCase()
 all('[data-grade]').forEach(c=>{
 let match=c.querySelector('h2').textContent.toLowerCase().includes(q)
 c.querySelectorAll('.row').forEach(r=>r.hidden=!match&&!r.textContent.toLowerCase().includes(q))
 c.hidden=(g!=='Tous'&&g!==c.dataset.grade)||(!match&&!c.querySelector('.row:not([hidden])'))
 })
}
function newClass(){modal(title('Créer une classe')+form('class',field('Nom','name')+select('Niveau','level',levels)))}
const classOpts=()=>classes.map(c=>[c.id,c.name+' · '+c.level])
function addStudent(){
 if(!classes.length)return newClass()
 modal(title('Ajouter un élève')+form('add',select('Classe','cls',classOpts())+field('Code personnel affiché dans Ma classe','code')))
}
function dossier(id){
 const ev=events.filter(e=>e.owner===id||e.peer===id)
 return title(studentName(id))+button('Attribuer une activité','assign('+id+')','primary')+go('Écrire','Messages',id)+analytics(ev,id)+masteryPanel(id)+statsSummary(ev)+paths(id)+activityHistory(ev)+results(id)
}
function paths(id){
 return routeList(id)+items('assign',id).map(a=>{
 const {goal,ids,steps}=a.data
 return box(title(esc(goal))+(teacher?studentName(a.peer):'')+'<progress value="'+ids.filter(k=>done(a,k)).length+'" max="'+ids.length+'"></progress>'+
 ids.map((k,i)=>row((i+1)+'. '+esc(res(k)?.title)+'<p>'+esc(steps[i])+'</p>',(done(a,k)?'✓ Acquis ': 'À faire ')+(teacher?'':button('Ouvrir','openResource('+k+')')))).join(''))
 }).join('')
}
let plan={}
function assign(id=0,rid=0){
 if(!students.length)return modal(title('Ajouter un élève')+go('Classes','Classes'))
 plan={id,rid}
 modal(title('1 / 4 · Objectif')+form('goal',field('Objectif du parcours','goal','text',res(rid)?.title||''),'Suivant'))
}
function createResource(quiz=false){
 modal(title(quiz?'Créer un quiz':'Nouvelle ressource')+form('resource',resourceFields()+field('Titre','title')+select('Matière','subject',subjects)+select('Niveau','level',levels)+select('Type','type',types,quiz?'Quiz':'Exercice')+
 '<label>Cours ou consigne<textarea name="lesson" required></textarea></label>'+field('Support HTTPS facultatif','url','url','',false)+field('Question','exercise')+[1,2,3].map(i=>field('Choix '+i,'c'+i)).join('')+select('Bonne réponse','answer',[1,2,3])+field('Correction','why')))
}
const fav=id=>items('favorite').filter(e=>e.data.rid===id).at(-1)?.data.on
async function favorite(id){await log('favorite',{rid:id,on:!fav(id)});renderList()}
function catalog(){
 return (teacher?button('Ajouter une ressource','createResource()','primary')+button('Exporter JSON','exportResources()')+button('Importer JSON','importResources()'):'')+
 '<div id="filters" oninput="renderList()">'+field('Rechercher','search','search','',false)+select('Matière','subject',['Toutes',...subjects])+select('Niveau','level',['Tous',...levels],teacher?'Tous':level)+select('Type','type',['Tous',...types])+select('Sélection','fav',['Toutes','Favoris'])+'</div><div id="list">'+resourceRows(resources.filter(r=>teacher||r.level===level))+'</div>'
}
function resourceRows(list){
 return list.map(r=>row('<small>'+esc(r.subject)+' · '+esc(r.level)+' · '+esc(r.type)+'</small><h3>'+esc(r.title)+'</h3>'+(teacher?items('use').filter(e=>e.data.rid===r.id).length+' consultation(s)':''),button('Ouvrir','openResource('+r.id+')')+(user?button(fav(r.id)?'★ Favori':'☆ Favori','favorite('+r.id+')'):'')+(teacher?button('Attribuer','assign(0,'+r.id+')'):''))).join('')||'Aucun résultat'
}
function renderList(){
 let f=Object.fromEntries(all('#filters input,#filters select').map(el=>[el.name,el.value]))
 let list=resources.filter(r=>r.id>0||f.level==='Tous')
 if(f.level!=='Tous')list=questions[f.level].map((q,i)=>({...q,id:-1-i,type:'Exercice'})).concat(list)
 $('#list').innerHTML=resourceRows(list.filter(r=>r.title.toLowerCase().includes(f.search.toLowerCase())&&['subject','type','level'].every(k=>['Toutes','Tous',r[k]].includes(f[k]))&&(f.fav==='Toutes'||fav(r.id))))
}
function exportResources(){download('ressources.json',JSON.stringify(resources,null,2))}
function importResources(){modal(title('Importer')+'<input type="file" accept=".json" onchange="upload(this.files[0])">')}
async function upload(file){
 const list=JSON.parse(await file.text())
 if(!Array.isArray(list)||!list.every(r=>r.title&&r.lesson&&(r.exercise||r.question)&&(r.options||r.choices)?.length===3))return warn('Format non reconnu')
 for(let r of list)await log('resource',{...r,level:r.level||level,type:r.type||types[0],exercise:r.exercise||r.question,options:r.options||r.choices,answer:r.key??r.answer,key:r.key??r.answer})
 view('Ressources')
}
function metrics(ev){
 const a=ev.filter(e=>e.kind==='attempt'),paths=ev.filter(e=>e.kind==='assign')
 const steps=paths.flatMap(p=>p.data.ids.map(k=>done(p,k,ev)))
 return '<p>Réussite aux exercices · '+percent(a.filter(e=>e.data.ok).length,a.length)+' ('+a.length+' réponses)<br>Avancement · '+percent(steps.filter(Boolean).length,steps.length)+' ('+steps.length+' étapes attribuées)</p>'
}
function statsSummary(ev){
 const scores=ev.filter(e=>e.kind==='diagnostic')
 const chart=scores.length?box(title('Évolution du diagnostic')+scores.map(e=>'<div class="scoreline"><span>'+ (teacher?studentName(e.owner)+' · ':'')+date(e)+'</span><progress aria-label="Diagnostic" max="10" value="'+e.data.score+'"></progress><b>'+e.data.score+' / 10</b></div>').join('')):''
 return chart+subjectSummary(ev)
}
function subjectSummary(ev){
 return box(metrics(ev)+'<p>Réussite = part des réponses correctes. Avancement = part des étapes validées après attribution. Un tiret indique une absence de données.</p>'+subjects.map(s=>{let a=ev.filter(e=>e.kind==='attempt'&&e.data.subject===s);return row(s,percent(a.filter(e=>e.data.ok).length,a.length))}).join(''))
}
function stats(){
 return analytics(events)+'<div onchange="report()">'+select('Classe','cls',[[0,'Toutes'],...classOpts()])+select('Matière','subject',['Toutes',...subjects])+select('Période','days',[[0,'Depuis le début'],[7,'7 jours'],[30,'30 jours']])+'</div>'+button('Télécharger le rapport','download("rapport.txt",document.querySelector("#report").innerText)','primary')+'<div id="report">'+statsSummary(events)+activityHistory(events)+'</div>'
}
function report(){
 let cls=+$('[name=cls]').value,s=$('[name=subject]').value,days=+$('[name=days]').value
 let ev=events.filter(e=>(!cls||students.some(x=>x.cls===cls&&(x.id===e.owner||x.id===e.peer)))&&(!days||Date.now()-Date.parse(e.stamp)<days*86400000))
 if(s!=='Toutes')ev=ev.map(e=>e.kind==='assign'?{...e,data:{...e.data,ids:e.data.ids.filter(i=>res(i)?.subject===s)}}:e).filter(e=>e.data.subject===s||e.data.ids?.length)
 const grade=$('[name=groupLevel]').value,chapter=$('[name=chapterFilter]').value
 if(grade!=='Tous')ev=ev.filter(e=>students.some(x=>(x.id===e.owner||x.id===e.peer)&&classes.some(c=>c.id===x.cls&&c.level===grade)))
 if(chapter!=='')ev=ev.filter(e=>e.data.unit===+chapter||e.kind==='attempt'&&crosswalk[-e.data.rid]===+chapter)
 $('#report').innerHTML=analytics(ev,null,students.filter(x=>(!cls||x.cls===cls)&&(grade==='Tous'||classes.some(c=>c.id===x.cls&&c.level===grade))).map(x=>x.id))+statsSummary(ev)+activityHistory(ev)
}
function download(name,text){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function messages(id){
 let contacts=teacher?students.map(s=>[s.id,s.name]):classes.map(c=>[c.teacher,c.mentor])
 if(!contacts.length)return teacher?go('Ajouter un élève','Classes'):classInfo()
 let peer=teacher&&id?id:contacts[0][0]
 return select('Destinataire','peer',contacts,peer).replace('<select','<select onchange="view(\'Messages\',+this.value)"')+
 items('message',peer).map(e=>box('<small>'+(e.owner===user.id?'Moi':'Reçu')+' · '+date(e)+'</small>'+attachmentLink(e.data)+'<p>'+esc(e.data.text)+'</p>'+(res(e.data.rid)?go(esc(res(e.data.rid).title),'Activité',e.data.rid):''))).join('')+
 form('message',attachmentField()+select('Activité','rid',[[0,'Aucune'],...resources.map(r=>[r.id,r.title])],teacher?0:id)+'<label>Message<textarea name="text" required></textarea></label>','Envoyer')
}
function settings(){
 return form('prefs',accessFields()+field('Nom','name','text',user.name)+select('Langue','lang',[['fr','Français'],['ar','العربية'],['en','English']],prefs.lang)+select('Fuseau horaire','zone',['Africa/Casablanca','Europe/Paris','UTC'],prefs.zone)+
 [['dys','Lecture DYS'],['space','Interligne élargi'],['contrast','Contraste élevé'],['notify','Notifications à la connexion']].map(([k,s])=>'<label><input type="checkbox" name="'+k+'" '+(prefs[k]?'checked':'')+'>'+t(s)+'</label>').join(''))
}
function setupViews(){
 Object.assign(pages,{'Classes':roster,'Ma classe':()=>classInfo()+paths(),'Suivi':roster,'Dossier':dossier,'Parcours':()=>!user?box(title('Du diagnostic à la pratique')+'<p>Réponds à dix questions. Repère une notion à revoir, puis réalise une activité proposée par ton professeur.</p>'+button('Commencer mon parcours','auth()','primary')):(teacher?button('Créer un parcours','assign()','primary'):nextAction())+paths()+(!teacher?(items('assign').length?go('Explorer les ressources','Ressources'):starterPath()):''),
 'Ressources':catalog,'Statistiques':stats,'Messages':messages,'Paramètres':settings,'Résultats':()=>analytics(events,user.id)+statsSummary(events)+results()+title('Historique')+activityHistory(events),
 'Évaluations':()=>teacher?button('Créer un quiz','createResource(true)','primary')+resourceRows(resources.filter(r=>r.type==='Quiz'))+activityHistory(events):assessment()+paths()+activityHistory(events)})
 Object.assign(actions,{
 class:async p=>{await api('class',p);view('Classes')},
 add:async p=>{await api('add',{...p,cls:+p.cls});view('Classes')},
 prefs:async p=>{await api('prefs',p);view('Paramètres')},
 resource:async p=>{await log('resource',{...p,options:[p.c1,p.c2,p.c3],key:p.answer-1,answer:p.answer-1});view('Ressources')},
 message:async p=>{let peer=+$('[name=peer]').value;await log('message',{...p,rid:+p.rid},peer);view('Messages',teacher?peer:0)},
 goal:p=>{plan.goal=p.goal;modal(title('2 / 4 · Contenus')+form('contents',resources.map(r=>'<label><input name="ids" type="checkbox" value="'+r.id+'" '+(r.id===plan.rid?'checked':'')+'>'+esc(r.title)+'</label>').join(''),'Suivant'))},
 contents:(p,f)=>{plan.ids=new FormData(f).getAll('ids').map(Number);if(!plan.ids.length)return warn('Sélectionnez une activité')
 modal(title('3 / 4 · Étapes')+form('steps',plan.ids.map((k,i)=>field(res(k).title,'s'+i,'text','Étape '+(i+1))).join(''),'Suivant'))},
 steps:p=>{plan.steps=Object.values(p);modal(title('4 / 4 · Attribution')+form('assign',select('Destinataire','target',[...students.map(s=>[s.id,s.name]),...classes.map(c=>[-c.id,'Classe · '+c.name])],plan.id),'Attribuer'))},
 assign:async p=>{
 let targets=students.filter(s=>s.id===+p.target||s.cls===-p.target)
 if(!targets.length)return warn('Classe vide')
 for(let s of targets)await log('assign',plan,s.id)
 view('Parcours')
 }
 })
}

function starterPath(){
 const tested=!!last('diagnostic')
 const studied=items('attempt').some(e=>e.data.ok)
 return '<section class="journey">'+title(t('Mon parcours'))+
 [['Diagnostic',tested?'✓':'1','startQuiz()'],['Ressources',studied?'✓':'2',"view('Ressources')"],['Résultats','3',"view('Résultats')"]].map(([label,num,action])=>button('<b>'+num+'</b>'+t(label)+'<span aria-hidden="true">→</span>',action)).join('')+'</section>'
}




// ---- units.js ----
const units=[
  {
    "id": 0,
    "chapter": "Fractions",
    "skill": "Représenter des parts égales",
    "mission": "Le mystère des fractions",
    "story": "Lina doit partager une réserve d’eau entre huit équipes.",
    "lesson": "Le dénominateur indique le nombre de parts égales. Le numérateur compte les parts retenues.",
    "example": "Sur une tablette de 4 carrés, 1 carré représente 1/4.",
    "hint": "Lis le nombre du bas puis compte les parts coloriées.",
    "subject": "Mathématiques",
    "prerequisite": null,
    "tasks": [
      {
        "question": "Combien de parts égales pour des quarts ?",
        "key": "4"
      },
      {
        "question": "Sélectionne 3 parts sur 8.",
        "key": "3"
      },
      {
        "question": "Combien de huitièmes pour la moitié ?",
        "key": "4"
      },
      {
        "question": "Deux équipes demandent 2/8 et 3/8. Prépare leur réserve sur huit parts.",
        "key": "5"
      },
      {
        "question": "6 parts sur 8 sont utilisées. Combien de huitièmes restent ?",
        "key": "2"
      }
    ]
  },
  {
    "id": 1,
    "chapter": "Nombres relatifs",
    "skill": "Additionner deux nombres relatifs",
    "mission": "Le laboratoire des nombres relatifs",
    "story": "Idriss suit la température sous la glace.",
    "lesson": "Un déplacement positif va vers la droite sur la droite graduée. Un déplacement négatif va vers la gauche.",
    "example": "Depuis −3, avancer de 5 donne 2.",
    "hint": "Dessine le zéro et déplace-toi d’une case par unité.",
    "subject": "Mathématiques",
    "prerequisite": null,
    "tasks": [
      {
        "question": "Quel nombre précède zéro ?",
        "key": "-1"
      },
      {
        "question": "Depuis −2, avance de 5. Place le curseur.",
        "key": "3"
      },
      {
        "question": "Calcule −4 + 6.",
        "key": "2"
      },
      {
        "question": "Il fait −6 °C. La température monte de 4 °C. Combien de degrés maintenant ?",
        "key": "-2"
      },
      {
        "question": "Un sous-marin à −7 m remonte de 8 m. Quelle position en mètres ?",
        "key": "1"
      }
    ]
  },
  {
    "id": 2,
    "chapter": "Équations",
    "skill": "Isoler une inconnue",
    "mission": "La station des équations",
    "story": "Inès doit équilibrer les deux côtés d’une balance.",
    "lesson": "Diviser les deux membres par le même nombre non nul conserve l’égalité.",
    "example": "Si 2x = 8, alors x = 8 ÷ 2 = 4.",
    "hint": "Cherche combien vaut un seul paquet.",
    "subject": "Mathématiques",
    "prerequisite": null,
    "tasks": [
      {
        "question": "3x = 9. Combien vaut x ?",
        "key": "3"
      },
      {
        "question": "Règle la masse x pour obtenir 2x = 10.",
        "key": "5"
      },
      {
        "question": "Résous 4x = 24.",
        "key": "6"
      },
      {
        "question": "Trois boîtes identiques pèsent ensemble 21 kg. Masse d’une boîte en kg ?",
        "key": "7"
      },
      {
        "question": "Résous 5x = 40.",
        "key": "8"
      }
    ]
  },
  {
    "id": 3,
    "chapter": "Géométrie",
    "skill": "Calculer une aire rectangulaire",
    "mission": "Le défi de la géométrie",
    "story": "Nora dessine le plan du jardin de l’école.",
    "lesson": "L’aire du rectangle est le produit de ses deux dimensions dans la même unité.",
    "example": "Un rectangle de 2 m sur 3 m occupe 6 m².",
    "hint": "Compte les rangées puis les cases de chaque rangée.",
    "subject": "Mathématiques",
    "prerequisite": null,
    "tasks": [
      {
        "question": "Aire en m² d’un carré de 2 m de côté ?",
        "key": "4"
      },
      {
        "question": "Choisis une largeur pour une aire de 12 m² avec 3 m de longueur.",
        "key": "4"
      },
      {
        "question": "Aire en m² d’un carré de 5 m de côté ?",
        "key": "25"
      },
      {
        "question": "Un potager mesure 6 m sur 4 m. Quelle aire en m² ?",
        "key": "24"
      },
      {
        "question": "Quelle surface en m² pour un tapis de 7 m sur 3 m ?",
        "key": "21"
      }
    ]
  },
  {
    "id": 4,
    "chapter": "Proportionnalité",
    "skill": "Déterminer le prix unitaire",
    "mission": "La mission des problèmes mathématiques",
    "story": "Sami prépare le budget des fournitures.",
    "lesson": "Dans une situation proportionnelle, divise le prix total par le nombre d’objets pour obtenir le prix unitaire.",
    "example": "Si 4 carnets coûtent 20 DH, un carnet coûte 5 DH.",
    "hint": "Trouve d’abord la valeur pour un objet.",
    "subject": "Mathématiques",
    "prerequisite": 2,
    "tasks": [
      {
        "question": "Deux stylos coûtent 6 DH. Prix d’un stylo ?",
        "key": "3"
      },
      {
        "question": "Choisis le nombre de cahiers à 4 DH pour dépenser 20 DH.",
        "key": "5"
      },
      {
        "question": "Quel est le prix de 3 objets à 7 DH ?",
        "key": "21"
      },
      {
        "question": "Si 4 cahiers coûtent 24 DH, combien coûtent 5 cahiers en DH ?",
        "key": "30"
      },
      {
        "question": "Six livres coûtent 48 DH. Combien coûtent 3 livres ?",
        "key": "24"
      }
    ]
  },
  {
    "id": 5,
    "chapter": "Électricité",
    "skill": "Identifier un circuit fermé",
    "mission": "Réparer le circuit électrique",
    "story": "Amal veut rallumer la balise d’un refuge virtuel.",
    "lesson": "Le courant circule dans une boucle conductrice fermée alimentée par une pile.",
    "example": "Un interrupteur ouvert coupe la boucle même si la pile fonctionne.",
    "hint": "Suis la boucle depuis une borne de la pile jusqu’à l’autre.",
    "subject": "Physique-chimie",
    "prerequisite": null,
    "tasks": [
      {
        "question": "Pour éclairer la lampe, le circuit doit être ouvert ou fermé ?",
        "key": "fermé"
      },
      {
        "question": "Ferme les deux interrupteurs en série pour allumer la lampe.",
        "key": "11"
      },
      {
        "question": "Quel composant fournit l’énergie électrique dans ce montage ?",
        "key": "pile"
      },
      {
        "question": "Un fil est coupé en série. La lampe est-elle allumée ou éteinte ?",
        "key": "éteinte"
      },
      {
        "question": "Deux interrupteurs en série sont ouverts. Combien faut-il en fermer pour éclairer ?",
        "key": "2"
      }
    ]
  },
  {
    "id": 6,
    "chapter": "États de la matière",
    "skill": "Identifier les changements d’état",
    "mission": "Les secrets de la matière",
    "story": "Yanis suit un glaçon dans une serre.",
    "lesson": "À pression atmosphérique, l’eau pure fond à 0 °C et bout vers 100 °C. Pendant un changement d’état les deux phases peuvent coexister.",
    "example": "La glace qui devient liquide subit une fusion.",
    "hint": "Repère l’état de départ et l’état d’arrivée.",
    "subject": "Physique-chimie",
    "prerequisite": null,
    "tasks": [
      {
        "question": "Comment nommer le passage du solide au liquide ?",
        "key": "fusion"
      },
      {
        "question": "Classe les états de l’eau en chauffant depuis la glace.",
        "key": "solide,liquide,gaz"
      },
      {
        "question": "À 20 °C, quel est l’état de l’eau pure à pression atmosphérique ?",
        "key": "liquide"
      },
      {
        "question": "Une flaque disparaît sans bouillir. Quel phénomène se produit ?",
        "key": "évaporation"
      },
      {
        "question": "Comment nommer le passage du liquide au solide ?",
        "key": "solidification"
      }
    ]
  },
  {
    "id": 7,
    "chapter": "Forces et mouvements",
    "skill": "Calculer une vitesse moyenne",
    "mission": "La station des forces et mouvements",
    "story": "Aya mesure la vitesse d’un chariot.",
    "lesson": "La vitesse moyenne est la distance divisée par la durée du trajet.",
    "example": "Parcourir 12 m en 3 s donne 4 m/s.",
    "hint": "Combien de mètres en une seconde ?",
    "subject": "Physique-chimie",
    "prerequisite": null,
    "tasks": [
      {
        "question": "Quelle unité de temps utilise-t-on pour les m/s ?",
        "key": "seconde"
      },
      {
        "question": "Ajuste la vitesse pour parcourir 18 m en 3 s.",
        "key": "6"
      },
      {
        "question": "20 m en 4 s donnent combien de m/s ?",
        "key": "5"
      },
      {
        "question": "Un robot parcourt 56 m en 7 s. Vitesse moyenne en m/s ?",
        "key": "8"
      },
      {
        "question": "Quelle distance en mètres à 4 m/s pendant 9 s ?",
        "key": "36"
      }
    ]
  },
  {
    "id": 8,
    "chapter": "Transformations chimiques",
    "skill": "Appliquer la conservation de la masse",
    "mission": "Les transformations chimiques",
    "story": "Noé vérifie un bilan de masse dans une enceinte fermée.",
    "lesson": "La masse totale d’un système fermé reste constante lors d’une transformation chimique.",
    "example": "Dans un système fermé, 2 g et 6 g de réactifs donnent au total 8 g de produits si tout réagit.",
    "hint": "Additionne toutes les masses, gaz compris.",
    "subject": "Physique-chimie",
    "prerequisite": null,
    "tasks": [
      {
        "question": "Dans un système fermé, la masse totale reste-t-elle constante ?",
        "key": "oui"
      },
      {
        "question": "Ajuste la masse manquante pour obtenir 10 g avec 6 g déjà présents.",
        "key": "4"
      },
      {
        "question": "Masse finale en g de 7 g et 8 g en système fermé ?",
        "key": "15"
      },
      {
        "question": "Sur 20 g de produits, 12 g sont solides. Quelle masse de gaz en g reste dans le récipient ?",
        "key": "8"
      },
      {
        "question": "Le système fermé pèse 32 g avant la transformation. Combien après ?",
        "key": "32"
      }
    ]
  },
  {
    "id": 9,
    "chapter": "Acidité",
    "skill": "Classer des solutions selon leur pH",
    "mission": "Les défis du laboratoire",
    "story": "Meriem replace les étiquettes des échantillons virtuels.",
    "lesson": "À 25 °C une solution aqueuse de pH inférieur à 7 est acide. À 7 elle est neutre. Au-dessus elle est basique.",
    "example": "Une eau savonneuse de pH 10 est basique.",
    "hint": "Compare la valeur à 7.",
    "subject": "Physique-chimie",
    "prerequisite": 6,
    "tasks": [
      {
        "question": "Quel est le pH neutre à 25 °C ?",
        "key": "7"
      },
      {
        "question": "Range ces pH du plus acide au plus basique.",
        "key": "2,7,10"
      },
      {
        "question": "Comment qualifier une solution de pH 3 ?",
        "key": "acide"
      },
      {
        "question": "Un flacon indique pH 9. Quelle étiquette choisir entre acide, basique et neutre ?",
        "key": "basique"
      },
      {
        "question": "Comment qualifier une solution de pH 7 à 25 °C ?",
        "key": "neutre"
      }
    ]
  },
  {
    "id": 10,
    "chapter": "Respiration",
    "skill": "Retracer le trajet de l’air",
    "mission": "Explorer le corps humain",
    "story": "Lina suit un souffle jusqu’aux poumons.",
    "lesson": "L’air inspiré passe par la trachée puis les bronches et les bronchioles avant les alvéoles.",
    "example": "Les alvéoles permettent les échanges entre l’air et le sang.",
    "hint": "Suis les conduits des plus larges aux plus fins.",
    "subject": "SVT",
    "prerequisite": null,
    "tasks": [
      {
        "question": "Quel gaz de l’air passe vers le sang au niveau des alvéoles ?",
        "key": "dioxygène"
      },
      {
        "question": "Range ces étapes dans le sens de l’inspiration.",
        "key": "trachée,bronches,alvéoles"
      },
      {
        "question": "Quel liquide transporte le dioxygène dans les vaisseaux ?",
        "key": "sang"
      },
      {
        "question": "Après les bronchioles, où se font les échanges gazeux ?",
        "key": "alvéoles"
      },
      {
        "question": "Quel conduit se divise en deux bronches principales ?",
        "key": "trachée"
      }
    ]
  },
  {
    "id": 11,
    "chapter": "Digestion",
    "skill": "Retracer le trajet des aliments",
    "mission": "Le voyage des aliments",
    "story": "Sofia suit le trajet d’un morceau de pain.",
    "lesson": "Les aliments passent de la bouche à l’œsophage puis à l’estomac et à l’intestin grêle. La digestion libère des nutriments.",
    "example": "La plupart des nutriments sont absorbés dans l’intestin grêle.",
    "hint": "Distingue le tube digestif des voies respiratoires.",
    "subject": "SVT",
    "prerequisite": null,
    "tasks": [
      {
        "question": "Où commence la mastication ?",
        "key": "bouche"
      },
      {
        "question": "Range les trois étapes dans le sens du trajet des aliments.",
        "key": "bouche,estomac,intestin"
      },
      {
        "question": "Quel organe reçoit les aliments après l’œsophage ?",
        "key": "estomac"
      },
      {
        "question": "Quel organe absorbe la plupart des nutriments ?",
        "key": "intestin grêle"
      },
      {
        "question": "Comment nomme-t-on les substances absorbables issues de la digestion ?",
        "key": "nutriments"
      }
    ]
  },
  {
    "id": 12,
    "chapter": "Écosystèmes",
    "skill": "Construire une chaîne alimentaire",
    "mission": "Enquête sur les écosystèmes",
    "story": "Malik recense les habitants d’une prairie.",
    "lesson": "Une flèche va de la nourriture vers le consommateur. Le premier maillon de cette chaîne est une plante.",
    "example": "Dans herbe → lapin, le lapin mange l’herbe.",
    "hint": "Commence par le producteur puis cherche qui le mange.",
    "subject": "SVT",
    "prerequisite": null,
    "tasks": [
      {
        "question": "Dans herbe → lapin, quel est le producteur ?",
        "key": "herbe"
      },
      {
        "question": "Construis la chaîne du producteur au prédateur.",
        "key": "herbe,lapin,renard"
      },
      {
        "question": "Qui mange le lapin dans cette chaîne ?",
        "key": "renard"
      },
      {
        "question": "Si les renards diminuent et que le reste est stable, les lapins vont-ils augmenter ou diminuer au début ?",
        "key": "augmenter"
      },
      {
        "question": "Dans blé → souris → hibou, quel maillon mange le blé ?",
        "key": "souris"
      }
    ]
  },
  {
    "id": 13,
    "chapter": "Biodiversité",
    "skill": "Dénombrer les espèces présentes",
    "mission": "Protéger la biodiversité",
    "story": "Hiba compare les relevés de deux parcelles.",
    "lesson": "La richesse spécifique est le nombre d’espèces différentes présentes, indépendamment du nombre d’individus.",
    "example": "Deux chats et trois chiens représentent deux espèces.",
    "hint": "Compte chaque espèce une seule fois.",
    "subject": "SVT",
    "prerequisite": 12,
    "tasks": [
      {
        "question": "Combien d’espèces pour cinq lapins ?",
        "key": "1"
      },
      {
        "question": "Sélectionne une seule fois chaque espèce du relevé.",
        "key": "abeille,lapin,renard"
      },
      {
        "question": "Deux renards et huit lapins représentent combien d’espèces ?",
        "key": "2"
      },
      {
        "question": "Une prairie accueille quatre espèces. Une disparaît et deux nouvelles arrivent. Quelle richesse finale ?",
        "key": "5"
      },
      {
        "question": "Dix individus de trois espèces sont rejoints par un individu d’une quatrième espèce. Combien d’espèces ?",
        "key": "4"
      }
    ]
  },
  {
    "id": 14,
    "chapter": "Cellules",
    "skill": "Reconnaître une cellule végétale",
    "mission": "Les mystères du vivant",
    "story": "Rayan observe une feuille au microscope virtuel.",
    "lesson": "Une cellule de feuille verte possède notamment une membrane, un noyau et des chloroplastes. Ces derniers participent à la photosynthèse.",
    "example": "Les chloroplastes apparaissent comme de petits éléments verts dans de nombreuses cellules de feuille.",
    "hint": "Cherche le compartiment vert qui capte la lumière.",
    "subject": "SVT",
    "prerequisite": null,
    "tasks": [
      {
        "question": "Quelle est l’unité de base du vivant ?",
        "key": "cellule"
      },
      {
        "question": "Sélectionne le compartiment où se déroule la photosynthèse.",
        "key": "chloroplaste"
      },
      {
        "question": "Quel compartiment contient la majorité de l’ADN de cette cellule ?",
        "key": "noyau"
      },
      {
        "question": "Quel processus permet de produire des sucres à la lumière dans une feuille verte ?",
        "key": "photosynthèse"
      },
      {
        "question": "Quel gaz fournit le carbone des sucres produits par la plante ?",
        "key": "dioxyde de carbone"
      }
    ]
  }
]

// ---- experiments.js ----
const labsConfig={
 0:['Nombre de parts coloriées',0,8,1],1:['Déplacement depuis −3',-6,9,0],3:['Largeur en mètres',1,9,2],
 5:['Nombre de piles de 1,5 V en série',1,3,1],6:['Température en °C',-15,115,20],7:['Durée du trajet en secondes',1,12,2],
 10:['Volume inspiré en mL',0,600,200],12:['Nombre de renards',0,10,3],14:['Grossissement',1,4,1]
}
const rangeControl=(label,min,max,value,on)=>`<label>${label}<input type="range" min="${min}" max="${max}" value="${value}" oninput="${on}"></label>`
function experiment(i){
 const [label,min,max,value]=labsConfig[i]
 return '<div class="bench">'+title('À toi de manipuler')+'<p>Modèle simplifié. Fais varier le réglage puis décris ce qui change.</p>'+
 rangeControl(label,min,max,value,'observe('+i+',+this.value)')+(i===5?'<label><input type="checkbox" id="switch" onchange="observe(5,+document.querySelector(\'.bench input\').value)">Fermer le circuit</label>':'')+
 '<div id="model">'+model(i,value)+'</div><output id="readout" aria-live="polite">Valeur initiale · '+value+'</output></div>'
}
function observe(i,x){
 recordAid('schéma')
 const closed=$('#switch')?.checked
 const readings={
 0:x+'/8 de la bande · '+(x*12.5)+' %',1:'−3 + ('+x+') = '+(x-3),3:'Aire · '+(3*x)+' m² · Périmètre · '+(2*(3+x))+' m',
 5:(closed?'Lampe allumée':'Lampe éteinte')+' · Tension des piles '+(1.5*x)+' V',
 6:x+' °C · '+(x===0||x===100?'transition possible à pression atmosphérique':x<0?'glace':x<100?'eau liquide':'vapeur'),
 7:'À 4 m/s pendant '+x+' s · '+4*x+' m',10:'Inspiration · '+x+' mL supplémentaires, le volume des poumons augmente.',
 12:'Modèle fictif · 50 lapins au départ, 2 naissances et une capture par renard. Il reste '+(52-x)+' lapins.',
 14:'Zoom ×'+x+' · Le champ observé se réduit quand on grossit l’image.'
 }
 $('#model').innerHTML=model(i,x,closed)
 $('#readout').textContent=readings[i]
}
const scene=(body,label)=>'<svg role="img" aria-label="'+esc(label)+'" viewBox="0 0 360 154" class="schema" fill="none" stroke="#224ae3" stroke-width="3" stroke-linejoin="round">'+body+'</svg>'
const svgText=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#10285a" stroke="none" font-size="15">${s}</text>`
function model(i,x,on=false){
 let body=''
 if(i===0)body=Array.from({length:8},(_,j)=>'<rect x="'+(20+40*j)+'" y="42" width="36" height="70" rx="5" fill="'+(j<x?'#3157e5':'white')+'"/>').join('')
 if(i===1)body='<path d="M20 80H340"/><circle cx="'+(180+(x-3)*16)+'" cy="80" r="9" fill="#ffcf29"/>'+[-9,-6,-3,0,3,6,9].map(j=>svgText(180+j*16,110,j)).join('')
 if(i===3)body=Array.from({length:3*x},(_,j)=>'<rect x="'+(30+32*(j%x))+'" y="'+(28+32*Math.floor(j/x))+'" width="32" height="32" fill="#baeadd"/>').join('')
 if(i===5)body='<path d="M70 30H145 M204 30H290V120H70Z M145 30L204 '+(on?'30':'8')+'"/><circle cx="290" cy="77" r="25" fill="'+(on?'#ffd037':'white')+'"/><path d="M275 62l30 30m-30 0 30-30"/><rect x="56" y="52" width="28" height="43" fill="#a3e6cf"/>'+svgText(169,99,x*1.5+' V')
 if(i===6)body=Array.from({length:24},(_,j)=>'<circle cx="'+(35+(j%8)*40+(x>0?8*Math.sin(j):0))+'" cy="'+(x<=0?84+20*Math.floor(j/8):x>=100?15+j*43%120:70+j*19%64)+'" r="6" fill="#70c7ee"/>').join('')
 if(i===7)body='<path d="M20 10V130H340 M20 130L'+(20+x*25)+' '+(130-x*9)+'"/><circle cx="'+(20+x*25)+'" cy="'+(130-x*9)+'" r="6" fill="#fc3"/>'+svgText(292,148,'Temps (s)')+svgText(89,19,'Distance (m)')
 if(i===10)body='<path d="M180 10V55L133 89M180 55L227 89"/>'+[130,230].map(a=>'<ellipse cx="'+a+'" cy="90" rx="'+(28+x/35)+'" ry="'+(36+x/30)+'" fill="#ffbfa9" fill-opacity=".7"/>').join('')
 if(i===12)body=svgText(180,38,'Herbe → Lapin → Renard')+'<rect x="24" y="60" width="'+(52-x)*6+'" height="23" fill="#9fe7ce"/>'+svgText(180,118,(52-x)+' lapins')
 if(i===14)body='<g transform="translate(180 77) scale('+x+')"><rect x="-85" y="-54" width="170" height="108" rx="25" fill="#ddf5c1"/><circle r="18" fill="#b1a0fa"/>'+[-1,1].map(n=>'<ellipse cx="'+(n*34)+'" cy="8" rx="9" ry="15" fill="#31ae78"/>').join('')+'</g>'
 return scene(body,units[i].chapter+' · '+x)
}
function diagram(i){
 if(labIDs.includes(i))return model(i,labsConfig[i][3])
 const examples={2:'2x = 8    →    x = 8 ÷ 2    →    x = 4',4:'4 carnets → 20 DH     |     1 carnet → 5 DH',8:'2 g + 6 g     →     8 g',9:'Acide    ←    pH 7    →    Basique',11:'Bouche → Estomac → Intestin',13:'Chat + Chat + Chien → 2 espèces'}
 return scene(svgText(180,81,examples[i]),examples[i])
}
function fractionFilm(){
 return '<video controls playsinline preload="none" aria-label="Les huitièmes en 16 secondes, sous-titres intégrés" src="data:video/webm;base64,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"></video><details><summary>Transcription</summary>Une unité partagée en huit parts égales dont trois coloriées représente trois huitièmes.</details>'
}
function setAnswer(val){
 const a=$('#answerField')
 a.value=val
 a.dispatchEvent(new Event('input',{bubbles:true}))
 $('#selected').textContent=val||'Aucune sélection'
}
function pick(b,i){
 const multiple=i===0||i===5||i===13
 if(!multiple)all('.pieces button').forEach(x=>x.ariaPressed='false')
 b.ariaPressed=b.ariaPressed!=='true'
 const active=all('.pieces [aria-pressed=true]')
 let value=active.map(x=>x.value).join(',')
 if(i===0)value=String(active.length)
 if(i===5)value=all('.pieces button').map(x=>x.ariaPressed==='true'?1:0).join('')
 if(i===5)$('#circuit').innerHTML=model(5,1,value==='11')
 setAnswer(value)
}
function arrange(b){
 if(!b)return
 const dest=b.parentNode.id==='bank'?'order':'bank'
 $('#'+dest).append(b)
 setAnswer(all('#order button').map(x=>x.value).join(','))
}
function challenge(i,prev){
 const q=units[i].tasks[1]
 const hidden='<input id="answerField" type="hidden" name="answer"><output id="selected" aria-live="polite">Aucune sélection</output>'
 if([6,9,10,11,12].includes(i)){
 const words=q.key.split(',').reverse()
 return '<p>Clique sur les mots dans l’ordre ou déplace-les dans la zone. Clique à nouveau pour retirer un mot.</p><div id="bank">'+words.map((w,k)=>'<button type="button" id="chip'+k+'" draggable="true" ondragstart="event.dataTransfer.setData(\'text/plain\',this.id)" onclick="arrange(this)" value="'+w+'">'+w+'</button>').join('')+'</div><div id="order" ondragover="event.preventDefault()" ondrop="event.preventDefault();arrange(Array.from(document.querySelectorAll(\'#bank button\')).find(x=>x.id===event.dataTransfer.getData(\'text/plain\')))"></div>'+hidden
 }
 const pieces={0:Array.from({length:8},(_,j)=>j+1),5:['Interrupteur A','Interrupteur B'],13:['abeille','abeille','lapin','renard'],14:['noyau','chloroplaste','membrane']}[i]
 if(pieces)return (i===5?'<div id="circuit">'+model(5,1)+'</div>':i===14?model(14,1):'')+'<div class="pieces part'+i+'">'+pieces.map((v,j)=>'<button type="button" aria-pressed="false" value="'+v+'" onclick="pick(this,'+i+')">'+v+'</button>').join('')+'</div>'+hidden
 return rangeControl('Déplace le curseur',i===1?-10:0,10,prev||0,'setAnswer(this.value)')+hidden
}

const predictions={
 0:['Sur huit parts égales, combien faut-il en colorier pour couvrir un quart de la bande ?','2'],
 1:['On part de −3 et on avance de quatre unités. Où arrivera le point ?','1'],
 3:['Quelle sera l’aire en m² si tu règles la largeur à 5 m pour 3 m de longueur ?','15'],
 5:['Avec une pile et un interrupteur ouvert, la lampe sera-t-elle allumée ou éteinte ?','éteinte'],
 6:['À −5 °C, à pression atmosphérique et à l’équilibre, trouve-t-on de la glace ou de la vapeur ?','glace'],
 7:['À 4 m/s, quelle distance en mètres le robot aura-t-il parcourue après 5 secondes ?','20'],
 10:['En inspirant, le volume des poumons va-t-il augmenter ou diminuer ?','augmenter'],
 12:['Dans une prairie de 50 lapins, 2 naissent et 4 renards en capturent chacun un. Combien de lapins resteront ?','48'],
 14:['Quand tu augmentes le grossissement, le champ visible va-t-il augmenter ou diminuer ?','diminuer']
}
function drawRoute(j){
 const nodes=units.slice(j*5,j*5+5)
 return '<div class="islands">'+scene('<path d="M35 98 Q62 12 110 47 T180 88 T250 55 T325 92" stroke="#92a6e3" stroke-width="6" stroke-dasharray="6 6"/>'+nodes.map((u,k)=>{
 const x=[35,110,180,250,325][k],y=[98,47,88,55,92][k]
 return '<circle cx="'+x+'" cy="'+y+'" r="21" fill="'+(complete(u.id,'quest')?'#8de7c2':unlocked(u.id)?'#ffdc65':'#dae0ec')+'"/>'+svgText(x,y+5,complete(u.id,'quest')?'✓':k+1)
 }).join(''),subjects[j]+' · cinq étapes')+'</div>'
}
function errorHint(i,step,answer){
 if(i===0){
 if(step===2)return 'Tu as sélectionné '+esc(answer)+' parts. Le numérateur indique combien de cases choisir. Clique de nouveau pour en retirer une.'
 if(step===3)return 'Partage les huit cases en deux rangées de même longueur. Combien de cases contient une rangée ?'
 if(step===4)return 'Chaque équipe compte des huitièmes. Additionne les numérateurs et garde le dénominateur 8.'
 if(step===5)return 'Tu cherches le reste. Pars de huit cases, barre les six utilisées puis compte les autres.'
 }
 if(i===5&&step===2)return 'Une seule coupure empêche le courant de circuler dans tout le circuit en série.'
 if(step===2&&[6,9,10,11,12].includes(i)){
 const words=String(answer).split(','),order=units[i].tasks[1].key.split(',')
 const pos=order.findIndex((x,j)=>words[j]!==x)
 return 'Vérifie la position '+(pos+1)+'. '+units[i].hint
 }
 return units[i].hint
}



// ---- academy.js ----
// Les quatre modalités partagent compétences, jalons et validations.
const modes={classic:'Classique adaptatif',dys:'Parcours DYS',quest:'Science Quest',lab:'Laboratoires'}
const stages=['Mon point de départ','Je découvre','Je comprends','Je m’entraîne','Je relève le défi','Je vérifie mes acquis']
const labIDs=[0,1,3,5,6,7,10,12,14]
const normalizeAnswer=x=>String(x).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('œ','oe').replaceAll('−','-').trim().replace(/\s+/g,' ')
const evidence=(i,id=user.id,ev=events)=>ev.filter(e=>e.kind==='study'&&e.owner===id&&e.data.unit===i).map(e=>e.data)
const complete=(i,m,id=user.id)=>evidence(i,id).some(d=>(!m||m===d.mode)&&d.step===5&&d.ok)
const finished=(m,id=user.id)=>units.filter(u=>complete(u.id,m,id))
function unlocked(i,id=user.id){
 const k=units[i].prerequisite
 return k==null||complete(k,null,id)||items('route',id).some(e=>e.data.unit===i&&e.data.override)
}
function stepAt(i,m,id=user.id){
 let s=0
 for(const d of evidence(i,id))if(d.mode===m&&d.step===s&&(d.ok||s===0))s++
 return s
}
function gradeStudy(d){
 const u=units[d.unit]
 if(!u||!unlocked(u.id)||d.step!==stepAt(d.unit,d.mode))throw Error('Prérequis à valider.')
 const ok=d.step===1||normalizeAnswer(d.answer)===normalizeAnswer(u.tasks[Math.max(0,d.step-1)].key)
 return {...d,ok,level,subject:u.subject,title:u.skill}
}
// Les anciens identifiants sont reliés seulement quand le contenu porte sur la même notion.
const crosswalk={2:9,3:14,4:3,5:6,6:11,7:2}
function mastery(i,id=user.id){
 const scores=[]
 for(const e of events){
  if(e.owner!==id)continue
  const d=e.data
  if(e.kind==='diagnostic')d.answers.forEach((a,j)=>{if(crosswalk[j+1]===i)scores.push(a===questions[d.level][j].answer?1:0)})
  if(e.kind==='attempt'&&crosswalk[-d.rid]===i)scores.push(d.ok?1:0)
  if(e.kind==='study'&&d.unit===i&&d.step!==1)scores.push(d.ok?(d.step===5?2:1):0)
 }
 if(!scores.length)return 'À explorer'
 if(scores.at(-1)===0)return 'À renforcer'
 return scores.includes(2)?'Acquise':'En acquisition'
}
function recommend(id=user.id){
 const pending=items('route',id).find(e=>!complete(e.data.unit,e.data.mode,id))
 const recent=events.slice().reverse().find(e=>e.owner===id&&['study','resume'].includes(e.kind)&&units[e.data.unit]&&Object.hasOwn(modes,e.data.mode)&&!complete(e.data.unit,e.data.mode,id))
 const target=recent||pending
 let i=target?.data.unit??units.find(u=>mastery(u.id,id)==='À renforcer')?.id??units.find(u=>!complete(u.id,null,id))?.id??0
 if(!unlocked(i,id))i=units[i].prerequisite
 const misses=evidence(i,id).filter(d=>!d.ok).length
 const mode=target&&target.data.unit===i?target.data.mode:misses>=2?'dys':mastery(i,id)==='En acquisition'&&labIDs.includes(i)?'lab':'classic'
 return {i,mode}
}
const startLink=(i,m,label='Commencer',cls='')=>button(label,'launch('+i+',\''+m+'\')',cls)
function launch(i,mode){
 if(!unlocked(i)){
 const k=units[i].prerequisite
 return modal(title('Avant cette étape')+'<p>'+units[k].skill+'</p>'+startLink(k,'classic','Travailler le prérequis','primary'))
 }
 view('Atelier',{i,mode})
}
function routeList(id){
 return items('route',id).map(({data:d,peer})=>box('<small>'+modes[d.mode]+' · '+(teacher?studentName(peer):'Mon professeur')+'</small>'+title(esc(d.goal))+'<p>'+units[d.unit].skill+'</p>'+(complete(d.unit,d.mode,peer)?'✓ Terminé':teacher?stepAt(d.unit,d.mode,peer)+' / 6':startLink(d.unit,d.mode,'Ouvrir')))).join('')
}
function pathTiles(){
 return '<div class="routes">'+Object.keys(modes).map((m,j)=>go(glyph(['Ressources','Lexique français-arabe','Parcours','Laboratoires'][j])+'<strong>'+modes[m]+'</strong><span>'+['Diagnostic et exercices','Lecture et manipulation','15 missions · 3 mondes','Tester une hypothèse'][j]+'</span>',m==='lab'?'Laboratoires':'Mes parcours',m)).join('')+'</div>'
}
function studentHub(){
 const {i,mode}=recommend()
 const u=units[i],ongoing=stepAt(i,mode)
 return box('<small>'+modes[mode]+' · '+u.subject+'</small>'+title(u.skill)+'<p>'+mastery(i)+' · '+(stages[ongoing]||'Terminé')+'</p>'+startLink(i,mode,ongoing?'Reprendre mon apprentissage':'Découvrir cette séquence','primary')+go('Changer de format','Mes parcours'))+
 title('Mes parcours')+pathTiles()+skillSummary(user.id)+title('Activités récentes')+activityHistory(events.filter(e=>['study','diagnostic','attempt','lab'].includes(e.kind)).slice(-3))
}
function skillSummary(id){
 return box(title('Mes compétences')+subjects.map(s=>{
 const list=units.filter(u=>u.subject===s)
 const known=list.filter(u=>mastery(u.id,id)==='Acquise').length
 return '<details><summary>'+s+' · '+known+' / '+list.length+' acquises</summary>'+list.map(u=>row(u.skill,mastery(u.id,id)+(teacher?'':startLink(u.id,'classic','Ouvrir')))).join('')+'</details>'
 }).join(''))
}
function questScore(id=user.id){
 const won=finished('quest',id)
 const xp=units.reduce((total,u)=>total+Math.min(stepAt(u.id,'quest',id),6)*10,0)
 const badges=subjects.filter(s=>won.filter(u=>u.subject===s).length===5)
 return '<div class="questScore"><b>'+esc(prefs.avatar||'🧭')+' Niveau '+(1+Math.floor(xp/180))+'</b><strong>'+xp+' XP</strong><span>'+won.length+' / 15 missions</span><span>'+[...(won.length?['★ Explorateur']:[]),...badges.map(s=>'★ '+s)].join(' · ')+'</span></div>'
}
function modePage(m){
 if(!m)return pathTiles()
 const head=m==='quest'?title('SCIENCE QUEST · La grande aventure scientifique')+questScore():m==='dys'?title('MON PARCOURS DYS · J’apprends à mon rythme')+'<p>Avance à ton rythme. Tu peux réécouter chaque consigne et réessayer sans limite.</p>'+button('Choisir mes aides','profileQuiz()','primary')+go('Régler la lecture','Paramètres')+profileAdvice()+skillSummary(user.id):m==='classic'?title('Classique adaptatif'):''
 const rec=recommend()
 return head+'<p>Modules pilotes · '+level+' · Contenus à valider par un enseignant.</p>'+
 (m!=='lab'||labIDs.includes(rec.i)?startLink(rec.i,m,'Conseillé · '+units[rec.i].chapter):'')+
 subjects.map((s,j)=>box('<small>'+(m==='quest'?'Monde '+(j+1):'Matière '+(j+1))+'</small>'+title(s)+(m==='quest'?drawRoute(j):'')+'<div class="'+(m==='quest'?'map':'')+'">'+units.filter(u=>u.subject===s&&(m!=='lab'||labIDs.includes(u.id))).map(u=>{
 const k=stepAt(u.id,m)
 return row('<strong>'+(m==='quest'?u.mission:u.chapter)+'</strong><p>'+u.skill+' · '+k+'/6</p>',startLink(u.id,m,!unlocked(u.id)?'Prérequis':k===6?'✓ Bilan':k?'Reprendre':'Commencer'))
 }).join('')+'</div>')).join('')
}
function studyLabel(d){
 return modes[d.mode]+' · '+units[d.unit].chapter+' · '+stages[d.step]+(d.step===1?'':d.ok?' ✓':' · À retravailler')
}
let aids=new Set()
function masteryPanel(id){
 const continuing=units.filter(u=>evidence(u.id,id).length)
 if(!continuing.length)return ''
 return box(title('Objectifs travaillés')+continuing.map(u=>{
 const attempts=evidence(u.id,id)
 const unresolved=attempts.filter(d=>!d.ok).length
 return row(u.skill+'<p>'+mastery(u.id,id)+' · '+unresolved+' essai(s) à revoir</p>',teacher?button('Accompagner','routeEditor('+id+','+u.id+')'):startLink(u.id,'dys','Aide guidée'))
 }).join(''))
}
function recordAid(a){if(page==='Atelier')aids.add(a)}
function helpStep(type){
 const {i}=param,u=units[i]
 recordAid(type)
 const fragments=type==='indice'?[u.hint,u.example,u.lesson]:[u.example,u.hint]
 const el=$('#guidance')
 const n=Number(el.dataset.n||0)
 el.innerHTML=termsIn(fragments[n%fragments.length]);el.dataset.n=n+1
}
function alternatives(i,m){
 return '<div class="formats">'+Object.keys(modes).filter(k=>m!==k&&(k!=='lab'||labIDs.includes(i))).map(k=>startLink(i,k,modes[k])).join('')+'</div>'
}
function lesson(u,m){
 const parts=u.lesson.split('. ').map(s=>'<p>'+termsIn(s)+'</p>')
 const body=(prefs.chunks||m==='dys')?parts.map((s,k)=>'<details '+(k?'':'open')+'><summary>Idée '+(k+1)+'</summary>'+s+'</details>').join(''):parts.join('')
 return (m==='lab'?'<p>'+predictions[u.id][0]+'</p>'+field('Ma prédiction avant la manipulation','hypothesis')+button('Tester ma prédiction','revealBench()'):'')+body+diagram(u.id)+box('<small>Exemple</small><p>'+termsIn(u.example)+'</p>')+(u.id===0?fractionFilm():'')+ (m==='lab'?'<div hidden id="experiment">'+experiment(u.id)+'</div>':'')
}
function atelier({i,mode:m}){
 const u=units[i],s=stepAt(i,m)
 if(s>=6)return reportUnit(i,m)
 const task=u.tasks[Math.max(0,s-1)]
 const label=m==='lab'?['Prédiction','Expérience','Manipulation','Interprétation','Application','Vérification'][s]:stages[s]
 const saved=items('resume').filter(e=>e.data.unit===i&&e.data.mode===m).at(-1)?.data
 const prev=saved?.unit===i&&saved.mode===m&&saved.step===s?saved.answer:''
 const work=s===1?lesson(u,m):'<h2>'+termsIn(task.question)+'</h2>'+(s===2?challenge(i,prev):field(m==='lab'&&!s?'Mon hypothèse':'Ma réponse','answer','text',prev))
 const errors=evidence(i).filter(d=>d.step===s&&!d.ok).length
 const guidance=s!==1&&(errors||m==='dys'||mastery(i)==='À renforcer')?
 '<details '+(errors>0?'open':'')+'><summary>Accompagnement · '+(errors>1?'exemple et méthode':'premier indice')+'</summary><p>'+termsIn(u.hint)+'</p>'+(errors>1?diagram(i)+'<p>'+termsIn(u.example)+'</p>':'')+'</details>':''
 const intro=m==='quest'?'<p><b>Guide · Dr Atlas</b> — '+u.story+'</p>':''
 const fallback=m==='lab'&&s===1?'<label>Mon observation<textarea required name="observation" placeholder="Quand je change…"></textarea></label>':''
 return '<div class="study '+(m==='dys'?'adapted':'')+'"><small>'+level+' · '+u.subject+' · '+modes[m]+'</small>'+title(m==='quest'?u.mission:u.chapter)+'<p>Objectif · '+u.skill+'</p>'+intro+
 '<progress value="'+s+'" max="6"></progress><small>Étape '+(s+1)+' / 6 · '+label+(s>=2?' · Difficulté '+Math.min(3,s-1):'')+'</small>'+
 form('learn','<div id="prompt">'+work+'</div>'+guidance+fallback+'<div id="guidance" aria-live="polite"></div>'+
 button('Indice',"helpStep('indice')")+button('Reformuler',"helpStep('reformulation')")+button('Réécouter','readPage()')+button('ScienceBot','askGuide()')+
 '<div id="feedback" role="status"></div>',s===1?'Continuer':'Vérifier')+
 '<p>Autres formats pour cette compétence</p>'+alternatives(i,m)+'</div>'
}
function reportUnit(i,m){
 const u=units[i],list=evidence(i).filter(d=>d.mode===m&&d.step!==1)
 const first=[0,2,3,4,5].map(step=>list.find(d=>d.step===step))
 const wrong=list.filter(d=>!d.ok)
 const next=units.find(v=>v.subject===u.subject&&unlocked(v.id)&&!complete(v.id,m)&&(m!=='lab'||labIDs.includes(v.id)))
 return box('<small>'+modes[m]+' · Compétence validée</small>'+title(u.skill)+(m==='quest'?questScore()+'<p>★ Mission terminée · 60 XP obtenus</p>':'')+
 '<p>'+first.filter(d=>d?.ok).length+' / 5 au premier essai · '+wrong.length+' erreurs corrigées ou expliquées</p>'+
 list.map(d=>row(esc(u.tasks[Math.max(0,d.step-1)].question),esc(d.answer)+(d.ok?' ✓':' → '+u.tasks[Math.max(0,d.step-1)].key))).join('')+
 '<p>'+u.lesson+'</p>'+(next?startLink(next.id,m,'Suite · '+next.chapter,'primary'):go('Mes parcours','Mes parcours'))+alternatives(i,m))
}
async function learn(p,f){
 const {i,mode}=param,step=stepAt(i,mode)
 if(!p.answer?.trim()&&step!==1)return warn('Propose une réponse avant de vérifier.')
 if(mode==='lab'&&step===1&&!aids.has('schéma'))return warn('Fais varier le réglage avant de valider ton observation.')
 const data={unit:i,mode,step,answer:p.hypothesis||p.answer||'',observation:p.observation||'',aids:[...aids]}
 await draftSaving
 await log('study',data)
 if(!f.isConnected)return
 const d=last('study').data,u=units[i],target=u.tasks[Math.max(0,step-1)]
 const success=d.ok||step===0
 const msg=d.ok?(step===1?'Étape enregistrée.':'Bravo, tu as trouvé !'):'À revoir · '+errorHint(i,step,p.answer)
 const detail=mode==='lab'&&step===1?'Résultat du modèle · '+predictions[i][1]+'. Ton observation · '+esc(d.observation):d.ok?u.example:step===0?'Réponse attendue · '+target.key+'. '+u.lesson:u.lesson+' '+u.example
 $('#feedback').innerHTML='<strong>'+msg+'</strong><p>'+termsIn(detail)+'</p>'
 if(success){
  f.querySelectorAll('input,select,textarea').forEach(el=>el.disabled=true)
  const b=f.querySelector('button.primary:last-child')
  b.outerHTML=button(step===5?'Voir mon bilan':'Suivant','launch('+i+',\''+mode+'\')','primary')
  f.onsubmit=e=>e.preventDefault()
  f.querySelector('button.primary:last-child').focus()
 }else{
  f.querySelector('button.primary:last-child').textContent='Réessayer'
  $('#feedback').innerHTML+=button('Exemple guidé','practice('+i+')')+(evidence(i).filter(x=>!x.ok).length>=2?'<p>Essaie une autre présentation de cette notion.</p>'+startLink(i,mode==='dys'?'classic':'dys','Changer de format'):'')
 }
 $('#feedback').scrollIntoView({block:'nearest'})
}
function practice(i){
 const u=units[i]
 modal(title('Exemple guidé')+'<p>'+u.example+'</p>'+form('practice',field(u.tasks[0].question,'answer')+'<p id="practiceResult" role="status"></p>','Vérifier'))
}
function setupAcademy(){
 pages['Atelier']=atelier
 pages['Mes parcours']=modePage
 const pathsPage=pages.Parcours
 pages.Parcours=()=>!user?pathsPage():teacher?teacherRoutes()+pathsPage():title('Mes parcours')+pathTiles()+pathsPage()
 actions.learn=learn
 actions.practice=p=>{
 const q=units[param.i].tasks[0]
 $('#practiceResult').textContent=normalizeAnswer(p.answer)===normalizeAnswer(q.key)?'Bravo ! Reviens à ton exercice.':'La réponse est '+q.key+'. '+units[param.i].hint
 }
}


// ---- support.js ----
const aidOptions=['Comprendre une consigne','Lire un énoncé','Retenir une information','Comprendre une notion','Suivre plusieurs étapes','Écouter le texte','Voir un schéma']
function profileQuiz(){
 modal(title('Mes aides pour apprendre')+'<p>Lis « Colorie 3 cases sur 8 puis compte les cases restantes ». Note ce qui pourrait t’aider à réaliser cette tâche. Ce bilan pédagogique ne constitue pas un diagnostic médical.</p>'+model(0,3)+
 form('profile',field('Combien de cases restent blanches ?','left','number')+aidOptions.map((s,i)=>select(s,'a'+i,['Sans aide','Avec aide'],prefs.profile?.[i])).join(''),'Voir mes conseils'))
}
function profileAdvice(){
 const a=prefs.profile
 if(!a)return ''
 const suggestions=['Reformuler la consigne','Espacer les lignes','Réécouter l’exemple','Utiliser les indices','Découper la leçon','Activer la voix','Observer le schéma'].filter((_,i)=>a[i]==='Avec aide')
 return box(title('Mon profil d’accompagnement')+'<p>'+esc(prefs.review)+'</p>'+(suggestions.join(' · ')||'Essaie le parcours à ton rythme.')+'<p>Tu peux modifier tes choix dans les paramètres.</p>')
}
function accessFields(){
 return select('Avatar','avatar',['🧭','🪐','🔬','🚀','🌱'],prefs.avatar)+select('Police','font',['Segoe UI','Verdana','Arial','Georgia'],prefs.font)+select('Taille du texte','size',[100,115,130,150],prefs.size)+select('Vitesse de lecture','speed',[0.7,0.85,1,1.2],prefs.speed||1)+select('Fond','paper',['Standard','Ivoire','Bleu pâle','Menthe'],prefs.paper)+
 [['tracking','Espacer les lettres'],['chunks','Découper les paragraphes'],['highlight','Surligner les mots du lexique'],['simple','Présentation simplifiée'],['voice','Lire les consignes automatiquement']].map(([k,s])=>'<label><input type="checkbox" name="'+k+'" '+(prefs[k]?'checked':'')+'>'+s+'</label>').join('')
}
function personalize(){
 const root=document.documentElement
 root.style.fontSize=[100,115,130,150].includes(+prefs.size)?prefs.size+'%':''
 document.body.style.fontFamily=['Segoe UI','Georgia','Arial','Verdana'].includes(prefs.font)?prefs.font:''
 document.body.dataset.paper=prefs.paper||''
 for(const k of ['tracking','simple','highlight'])document.body.classList.toggle(k,Boolean(prefs[k]))
}
function botContext(){
 const unit=page==='Atelier'?units[param.i]:units[recommend().i]
 const history=evidence(unit.id).slice(-5).map(d=>({etape:d.step,reussite:d.ok,reponse:d.answer}))
 return {niveau:level,matiere:unit.subject,chapitre:unit.chapter,objectif:unit.skill,maitrise:mastery(unit.id),historique:history,consigne:$('#prompt')?.innerText.slice(0,600),phrasesCourtes:!!(prefs.simple||prefs.chunks||param?.mode==='dys')}
}
function askGuide(){
 const q=page==='Atelier'?units[param.i]:units[recommend().i]
 recordAid('indice')
 modal(title('ScienceBot')+'<p>Indice du cours · '+esc(q.hint)+'</p><details><summary>Exemple</summary>'+esc(q.example)+'</details>'+
 form('guide',select('Type d’aide','intent',['Donner un indice','Reformuler','Expliquer mon erreur','Créer un exercice similaire','Recommander une activité'])+field('Question facultative','question','text',chatDraft,false)+'<div id="guideReply" role="status"></div>','Demander à l’IA'))
}
function studyScore(id,ev){
 const work=ev.filter(e=>e.owner===id&&e.kind==='study')
 const finals=work.filter(e=>e.data.step===5&&e.data.ok)
 const counts=new Set(finals.map(e=>e.data.unit))
 const aids=[...new Set(work.flatMap(e=>e.data.aids||[]))]
 return '<p>'+counts.size+' compétences validées · '+Object.entries(modes).map(([m,n])=>n+' '+finals.filter(e=>e.data.mode===m).length).join(' · ')+'</p>'+(aids.length?'<p>Aides utilisées · '+esc(aids.join(', '))+'</p>':'')
}
function analytics(ev,id,filterIds){
 const ids=id?[id]:filterIds||students.map(s=>s.id)
 const work=ev.filter(e=>e.kind==='study'&&ids.includes(e.owner))
 const detail=units.map(u=>{
 const attempts=work.filter(e=>e.data.unit===u.id&&e.data.step!==1)
 if(!attempts.length)return ''
 const wins=attempts.filter(e=>e.data.ok).length
 const mistakes=attempts.filter(e=>!e.data.ok)
 const errors=[...new Set(mistakes.map(e=>e.data.step))].map(s=>stages[s]+' × '+mistakes.filter(e=>e.data.step===s).length)
 return '<div class="scoreline"><span>'+u.skill+'</span><progress aria-label="'+u.chapter+'" value="'+wins+'" max="'+attempts.length+'"></progress><b>'+wins+' / '+attempts.length+'</b></div>'+(errors.length?'<p>Erreurs · '+errors.join(' · ')+'</p>':'')+
 (id?'<p>'+mastery(u.id,id)+'</p>':'')
 }).join('')
 const info=ids.map(k=>studyScore(k,ev))
 const bySubject=subjects.map(s=>{
 const tries=work.filter(e=>e.data.subject===s&&e.data.step!==1)
 if(!tries.length)return ''
 const wins=tries.filter(e=>e.data.ok).length
 return row(s,percent(wins,tries.length)+' · '+tries.length+' réponses')
 }).join('')
 const mean=ids.map(k=>ev.filter(e=>e.kind==='route'&&e.peer===k)).filter(x=>x.length).map(routes=>routes.reduce((sum,e)=>sum+Math.min(6,stepAt(e.data.unit,e.data.mode,e.peer))/6,0)/routes.length)
 const summary=mean.length?'<p>Progression moyenne des séquences attribuées · '+percent(mean.reduce((sum,n)=>sum+n,0),mean.length)+'</p>':''
 return box(title('Suivi des quatre parcours')+summary+bySubject+(id?info[0]:ids.map((k,j)=>'<details><summary>'+studentName(k)+'</summary>'+info[j]+'</details>').join(''))+
 (detail||'<p>Aucune réponse dans ces séquences pour cette sélection.</p>')+
 (id&&teacher?button('Proposer une séquence','routeEditor('+id+')'):''))
}
function teacherHub(){
 const list=students.map(s=>{
 const {i,mode}=recommend(s.id)
 if(mastery(i,s.id)!=='À renforcer')return ''
 return row(studentName(s.id)+' · '+units[i].skill+' · '+modes[mode],go('Consulter','Dossier',s.id))
 }).join('')
 return title('Points à revoir')+(list||'<p>Aucune difficulté détectée dans les compétences suivies.</p>')+button('Attribuer une séquence','routeEditor()')
}
function teacherRoutes(){return button('Attribuer une séquence','routeEditor()')}
function routeEditor(id=students[0]?.id,selected){
 if(!id)return modal(title('Ajouter un élève')+go('Classes','Classes'))
 const rec=recommend(id),i=selected??rec.i,mode=selected==null?rec.mode:'dys'
 const targets=students.map(s=>['s'+s.id,s.name]).concat(classes.map(c=>['c'+c.id,c.name]),items('group').map(e=>['g'+e.id,e.data.name]))
 modal(title('Attribuer une séquence')+form('route',select('Destinataire','target',targets,'s'+id)+select('Format','mode',Object.entries(modes),mode).replace('<select','<select onchange="filterRoute()"')+
 select('Matière','subject',subjects,units[i].subject).replace('<select','<select onchange="filterRoute()"')+
 select('Chapitre','unit',units.map(u=>[u.id,u.chapter]),i).replace('<select','<select onchange="routeGoal()"')+field('Objectif','goal','text',units[i].skill)+
 '<label><input type="checkbox" name="override">Autoriser cette séquence sans le prérequis</label>','Attribuer'))
 filterRoute()
}
function routeGoal(){$('dialog [name=goal]').value=units[+$('dialog [name=unit]').value].skill}
function filterRoute(){
 const m=$('dialog [name=mode]').value,s=$('dialog [name=subject]').value
 const list=$('dialog [name=unit]')
 for(const o of list.options)o.disabled=o.hidden=units[+o.value].subject!==s||m==='lab'&&!labIDs.includes(+o.value)
 if(list.selectedOptions[0]?.disabled)list.value=[...list.options].find(o=>!o.disabled).value
 routeGoal()
}
function classTools(){
 return classes.length?button('Renommer une classe','renameClass()')+button('Préparer un groupe','makeGroup()')+items('group').map(e=>row(esc(e.data.name),e.data.members.map(studentName).join(', '))).join(''):''
}
function renameClass(){modal(title('Renommer')+form('rename',select('Classe','cls',classOpts())+field('Nouveau nom','name')))}
function makeGroup(){modal(title('Groupe pédagogique')+form('group',field('Nom','name')+students.map(s=>'<label><input type="checkbox" name="member" value="'+s.id+'">'+studentName(s.id)+'</label>').join('')))}
function resourceFields(){
 return field('Chapitre','chapter','text','',false)+field('Compétence','skill','text','',false)+field('Objectif','goal','text','',false)+field('Résultat attendu','expected','text','',false)+select('Difficulté','difficulty',[1,2,3])+field('Consigne simplifiée','simple','text','',false)+attachmentField()
}
function attachmentField(){return '<label>Document facultatif · PDF ou texte, 150 Ko maximum<input type="file" name="file" accept=".pdf,.txt"></label>'}
async function attach(p){
 const file=p.file
 delete p.file
 if(!file?.size)return
 if(file.size>150000||!['application/pdf','text/plain'].includes(file.type))throw Error('Document trop volumineux ou format non accepté.')
 p.filename=file.name
 p.attachment=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)})
}
function attachmentLink(d){
 return /^data:(application\/pdf|text\/plain);base64,[a-z0-9+/=]+$/i.test(d.attachment)?'<a download="'+esc(d.filename)+'" href="'+esc(d.attachment)+'">Télécharger · '+esc(d.filename)+'</a>':''
}
function helpPage(){
 return [['Changer de profil','Ouvre ton profil puis choisis Déconnexion. Utilise ensuite les identifiants de l’autre compte.'],['Commencer','Ouvre Parcours, choisis une matière puis une compétence. Utilise le bouton Vérifier après chaque réponse.'],['Reprendre','Retrouve ta séquence dans Mes parcours. Les étapes validées restent acquises.'],['Progrès','Les exercices attribués et les quatre modalités ont des indicateurs distincts. Les XP ne comptent chaque étape de mission qu’une fois.'],['Accessibilité','Ouvre Paramètres pour régler la lecture. Les consignes sont aussi disponibles en audio dans les activités.']].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+go('Contact','Contact')
}
function profileMenu(){modal(title(esc(user.name))+go('Paramètres','Paramètres')+button('Déconnexion','logout()'))}
function searchDialog(){
 modal(title('Rechercher')+'<input type="search" aria-label="Recherche" oninput="searchFor(this.value)"><div id="matches"></div>')
 $('dialog input').focus()
}
function searchFor(s){
 const match=x=>normalizeAnswer(x).includes(normalizeAnswer(s))
 $('#matches').innerHTML=units.filter(u=>match(u.chapter+' '+u.skill)).map(u=>teacher?go(u.chapter,'Parcours'):startLink(u.id,'classic',u.chapter)).join('')+
 resources.filter(r=>match(r.title)).map(r=>go(esc(r.title),'Activité',r.id)).join('')+
 glossary.map(([n,fr,ar],i)=>match(fr+ar)?button(fr,'defineTerm('+i+')'):'').join('')||'Aucun résultat'
}
function unread(){
 const read=last('read')?.data.ids||[]
 return items('message').filter(e=>e.peer===user.id&&!read.includes(e.id))
}
let draftSaving=Promise.resolve()
function saveDraft(answer){
 const draft={unit:param.i,mode:param.mode,step:stepAt(param.i,param.mode),answer}
 draftSaving=draftSaving.catch(()=>{}).then(()=>log('resume',draft))
}
function toggleMenu(b){
 const open=b.getAttribute('aria-expanded')==='true'
 b.setAttribute('aria-expanded',!open)
}
function revealBench(){
 const field=$('[name=hypothesis]')
 if(!field.reportValidity())return
 field.readOnly=true
 $('#experiment').hidden=false
 $('#experiment').scrollIntoView({block:'center'})
}
function enhance(inside){
 personalize()
 if(!inside)return
 if(page==='Mes parcours'&&param==='quest')$('main h1').textContent='Science Quest'
 if(page==='Mes parcours'&&param==='dys')$('main h1').textContent='Parcours DYS'
 aids=new Set()
 const name=$('aside strong')
 name.outerHTML=button(esc((prefs.avatar||'🧭')+' '+user.name),'profileMenu()','profile')
 $('aside nav').insertAdjacentHTML('beforebegin',button('Rechercher','searchDialog()','finder'))
 const menu=$('aside nav')
 menu.id='sideNav'
 menu.insertAdjacentHTML('beforebegin','<button class="menuToggle" aria-expanded="false" aria-controls="sideNav" onclick="toggleMenu(this)">☰ Menu · '+esc(t(page))+'</button>')
 const waiting=unread()
 if(waiting.length)$('.tools').insertAdjacentHTML('afterbegin',go('Messages · '+waiting.length,'Messages',teacher?waiting[0].owner:0))
 if(page==='Messages'){
 const peer=+$('[name=peer]')?.value
 const ids=waiting.filter(e=>e.owner===peer).map(e=>e.id)
 if(ids.length)log('read',{ids:[...last('read')?.data.ids||[],...ids]})
 if(teacher&&peer)$('main').insertAdjacentHTML('beforeend',go('Dossier','Dossier',peer))
 }
 if(state.demo)$('main').insertAdjacentHTML('beforeend','<p class="demoNote">Démonstration · données fictives'+(typeof localRequest==='function'?' · sauvegarde sur cet appareil uniquement':' · serveur de démonstration')+'</p>')
 if(page==='Atelier'){
 if(prefs.dys||prefs.highlight||prefs.space||prefs.chunks)recordAid('lecture')
 if(prefs.voice)readPage()
 const input=$('#prompt [name=answer]')
 if(input)input.addEventListener('change',()=>{if(input.value)saveDraft(input.value)})
 }
 if(page==='Atelier'&&param.mode==='dys'&&$('.study')){
 $('.study').insertAdjacentHTML('beforeend',button('Réglages de lecture','readingPopup()'))
 }
 if(page==='Statistiques'){
 $('#report').insertAdjacentHTML('beforebegin','<div onchange="report()">'+select('Niveau','groupLevel',['Tous',...levels])+select('Chapitre','chapterFilter',[['','Tous'],...units.map(u=>[u.id,u.chapter])])+'</div>')
 }
 if(page==='Ressources'&&teacher)$('main h1').insertAdjacentHTML('afterend',button('Préparer avec ScienceBot','prepBot()'))
 if(page==='Messages'&&teacher&&$('[name=peer]'))$('main').dataset.chat='true'
}
function readingPopup(){
 modal(title('Réglages de lecture')+form('reading',accessFields()))
}
function prepBot(){
 modal(title('Préparation pédagogique')+form('prep','<label>Objectif et niveau<textarea required name="question"></textarea></label><p id="prepResult" role="status"></p>','Préparer un brouillon'))
}
function setupSupport(){
 pages.Aide=helpPage
 const contactPage=pages.Contact
 pages.Contact=()=>contactPage()+form('contact','<label>Votre demande<textarea required name="text"></textarea></label>',state.contact?.includes('@')?'Préparer le courriel':'Télécharger ma demande')
 const oldPrefs=actions.prefs
 actions.prefs=p=>oldPrefs({...p,profile:prefs.profile,review:prefs.review})
 for(const k of ['message','resource']){
 const save=actions[k]
 actions[k]=async p=>{await attach(p);await save(p)}
 }
 Object.assign(actions,{
 reading:async p=>{
 const update={...prefs,name:user.name,...p}
 for(const k of ['tracking','chunks','highlight','simple','voice'])if(!p[k])delete update[k]
 await api('prefs',update);view('Atelier',param)
 },
 contact:p=>{
 if(state.contact?.includes('@'))location.href='mailto:'+encodeURIComponent(state.contact)+'?subject=Science%20Boost&body='+encodeURIComponent(p.text)
 else{download('demande.txt',p.text);warn('Adresse non configurée. Aucun envoi effectué.')}
 },
 profile:async p=>{
 const profile=aidOptions.map((_,i)=>p['a'+i])
 const review=+p.left===5?'Bien vu ! Il reste cinq cases blanches.':'Compte les huit cases puis retire les trois cases bleues. Il reste cinq cases.'
 await api('prefs',{...prefs,name:user.name,profile,review})
 view('Mes parcours','dys')
 },
 rename:async p=>{await api('rename',{...p,cls:+p.cls});view('Classes')},
 group:async(p,f)=>{
 const members=new FormData(f).getAll('member').map(Number)
 if(!members.length)return warn('Choisis au moins un élève.')
 await log('group',{members,name:p.name});view('Classes')
 },
 route:async p=>{
 const id=+p.target.slice(1)
 const members=p.target[0]==='s'?[id]:p.target[0]==='g'?items('group').find(e=>e.id===id).data.members:students.filter(s=>s.cls===id).map(s=>s.id)
 if(!members.length)return warn('Aucun élève dans cette classe.')
 for(const peer of members)await log('route',{unit:+p.unit,goal:p.goal,mode:p.mode,override:!!p.override},peer)
 view('Parcours')
 },
 guide:async p=>{
 chatDraft=p.question
 const out=$('#guideReply');out.textContent='Recherche en cours…'
 try{
 const reply=await api('bot',{question:p.intent+' '+p.question,context:botContext()})
 await log('chat',{...reply,question:p.intent+' '+p.question})
 out.innerHTML='<p>'+termsIn(reply.fr)+'</p>'+arabic(reply.ar)+translate();chatDraft=''
 }catch(e){out.textContent=e.message}
 },
 prep:async p=>{
 const out=$('#prepResult')
 try{out.textContent=(await api('bot',p)).fr}catch(e){out.textContent=e.message}
 }
 })
}


// ---- app.js ----
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
let state={},user,teacher,prefs={},level,events=[],students=[],classes=[],page='Accueil',param,resources=[],timer
const items=(kind,id)=>events.filter(e=>e.kind===kind&&(!id||id===e.owner||id===e.peer))
const last=(kind,id)=>items(kind,id).at(-1)
const res=id=>resources.find(r=>r.id===id)
const date=e=>new Date(e.stamp).toLocaleString('fr',{timeZone:prefs.zone||'Africa/Casablanca',dateStyle:'short',timeStyle:'short'})
function warn(msg){
 const node=$('#toast');($('dialog').open?$('dialog'):document.body).append(node)
 node.textContent=msg;clearTimeout(timer);timer=setTimeout(()=>node.textContent='',6000)
}
async function api(path='state',body={}){
 const data=await localRequest(path,body)
 if(data.user||path==='state'){
 state=data;user=data.user;teacher=user?.role==='teacher';prefs=data.prefs||{}
 classes=data.classes||[];students=data.students||[];events=data.events||[]
 level=classes[0]?.level||'1AC'
 resources=questions[level].map((q,i)=>({...q,id:-1-i,type:'Exercice'})).concat(items('resource').map(e=>({...e.data,id:e.id})))
 }
 return data
}
window.onunhandledrejection=e=>warn(e.reason.message)
const log=(kind,data,peer=0)=>api('event',{kind,data,peer})
const button=(text,action,cls='')=>`<button type="button" class="${cls}" onclick="${esc(action)}">${t(text)}</button>`
const go=(label,p,id,cls)=>button(label,`view('${p}',${JSON.stringify(id)})`,cls)
const field=(label,name,type='text',value='',required=true)=>`<label>${esc(t(label))}<input name="${name}" type="${type}" value="${esc(value)}" ${required?'required':''}></label>`
const select=(label,name,opts,v)=>`<label>${t(label)}<select name="${name}">${opts.map(o=>{let [k,s]=Array.isArray(o)?o:[o,t(o)];return '<option value="'+esc(k)+'" '+(String(k)===String(v)?'selected':'')+'>'+esc(s)+'</option>'}).join('')}</select></label>`
const form=(action,body,label='Enregistrer')=>`<form onsubmit="event.preventDefault();submitForm(this,${esc(JSON.stringify(action))})">${body}<button class="primary">${t(label)}</button></form>`
async function submitForm(f,a){
 const b=f.querySelector('button.primary:last-child');b.disabled=true
 try{await actions[a](Object.fromEntries(new FormData(f)),f)}finally{b.disabled=false}
}
const box=html=>'<section>'+html+'</section>'
const row=(label,end='')=>'<div class="row"><div>'+label+'</div><div>'+end+'</div></div>'
const title=s=>'<h2>'+t(s)+'</h2>'
function modal(html){
 const d=$('dialog');document.body.append($('#toast'));d.innerHTML=button('×',"document.querySelector('dialog').close()",'close')+html
 d.querySelector('button').ariaLabel=t('Fermer');d.showModal()
}
const brand=`<a class="brand" href="#accueil" onclick="event.preventDefault();view('Bienvenue')" dir="ltr"><svg width="43" height="44" viewBox="0 0 48 48" fill="none"><g stroke="#2352f4" stroke-width="3.5"><ellipse cx="24" cy="24" rx="22" ry="9" transform="rotate(42 24 24)"/><ellipse cx="24" cy="24" rx="22" ry="9" transform="rotate(-42 24 24)"/></g><circle cx="24" cy="24" r="5" fill="#ffca14"/></svg><b>SCIENCE<br><span>BOOST</span></b></a>`
const publicNav=['Accueil','Parcours','Ressources','Laboratoires','À propos','Contact']
function historyURL(landing){
 window.history.replaceState(null,'',landing?'#accueil':location.href.split('#')[0])
}
function view(p='Accueil',id){
 window.speechSynthesis?.cancel();$('dialog').close();document.body.append($('#toast'))
 page=p;param=id
 const landing=p==='Bienvenue'
 const inside=user&&!landing
 if(landing||location.hash==='#accueil')historyURL(landing)
 let nav=!inside?publicNav:teacher?['Accueil','Classes','Suivi','Parcours','Ressources','Évaluations','Statistiques','Messages','Paramètres','Contact']:['Accueil','Ma classe','Parcours','Ressources','Évaluations','Résultats','Laboratoires','ScienceBot','Lexique français-arabe','Notes','Messages','Paramètres','Contact']
 if(inside)nav.push('Aide')
 let lang=prefs.lang||'fr'
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr'
 document.body.className=['contrast','dys','space'].filter(k=>prefs[k]).join(' ')
 let links=nav.map(n=>go((inside?glyph(n):'')+t(n),landing&&n==='Accueil'?'Bienvenue':n,undefined,n===(landing?'Accueil':p)?'active':'')).join('')
 let top=brand+(!inside?'<nav>'+links+'</nav>':'')+'<div class=account>'+themeButton()+(!user?button('Se connecter','auth()','primary'):landing?button('Mon espace','view()','primary'):button('Déconnexion','logout()'))+'</div>'
 let content=landing?home():pages[p](id)
 $('#shell').innerHTML='<header>'+top+'</header><div class="'+(inside?'workspace':'public')+'">'+(inside?'<aside><strong>'+esc(user.name)+'</strong><nav>'+links+'</nav></aside>':'')+'<main tabindex="-1">'+(inside?'<div class="tools">'+button('Écouter','readPage()')+button('Arrêter','speechSynthesis.cancel()')+button('Mode lecture',"document.body.classList.toggle(\'focus\')")+'</div>':'')+(landing||p==='Accueil'?'':'<h1>'+t(p)+'</h1>')+content+'</main></div>'
 enhance(inside);decorate(landing?'Accueil':p);$('main').focus();scrollTo(0,0)
}
function readPage(){
 recordAid('audio')
 if(!window.speechSynthesis)return warn('Synthèse non disponible')
 speechSynthesis.cancel()
 const node=($('#prompt')||$('main')).cloneNode(true);node.querySelectorAll('button:not(.term),[hidden],.tools,select').forEach(e=>e.remove())
 for(const el of node.querySelectorAll('h1,h2,h3,p,label,div,span'))el.append(' ')
 const chunks=node.textContent.match(/[\u0600-\u06ff ]+|[^\u0600-\u06ff]+/g)||[]
 for(let c of chunks.filter(x=>x.trim())){
 const a=new SpeechSynthesisUtterance(c);a.rate=Number(prefs.speed)||1;a.lang=/[\u0600-\u06ff]/.test(c)?'ar-MA':'fr-FR';speechSynthesis.speak(a)
 }
}
function home(){
 return `<div class="hero"><div><small>COLLÈGE MAROCAIN &nbsp; · &nbsp; 1AC — 3AC</small><h1>Comprends les sciences,<br><span>une expérience à la fois.</span></h1><p>Explore les maths, la physique-chimie et les SVT avec des activités adaptées à ton niveau et un lexique français-arabe.</p>${user?button(teacher?'Mon tableau de bord &nbsp; →':'Mon parcours &nbsp; →',teacher?'view()':"view('Parcours')",'primary'):button('Commencer mon parcours &nbsp; →','auth()','primary')}</div><img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="Une enseignante et deux élèves explorent un graphique et un microscope"></div>`+
 '<div class="cards">'+[['01','Mon parcours','Repère tes acquis et suis tes progrès.','Parcours'],['02','Laboratoires','Teste une hypothèse dans un labo virtuel.','Laboratoires'],['03','ScienceBot','Demande un indice ou une explication.','À propos']].map(([n,h,x,a])=>box('<small>'+n+'</small>'+title(h)+'<p>'+x+'</p>'+go('Découvrir →',a))).join('')+'</div>'
}
function auth(mode='login'){
 const signup=mode==='register'
 const intro=signup?'Crée un profil fictif sur ce navigateur uniquement. Utilise un mot de passe inventé pour la démo.':'Démonstration locale · données fictives uniquement.'
 modal(title(signup?'Créer un profil local':'Se connecter')+'<p>'+intro+'</p>'+form(mode,
 (signup?field('Nom','name')+select('Profil','role',[['student','Élève'],['teacher','Enseignant']]):'')+
 field('Adresse e-mail','email','email')+field(signup?'Mot de passe · 12 caractères minimum':'Mot de passe','password','password'),signup?'Créer':'Se connecter')+
 (signup?button('Se connecter','auth()'):button('Créer un profil local',"auth('register')")))
}
async function logout(){await draftSaving.catch(()=>{});sessionStorage.removeItem('question'+user.id);await api('logout');sessionStorage.setItem('boost-login','yes');location.reload()}
const enter=async(p,mode)=>{await api(mode,p);view()
 if(prefs.notify){
 const messages=items('message').filter(e=>e.peer===user.id).length
 const tasks=items('assign').filter(pending).length
 warn(messages+' message(s) reçu(s) · '+tasks+' parcours en cours')
 }}
const actions={login:p=>enter(p,'login'),register:p=>enter(p,'register')}
const pages={'Accueil':()=>!user?home():dashboard(),'Contact':()=>box(esc(state.contact||'Coordonnées en attente de publication.')),'À propos':()=>box('<h2>SCIENCE BOOST</h2><p>Au collège, chaque élève peut repérer ses difficultés, consulter le lexique, écouter une leçon et demander un indice à ScienceBot. Son professeur peut proposer un parcours et commenter les résultats.</p><p>La police de lecture, le contraste et l’espacement se règlent dans les paramètres.</p>')}
setupLearning();setupViews();setupAcademy();setupSupport();api().then(()=>{
 view(location.hash==='#accueil'?'Bienvenue':'Accueil')
 if(!user&&sessionStorage.getItem('boost-login')){sessionStorage.removeItem('boost-login');auth()}
})

// Une famille de signes au même trait pour le menu et les illustrations.
const symbols={
 'Accueil':'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
 'Ma classe':'M13 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M3 20v-2a7 6 0 0 1 14 0v2zM17 4a3 3 0 0 1 0 6m1 3q4 1 4 7h-2',
 'Parcours':'M5 19h11a4 4 0 0 0 0-8H8a3 3 0 0 1 0-6h8m0-3 5 3-5 3zM6 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 'Ressources':'M3 4h4v16H3zM7 7h5v13H7zM13 5l4-1 5 15-4 1z',
 'Évaluations':'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6',
 'Résultats':'M3 20h18M5 16v-4m6 4V8m6 8V4M3 8l7-5',
 'Laboratoires':'M8 3h8m-6 0v6L3 19q0 2 2 2h14q2 0 2-2L14 9V3M7 14h10M10 17h.2m3 1h.2',
 ScienceBot:'M12 3v4M10 2h4M4 7h16v13H4zM8 12v1m8-1v1m-6 3h4M2 12v3m20-3v3',
 'Lexique français-arabe':'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9h4m6 0h4',
 Notes:'M5 3h10v4M5 3v18h14v-8M9 16l1-4 9-9 3 3-9 9z',
 Messages:'M3 4h18v13H9l-6 4zM7 9h10M7 13h6',
 'Paramètres':'M2 7h6m4 0h10M2 17h11m4 0h5M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 Contact:'M2 5h20v14H2zM2 6l10 8L22 6',
 'À propos':'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.3'
}
const alias={Classes:'Ma classe',Suivi:'Résultats',Statistiques:'Résultats',Dossier:'Ma classe',Diagnostic:'Évaluations',Correction:'Évaluations',Activité:'Notes',Expérience:'Laboratoires'}
function glyph(name){
 return '<svg aria-hidden="true" class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+(symbols[alias[name]||name]||symbols['À propos'])+'"/></svg>'
}
const discoveries=[
 ['☀','La lumière du Soleil met environ huit minutes à nous parvenir.'],
 ['π','Le rapport entre la circonférence d’un cercle et son diamètre vaut toujours π.'],
 ['O₂','Une molécule de dioxygène contient deux atomes d’oxygène.'],
 ['△','Dans un plan, les trois angles d’un triangle ont une somme de 180°.'],
 ['H₂O','Une molécule d’eau contient deux atomes d’hydrogène et un atome d’oxygène.'],
 ['¼','Un quart, 0,25 et 25 % représentent la même proportion.']
]
function decorate(p){
 const key=alias[p]||p
 const idx=Math.max(0,Object.keys(symbols).indexOf(key))
 const quiet=['Atelier','Diagnostic','Activité','Correction','Expérience'].includes(p)
 const shell=$('#shell')
 shell.dataset.theme=quiet?'study':['sky','mint','lilac','sand','ice','rose'][idx%6]
 all('aside nav button').forEach(el=>{if(el.classList.contains('active'))el.setAttribute('aria-current','page')})
 $('aside nav .active')?.scrollIntoView({block:'nearest',inline:'center'})
 const hero=$('.hero')
 if(hero){
  hero.insertAdjacentHTML('beforeend','<span class="decor" aria-hidden="true"><i>✦</i><i>π</i><i>+</i><i>✧</i></span>')
  all('.cards small').forEach((el,i)=>el.innerHTML=glyph(['Parcours','Laboratoires','ScienceBot'][i]))
  return
 }
 const h=$('main h1')
 if(!h)return
 h.classList.add('banner')
 h.insertAdjacentHTML('afterbegin',glyph(p))
 if(quiet)return
 const tip={fr:'Découvrir une curiosité scientifique',en:'Discover a science fact',ar:'اكتشف معلومة علمية'}[prefs.lang||'fr']
 const wrap=document.createElement('div')
 wrap.className='chapter'
 h.before(wrap);wrap.append(h)
 wrap.insertAdjacentHTML('beforeend',`<button type="button" class="orbit" aria-label="${tip}" title="${tip}" onclick="discover(this)" data-index="${idx%discoveries.length}"><span aria-hidden="true">✦</span>${glyph(p)}<i aria-hidden="true">+</i></button>`)
}
function discover(b){
 const i=Number(b.dataset.index)
 b.dataset.index=(i+1)%discoveries.length
 const [sign,fact]=discoveries[i]
 const next={fr:'Autre découverte',en:'Another fact',ar:'معلومة أخرى'}[prefs.lang||'fr']
 modal('<div class="fact" lang="fr"><strong>'+sign+'</strong><p aria-live="polite">'+fact+'</p>'+button(next,'discover(document.querySelector(".orbit"))','primary')+'</div>')
 $('dialog .primary').focus()
}
function tilt(event){
 if(event.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const target=event.target.closest('.hero,.chapter')
 if(!target)return
 const rect=target.getBoundingClientRect()
 target.style.setProperty('--dx',((event.clientX-rect.left)/rect.width-.5)*18+'px')
 target.style.setProperty('--dy',((event.clientY-rect.top)/rect.height-.5)*14+'px')
}
document.addEventListener('pointermove',tilt)


function themeButton(){
 const dark=document.documentElement.classList.contains('dark')
 const label=({fr:['Mode sombre','Mode clair'],ar:['الوضع الداكن','الوضع الفاتح'],en:['Dark mode','Light mode']}[prefs.lang||'fr'])[+dark]
 const path=dark?'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0':'M21 14A9.4 9.4 0 0 1 10 3a9.4 9.4 0 1 0 11 11Z'
 return `<button type="button" id="theme" title="${label}" aria-label="${label}" onclick="switchTheme()"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg></button>`
}
function switchTheme(){
 const dark=document.documentElement.classList.toggle('dark')
 try{localStorage.setItem('boost-theme',dark?'dark':'light')}catch{}
 $('#theme').outerHTML=themeButton()
 $('#theme').focus({preventScroll:true})
}


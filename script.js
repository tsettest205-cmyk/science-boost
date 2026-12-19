if(localStorage.getItem('boost-theme')==='dark')document.documentElement.classList.add('dark')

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
async function demoHash(password,salt){
 const bytes=new TextEncoder().encode(salt+password)
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).join('-')
}
async function localRequest(path,p){
 const db=JSON.parse(localStorage.getItem(storeName)||'null')||sampleSchool()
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
 if(path==='class'&&prof)db.classes.push({id:db.classes.length+1,teacher:u.id,name:p.name,level:p.level})
 if(path==='add'&&prof){
  const child=db.users.find(s=>s.role==='student'&&!s.cls&&s.joincode===p.code.trim())
  if(!child||!groups().some(c=>c.id===p.cls))throw Error('Code invalide ou élève déjà rattaché.')
  child.cls=p.cls
 }
 if(path==='event'){
  const {kind}=p
  let data=p.data,peer=0
  if(['message','assign'].includes(kind)){
   peer=p.peer
   if(!peer||!(prof?pupils().some(s=>s.id===peer):peer===mentor))throw Error('Destinataire indisponible.')
  }else if(!prof&&['diagnostic','attempt','lab','use'].includes(kind))peer=mentor
  const grade=groups()[0]?.level||'1AC'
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
 return '<small>'+esc(r.subject)+'</small>'+title(esc(r.title))+'<p class="prose">'+esc(r.lesson)+'</p>'+url+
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
 return box(title('Réaction acido-basique')+'<p>Classe trois solutions à 25 °C selon leur pH simulé.</p>'+(user?button('Lancer l’expérience','beginLab()','primary'):button('Se connecter','auth()')))+row('Optique · lentilles','En préparation')+row('Circuit électrique','En préparation')+items('lab').reverse().map(e=>row(esc(e.data.result),date(e))).join('')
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
 const reply=await api('bot',{...p,previous:last('chat')?.data})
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
function dashboard(){
 if(!teacher)return '<h1>'+t('Bonjour')+', '+esc(user.name)+'</h1>'+box('<small>'+level+'</small>'+title(score(user.id))+nextAction())+paths()+classInfo()
 return '<h1>'+t('Tableau de bord')+'</h1>'+box(title(classes.length+' classe(s) · '+students.length+' élève(s)')+metrics(events)+button('Créer un parcours','assign()','primary')+button('Créer un quiz','createResource(true)')+go('Rapport','Statistiques'))+
 classes.map(c=>row(esc(c.name)+' · '+c.level,students.filter(s=>s.cls===c.id).length+' élève(s)')).join('')+title('Activités récentes')+activityHistory(events.slice(-8))
}
function classInfo(){
 return classes.length?box(title(esc(classes[0].name)+' · '+level)+'<p>'+esc(classes[0].mentor)+'</p>'+go('Écrire à mon enseignant','Messages')):box('Code à transmettre uniquement à ton enseignant pour rejoindre sa classe : <strong>'+user.joincode+'</strong>')
}
function activityHistory(list){
 return list.slice().reverse().map(e=>{
 let d=e.data
 let x={diagnostic:'Diagnostic · '+d.score+' / 10',attempt:esc(d.title)+' · '+(d.ok?'Acquis':'À revoir'),lab:esc(d.result),assign:'Parcours · '+esc(d.goal),message:'Message',use:'Consultation · '+esc(res(d.rid)?.title)}[e.kind]
 if(!x)return ''
 let r=e.kind==='attempt'&&res(d.rid)
 return row((teacher?studentName(e.owner===user.id?e.peer:e.owner)+' · ':'')+x+(r?'<p>'+esc(r.options[d.answer])+' → '+esc(r.options[r.key])+'</p>':''),date(e))
 }).join('')
}
function roster(){
 return button('Créer une classe','newClass()','primary')+button('Ajouter un élève','addStudent()')+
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
 return title(studentName(id))+button('Attribuer une activité','assign('+id+')','primary')+go('Écrire','Messages',id)+statsSummary(ev)+paths(id)+activityHistory(ev)+results(id)
}
function paths(id){
 return items('assign',id).map(a=>{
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
 modal(title(quiz?'Créer un quiz':'Nouvelle ressource')+form('resource',field('Titre','title')+select('Matière','subject',subjects)+select('Niveau','level',levels)+select('Type','type',types,quiz?'Quiz':'Exercice')+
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
 return box(metrics(ev)+'<p>Réussite = part des réponses correctes. Avancement = part des étapes validées après attribution. Un tiret indique une absence de données.</p>'+subjects.map(s=>{let a=ev.filter(e=>e.kind==='attempt'&&e.data.subject===s);return row(s,percent(a.filter(e=>e.data.ok).length,a.length))}).join(''))
}
function stats(){
 return '<div onchange="report()">'+select('Classe','cls',[[0,'Toutes'],...classOpts()])+select('Matière','subject',['Toutes',...subjects])+select('Période','days',[[0,'Depuis le début'],[7,'7 jours'],[30,'30 jours']])+'</div>'+button('Télécharger le rapport','download("rapport.txt",document.querySelector("#report").innerText)','primary')+'<div id="report">'+statsSummary(events)+activityHistory(events)+'</div>'
}
function report(){
 let cls=+$('[name=cls]').value,s=$('[name=subject]').value,days=+$('[name=days]').value
 let ev=events.filter(e=>(!cls||students.some(x=>x.cls===cls&&(x.id===e.owner||x.id===e.peer)))&&(!days||Date.now()-Date.parse(e.stamp)<days*86400000))
 if(s!=='Toutes')ev=ev.map(e=>e.kind==='assign'?{...e,data:{...e.data,ids:e.data.ids.filter(i=>res(i)?.subject===s)}}:e).filter(e=>e.data.subject===s||e.data.ids?.length)
 $('#report').innerHTML=statsSummary(ev)+activityHistory(ev)
}
function download(name,text){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function messages(id){
 let contacts=teacher?students.map(s=>[s.id,s.name]):classes.map(c=>[c.teacher,c.mentor])
 if(!contacts.length)return teacher?go('Ajouter un élève','Classes'):classInfo()
 let peer=teacher&&id?id:contacts[0][0]
 return select('Destinataire','peer',contacts,peer).replace('<select','<select onchange="view(\'Messages\',+this.value)"')+
 items('message',peer).map(e=>box('<small>'+(e.owner===user.id?'Moi':'Reçu')+' · '+date(e)+'</small><p>'+esc(e.data.text)+'</p>'+(res(e.data.rid)?go(esc(res(e.data.rid).title),'Activité',e.data.rid):''))).join('')+
 form('message',select('Activité','rid',[[0,'Aucune'],...resources.map(r=>[r.id,r.title])],teacher?0:id)+'<label>Message<textarea name="text" required></textarea></label>','Envoyer')
}
function settings(){
 return form('prefs',field('Nom','name','text',user.name)+select('Langue','lang',[['fr','Français'],['ar','العربية'],['en','English']],prefs.lang)+select('Fuseau horaire','zone',['Africa/Casablanca','Europe/Paris','UTC'],prefs.zone)+
 [['dys','Lecture DYS'],['space','Interligne élargi'],['contrast','Contraste élevé'],['notify','Notifications à la connexion']].map(([k,s])=>'<label><input type="checkbox" name="'+k+'" '+(prefs[k]?'checked':'')+'>'+t(s)+'</label>').join(''))
}
function setupViews(){
 Object.assign(pages,{'Classes':roster,'Ma classe':()=>classInfo()+paths(),'Suivi':roster,'Dossier':dossier,'Parcours':()=>!user?box(title('Du diagnostic à la pratique')+'<p>Réponds à dix questions. Repère une notion à revoir, puis réalise une activité proposée par ton professeur.</p>'+button('Commencer mon parcours','auth()','primary')):(teacher?button('Créer un parcours','assign()','primary'):nextAction())+paths()+(!teacher?(items('assign').length?go('Explorer les ressources','Ressources'):starterPath()):''),
 'Ressources':catalog,'Statistiques':stats,'Messages':messages,'Paramètres':settings,'Résultats':()=>statsSummary(events)+results()+title('Historique')+activityHistory(events),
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
 let lang=prefs.lang||'fr'
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr'
 document.body.className=['contrast','dys','space'].filter(k=>prefs[k]).join(' ')
 let links=nav.map(n=>go((inside?glyph(n):'')+t(n),landing&&n==='Accueil'?'Bienvenue':n,undefined,n===(landing?'Accueil':p)?'active':'')).join('')
 let top=brand+(!inside?'<nav>'+links+'</nav>':'')+'<div class=account>'+themeButton()+(!user?button('Se connecter','auth()','primary'):landing?button('Mon espace','view()','primary'):button('Déconnexion','logout()'))+'</div>'
 let content=landing?home():pages[p](id)
 $('#shell').innerHTML='<header>'+top+'</header><div class="'+(inside?'workspace':'public')+'">'+(inside?'<aside><strong>'+esc(user.name)+'</strong><nav>'+links+'</nav></aside>':'')+'<main tabindex="-1">'+(inside?'<div class="tools">'+button('Écouter','readPage()')+button('Arrêter','speechSynthesis.cancel()')+button('Mode lecture',"document.body.classList.toggle(\'focus\')")+'</div>':'')+(landing||p==='Accueil'?'':'<h1>'+t(p)+'</h1>')+content+'</main></div>'
 decorate(landing?'Accueil':p);$('main').focus();scrollTo(0,0)
}
function readPage(){
 if(!window.speechSynthesis)return warn('Synthèse non disponible')
 speechSynthesis.cancel()
 const node=$('main').cloneNode(true);node.querySelectorAll('button:not(.term),[hidden],.tools,select').forEach(e=>e.remove())
 for(const el of node.querySelectorAll('h1,h2,h3,p,label,div,span'))el.append(' ')
 const chunks=node.textContent.match(/[\u0600-\u06ff ]+|[^\u0600-\u06ff]+/g)||[]
 for(let c of chunks.filter(x=>x.trim())){
 const a=new SpeechSynthesisUtterance(c);a.lang=/[\u0600-\u06ff]/.test(c)?'ar-MA':'fr-FR';speechSynthesis.speak(a)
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
async function logout(){sessionStorage.removeItem('question'+user.id);await api('logout');location.reload()}
const enter=async(p,mode)=>{await api(mode,p);view()
 if(prefs.notify){
 const messages=items('message').filter(e=>e.peer===user.id).length
 const tasks=items('assign').filter(pending).length
 warn(messages+' message(s) reçu(s) · '+tasks+' parcours en cours')
 }}
const actions={login:p=>enter(p,'login'),register:p=>enter(p,'register')}
const pages={'Accueil':()=>!user?home():dashboard(),'Contact':()=>box(esc(state.contact||'Coordonnées en attente de publication.')),'À propos':()=>box('<h2>SCIENCE BOOST</h2><p>Au collège, chaque élève peut repérer ses difficultés, consulter le lexique, écouter une leçon et demander un indice à ScienceBot. Son professeur peut proposer un parcours et commenter les résultats.</p><p>La police de lecture, le contraste et l’espacement se règlent dans les paramètres.</p>')}
setupLearning();setupViews();api().then(()=>view(location.hash==='#accueil'?'Bienvenue':'Accueil'))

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
 return '<svg aria-hidden="true" class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[alias[name]||name]+'"/></svg>'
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
 const quiet=['Diagnostic','Activité','Correction','Expérience'].includes(p)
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


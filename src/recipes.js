// Rezepte für 2 Erwachsene + 1 Kleinkind (ca. 2,5 Portionen), alle unter 30 Minuten.
// aisle = Abteilung im Supermarkt. pantry = hast du vermutlich schon zu Hause.
const AISLES = {
  veg: "Obst & Gemüse",
  fresh: "Kühlregal",
  meat: "Fleisch & Fisch",
  frozen: "Tiefkühl",
  dry: "Nudeln, Reis & Konserven",
  bread: "Brot",
  pantry: "Vorrat (hast du vermutlich)"
};

// icon: chop | boil | pan | oven | mix | serve | rice
const RECIPES = [
  {
    id: "lachs", name: "Ofenlachs mit Dill-Kartoffeln", origin: "Schweden", flag: "SE", time: 25,
    colors: ["#E9A58A", "#E8D7A8", "#9DB59A", "#F3EFE6"],
    kid: "Lachs mit den Fingern zerpflücken und auf Gräten prüfen. Kartoffeln leicht zerdrücken.",
    ingredients: [
      ["Lachsfilet", 400, "g", "meat"], ["Kleine Kartoffeln (Drillinge)", 600, "g", "veg"],
      ["Erbsen", 200, "g", "frozen"], ["Dill", 1, "Bund", "veg"], ["Zitrone", 1, "Stk", "veg"],
      ["Naturjoghurt", 150, "g", "fresh"], ["Olivenöl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Ofen auf 200 Grad stellen. Kartoffeln halbieren.", items: ["Kartoffeln"] },
      { icon: "oven", text: "Kartoffeln mit Öl aufs Blech. 10 Minuten backen.", timer: 600, items: ["Olivenöl"] },
      { icon: "oven", text: "Lachs dazulegen, Zitronenscheiben drauf. Noch 12 Minuten backen.", timer: 720, items: ["Lachs", "Zitrone"] },
      { icon: "boil", text: "Erbsen 3 Minuten in Wasser kochen.", timer: 180, items: ["Erbsen"] },
      { icon: "mix", text: "Joghurt mit gehacktem Dill verrühren.", items: ["Joghurt", "Dill"] },
      { icon: "serve", text: "Anrichten. Fürs Kind den Lachs zerpflücken.", items: [] }
    ]
  },
  {
    id: "teriyaki", name: "Teriyaki-Hähnchen-Bowl mit Edamame", origin: "Japan", flag: "JP", time: 25,
    colors: ["#C98B5E", "#F5F1E8", "#8FB08C", "#E6A57E"],
    kid: "Kinderportion vor der Soße abnehmen. Edamame aus der Schote holen und halbieren.",
    ingredients: [
      ["Hähnchenbrust", 400, "g", "meat"], ["Sushi- oder Jasminreis", 250, "g", "dry"],
      ["Edamame", 200, "g", "frozen"], ["Karotten", 2, "Stk", "veg"], ["Gurke", 1, "Stk", "veg"],
      ["Sojasauce (salzreduziert)", 2, "EL", "pantry"], ["Honig", 1, "EL", "pantry"], ["Sesam", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Reis mit doppelt so viel Wasser aufsetzen. 15 Minuten leise köcheln.", timer: 900, items: ["Reis"] },
      { icon: "chop", text: "Hähnchen in kleine Würfel schneiden.", items: ["Hähnchen"] },
      { icon: "pan", text: "Hähnchen 8 Minuten rundum braten.", timer: 480, items: ["Hähnchen"] },
      { icon: "boil", text: "Edamame 4 Minuten kochen.", timer: 240, items: ["Edamame"] },
      { icon: "mix", text: "Soja, Honig und 3 Esslöffel Wasser in die Pfanne. Kurz glasieren.", items: ["Sojasauce", "Honig"] },
      { icon: "serve", text: "Gurke und Karotte in Stifte. Alles in Schalen, Sesam drüber.", items: ["Gurke", "Karotten", "Sesam"] }
    ]
  },
  {
    id: "dal", name: "Rote-Linsen-Dal mit Kokos & Spinat", origin: "Indien", flag: "IN", time: 25,
    colors: ["#E2A44C", "#F4EEDF", "#7FA37A", "#D9C3A0"],
    kid: "Mild würzen. Chili nur auf die Teller der Großen.",
    ingredients: [
      ["Rote Linsen", 250, "g", "dry"], ["Kokosmilch", 400, "ml", "dry"], ["Gehackte Tomaten", 1, "Dose", "dry"],
      ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 2, "Zehe", "veg"], ["Ingwer", 1, "Stk", "veg"],
      ["Babyspinat", 100, "g", "veg"], ["Basmatireis", 200, "g", "dry"], ["Currypulver mild", 2, "TL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Zwiebel, Knoblauch und Ingwer fein hacken.", items: ["Zwiebel", "Knoblauch", "Ingwer"] },
      { icon: "pan", text: "Im Topf mit Curry 3 Minuten anschwitzen.", timer: 180, items: ["Curry"] },
      { icon: "boil", text: "Linsen, Tomaten, Kokosmilch und 300 ml Wasser dazu. 15 Minuten köcheln.", timer: 900, items: ["Linsen", "Tomaten", "Kokosmilch"] },
      { icon: "rice", text: "Parallel den Reis kochen.", timer: 720, items: ["Reis"] },
      { icon: "mix", text: "Spinat unterrühren, bis er zusammenfällt.", items: ["Spinat"] },
      { icon: "serve", text: "Mit Reis servieren.", items: [] }
    ]
  },
  {
    id: "orzo", name: "Griechische Hackbällchen mit Zitronen-Orzo", origin: "Griechenland", flag: "GR", time: 30,
    colors: ["#A8674A", "#F1E6C8", "#A9C29A", "#F7F3EA"],
    kid: "Bällchen halbieren. Feta ist salzig, fürs Kind nur ein paar Krümel.",
    ingredients: [
      ["Rinderhack", 400, "g", "meat"], ["Orzo (Kritharaki)", 250, "g", "dry"], ["Zucchini", 1, "Stk", "veg"],
      ["Zitrone", 1, "Stk", "veg"], ["Feta", 100, "g", "fresh"], ["Eier", 1, "Stk", "fresh"],
      ["Gemüsebrühe (salzarm)", 600, "ml", "pantry"], ["Oregano", 1, "TL", "pantry"]
    ],
    steps: [
      { icon: "mix", text: "Hack mit Ei und Oregano mischen. Kleine Bällchen formen.", items: ["Hack", "Ei", "Oregano"] },
      { icon: "pan", text: "Bällchen 6 Minuten rundum anbraten, rausnehmen.", timer: 360, items: [] },
      { icon: "chop", text: "Zucchini klein würfeln.", items: ["Zucchini"] },
      { icon: "pan", text: "Orzo, Zucchini und Brühe in die Pfanne. 10 Minuten köcheln.", timer: 600, items: ["Orzo", "Brühe"] },
      { icon: "serve", text: "Bällchen zurück. Zitrone drüber, Feta drauf.", items: ["Zitrone", "Feta"] }
    ]
  },
  {
    id: "quesadilla", name: "Süßkartoffel-Bohnen-Quesadillas", origin: "Mexiko", flag: "MX", time: 25,
    colors: ["#E58F4E", "#F2D98B", "#7E9E6E", "#F4EDE0"],
    kid: "In schmale Streifen schneiden. Das ideale Fingerfood.",
    ingredients: [
      ["Süßkartoffel", 400, "g", "veg"], ["Kidneybohnen", 1, "Dose", "dry"], ["Mais", 1, "Dose", "dry"],
      ["Weizentortillas", 6, "Stk", "bread"], ["Geriebener Käse", 150, "g", "fresh"], ["Avocado", 1, "Stk", "veg"],
      ["Limette", 1, "Stk", "veg"], ["Kreuzkümmel", 1, "TL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Süßkartoffel schälen und sehr klein würfeln.", items: ["Süßkartoffel"] },
      { icon: "pan", text: "Mit etwas Wasser und Deckel 8 Minuten weich dünsten.", timer: 480, items: [] },
      { icon: "mix", text: "Bohnen und Mais dazu, alles grob zerdrücken.", items: ["Bohnen", "Mais", "Kreuzkümmel"] },
      { icon: "pan", text: "Auf Tortilla streichen, Käse drauf, zuklappen. Je Seite 3 Minuten braten.", timer: 360, items: ["Tortillas", "Käse"] },
      { icon: "mix", text: "Avocado mit Limette zerdrücken.", items: ["Avocado", "Limette"] },
      { icon: "serve", text: "In Dreiecke schneiden und dippen.", items: [] }
    ]
  },
  {
    id: "smorrebrod", name: "Smørrebrød-Teller zum Selberbauen", origin: "Dänemark", flag: "DK", time: 20,
    colors: ["#6B4F3A", "#F3D36B", "#9EC08F", "#EFA9A0"],
    kid: "Räucherlachs ist sehr salzig. Fürs Kind lieber Ei und Avocado. Kleine Quadrate schneiden.",
    ingredients: [
      ["Vollkorn-Roggenbrot", 1, "Pck", "bread"], ["Eier", 4, "Stk", "fresh"], ["Frischkäse", 150, "g", "fresh"],
      ["Räucherlachs", 100, "g", "meat"], ["Gurke", 1, "Stk", "veg"], ["Avocado", 1, "Stk", "veg"],
      ["Radieschen", 1, "Bund", "veg"], ["Kresse", 1, "Pck", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Eier 9 Minuten hart kochen.", timer: 540, items: ["Eier"] },
      { icon: "chop", text: "Gurke, Radieschen und Avocado in dünne Scheiben.", items: ["Gurke", "Radieschen", "Avocado"] },
      { icon: "mix", text: "Brot mit Frischkäse bestreichen.", items: ["Brot", "Frischkäse"] },
      { icon: "serve", text: "Alles auf einen Teller. Jeder belegt selbst.", items: ["Lachs", "Kresse"] }
    ]
  },
  {
    id: "thai", name: "Thai-Hähnchenbällchen mit Kokos-Limette", origin: "Thailand", flag: "TH", time: 30,
    colors: ["#D6B48A", "#F5F0E4", "#6E9E62", "#E8E0B0"],
    kid: "Bällchen halbieren. Brokkoli-Röschen sind tolle kleine Bäume zum Greifen.",
    ingredients: [
      ["Hähnchen- oder Putenhack", 400, "g", "meat"], ["Zucchini", 1, "Stk", "veg"], ["Frühlingszwiebeln", 2, "Stk", "veg"],
      ["Ingwer", 1, "Stk", "veg"], ["Jasminreis", 250, "g", "dry"], ["Brokkoli", 1, "Stk", "veg"],
      ["Kokosmilch", 200, "ml", "dry"], ["Limette", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "rice", text: "Reis aufsetzen, 15 Minuten.", timer: 900, items: ["Reis"] },
      { icon: "chop", text: "Zucchini raspeln und gut ausdrücken. Lauchzwiebel und Ingwer fein hacken.", items: ["Zucchini", "Frühlingszwiebel", "Ingwer"] },
      { icon: "mix", text: "Mit dem Hack mischen und kleine Bällchen formen.", items: ["Hack"] },
      { icon: "pan", text: "Bällchen 10 Minuten rundum braten.", timer: 600, items: [] },
      { icon: "boil", text: "Brokkoli 5 Minuten dämpfen.", timer: 300, items: ["Brokkoli"] },
      { icon: "serve", text: "Kokosmilch mit Limettensaft in die Pfanne. Alles zusammen servieren.", items: ["Kokosmilch", "Limette"] }
    ]
  },
  {
    id: "pajeon", name: "Gemüse-Pfannkuchen mit knusprigem Tofu", origin: "Korea", flag: "KR", time: 30,
    colors: ["#E7C27B", "#88A96F", "#E58B5A", "#F4EFE4"],
    kid: "In Streifen schneiden. Dip mit Wasser verdünnen.",
    ingredients: [
      ["Mehl", 150, "g", "pantry"], ["Eier", 2, "Stk", "fresh"], ["Frühlingszwiebeln", 1, "Bund", "veg"],
      ["Karotten", 2, "Stk", "veg"], ["Zucchini", 1, "Stk", "veg"], ["Tofu natur", 200, "g", "fresh"],
      ["Sojasauce (salzreduziert)", 2, "EL", "pantry"], ["Sesamöl", 1, "TL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Karotte, Zucchini und Lauchzwiebeln in feine Streifen.", items: ["Karotten", "Zucchini", "Frühlingszwiebeln"] },
      { icon: "mix", text: "Mehl, Eier und 200 ml Wasser verrühren. Gemüse unterheben.", items: ["Mehl", "Eier"] },
      { icon: "pan", text: "Teig in die Pfanne. Je Seite 4 Minuten goldbraun braten.", timer: 480, items: [] },
      { icon: "pan", text: "Tofu würfeln und knusprig braten.", timer: 360, items: ["Tofu"] },
      { icon: "serve", text: "Soja mit Wasser und Sesamöl als Dip. In Stücke schneiden.", items: ["Sojasauce", "Sesamöl"] }
    ]
  },
  {
    id: "couscous", name: "Kichererbsen-Couscous mit Aprikosen", origin: "Marokko", flag: "MA", time: 20,
    colors: ["#E6C37E", "#D98A4B", "#8DAE85", "#F6F0E2"],
    kid: "Aprikosen klein schneiden, Kichererbsen leicht zerdrücken.",
    ingredients: [
      ["Couscous", 250, "g", "dry"], ["Kichererbsen", 1, "Dose", "dry"], ["Karotten", 2, "Stk", "veg"],
      ["Zucchini", 1, "Stk", "veg"], ["Getrocknete Aprikosen", 60, "g", "dry"], ["Naturjoghurt", 150, "g", "fresh"],
      ["Petersilie", 1, "Bund", "veg"], ["Gemüsebrühe (salzarm)", 300, "ml", "pantry"], ["Zimt", 0.5, "TL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Karotten, Zucchini und Aprikosen klein würfeln.", items: ["Karotten", "Zucchini", "Aprikosen"] },
      { icon: "pan", text: "Gemüse mit Zimt 6 Minuten anbraten.", timer: 360, items: ["Zimt"] },
      { icon: "pan", text: "Kichererbsen und Aprikosen dazu, 4 Minuten.", timer: 240, items: ["Kichererbsen"] },
      { icon: "rice", text: "Couscous mit heißer Brühe übergießen. 5 Minuten quellen.", timer: 300, items: ["Couscous", "Brühe"] },
      { icon: "serve", text: "Alles mischen. Joghurt und Petersilie drauf.", items: ["Joghurt", "Petersilie"] }
    ]
  },
  {
    id: "erbsenpasta", name: "Erbsen-Ricotta-Pasta mit Zitrone", origin: "Italien", flag: "IT", time: 15,
    colors: ["#E9D7A0", "#9FC57F", "#F7F4EC", "#E6D45E"],
    kid: "Erbsen für ganz Kleine kurz zerdrücken.",
    ingredients: [
      ["Vollkorn-Pasta", 300, "g", "dry"], ["Erbsen", 250, "g", "frozen"], ["Ricotta", 250, "g", "fresh"],
      ["Zitrone", 1, "Stk", "veg"], ["Parmesan", 40, "g", "fresh"], ["Babyspinat", 80, "g", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Pasta kochen, etwa 10 Minuten.", timer: 600, items: ["Pasta"] },
      { icon: "boil", text: "Die letzten 3 Minuten Erbsen mitkochen.", timer: 180, items: ["Erbsen"] },
      { icon: "mix", text: "Ricotta, Zitronenschale und Parmesan mit etwas Nudelwasser verrühren.", items: ["Ricotta", "Zitrone", "Parmesan"] },
      { icon: "serve", text: "Pasta untermischen, Spinat dazu. Fertig.", items: ["Spinat"] }
    ]
  },
  {
    id: "fischstaebchen", name: "Selbstgemachte Fischstäbchen mit Erbsenpüree", origin: "England", flag: "GB", time: 30,
    colors: ["#E2B566", "#9CC07F", "#F4F0E6", "#E8C9A0"],
    kid: "Fisch vorher auf Gräten prüfen. Püree eignet sich super zum Löffeln.",
    ingredients: [
      ["Kabeljaufilet", 400, "g", "meat"], ["Panko-Brösel", 80, "g", "dry"], ["Eier", 1, "Stk", "fresh"],
      ["Erbsen", 300, "g", "frozen"], ["Kartoffeln", 400, "g", "veg"], ["Zitrone", 1, "Stk", "veg"],
      ["Mehl", 2, "EL", "pantry"], ["Olivenöl", 3, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Kartoffeln würfeln und 15 Minuten kochen.", timer: 900, items: ["Kartoffeln"] },
      { icon: "chop", text: "Fisch in dicke Streifen schneiden.", items: ["Kabeljau"] },
      { icon: "mix", text: "Streifen in Mehl, dann Ei, dann Panko wenden.", items: ["Mehl", "Ei", "Panko"] },
      { icon: "pan", text: "In Öl je Seite 3 Minuten goldbraun braten.", timer: 360, items: ["Olivenöl"] },
      { icon: "boil", text: "Erbsen die letzten 4 Minuten zu den Kartoffeln geben.", timer: 240, items: ["Erbsen"] },
      { icon: "serve", text: "Kartoffeln und Erbsen zerstampfen. Mit Zitrone servieren.", items: ["Zitrone"] }
    ]
  },
  {
    id: "friedrice", name: "Bunter Hähnchen-Fried-Rice", origin: "China", flag: "CN", time: 20,
    colors: ["#E8D9A8", "#E58B5A", "#86AC74", "#F5F0E4"],
    kid: "Kinderportion vor der Sojasauce abnehmen.",
    ingredients: [
      ["Express-Reis (vorgegart)", 2, "Beutel", "dry"], ["Hähnchenbrust", 300, "g", "meat"], ["Eier", 2, "Stk", "fresh"],
      ["Erbsen", 150, "g", "frozen"], ["Karotten", 2, "Stk", "veg"], ["Frühlingszwiebeln", 2, "Stk", "veg"],
      ["Sojasauce (salzreduziert)", 1, "EL", "pantry"], ["Sesamöl", 1, "TL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Hähnchen und Karotten klein würfeln, Lauchzwiebeln in Ringe.", items: ["Hähnchen", "Karotten", "Frühlingszwiebeln"] },
      { icon: "pan", text: "Hähnchen 5 Minuten braten, Karotten und Erbsen dazu, 3 Minuten.", timer: 480, items: ["Erbsen"] },
      { icon: "pan", text: "Alles zur Seite schieben, Eier in die Lücke und verrühren.", items: ["Eier"] },
      { icon: "rice", text: "Reis dazu und 4 Minuten mitbraten.", timer: 240, items: ["Reis"] },
      { icon: "serve", text: "Sesamöl, Lauchzwiebel und etwas Soja für die Großen.", items: ["Sesamöl", "Sojasauce"] }
    ]
  },
  {
    id: "falafel", name: "Ofen-Falafel mit Joghurt-Dip", origin: "Libanon", flag: "LB", time: 30,
    colors: ["#B98A4E", "#7FA36E", "#F4EFE3", "#E9D7B0"],
    kid: "Bällchen halbieren oder leicht zerdrücken.",
    ingredients: [
      ["Kichererbsen", 2, "Dose", "dry"], ["Haferflocken", 50, "g", "dry"], ["Petersilie", 1, "Bund", "veg"],
      ["Knoblauch", 1, "Zehe", "veg"], ["Naturjoghurt", 200, "g", "fresh"], ["Gurke", 1, "Stk", "veg"],
      ["Fladenbrot", 1, "Stk", "bread"], ["Kreuzkümmel", 1, "TL", "pantry"], ["Olivenöl", 3, "EL", "pantry"]
    ],
    steps: [
      { icon: "mix", text: "Ofen auf 200 Grad. Kichererbsen, Haferflocken, Petersilie, Knoblauch und Kreuzkümmel grob pürieren.", items: ["Kichererbsen", "Haferflocken", "Petersilie"] },
      { icon: "mix", text: "Kleine Bällchen formen und mit Öl aufs Blech.", items: ["Olivenöl"] },
      { icon: "oven", text: "20 Minuten backen, einmal wenden.", timer: 1200, items: [] },
      { icon: "chop", text: "Gurke raspeln und mit Joghurt verrühren.", items: ["Gurke", "Joghurt"] },
      { icon: "serve", text: "Mit Fladenbrot und Dip servieren.", items: ["Fladenbrot"] }
    ]
  },
  {
    id: "koettbullar", name: "Köttbullar mit Kartoffelpüree", origin: "Schweden", flag: "SE", time: 30,
    colors: ["#9C6B4A", "#F1E6C8", "#C2414B", "#9DB59A"],
    kid: "Bällchen halbieren. Preiselbeeren nur ein Klecks.",
    ingredients: [
      ["Rinderhack", 400, "g", "meat"], ["Eier", 1, "Stk", "fresh"], ["Kartoffeln", 700, "g", "veg"],
      ["Milch", 150, "ml", "fresh"], ["Gurke", 1, "Stk", "veg"], ["Preiselbeeren", 1, "Glas", "dry"],
      ["Semmelbrösel", 3, "EL", "pantry"], ["Butter", 20, "g", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Kartoffeln würfeln und 15 Minuten kochen.", timer: 900, items: ["Kartoffeln"] },
      { icon: "mix", text: "Hack, Ei und Brösel mischen. Kleine Bällchen formen.", items: ["Hack", "Ei", "Brösel"] },
      { icon: "pan", text: "Bällchen 10 Minuten rundum braten.", timer: 600, items: [] },
      { icon: "mix", text: "Kartoffeln mit Milch und Butter stampfen.", items: ["Milch", "Butter"] },
      { icon: "serve", text: "Mit Gurkenscheiben und Preiselbeeren servieren.", items: ["Gurke", "Preiselbeeren"] }
    ]
  },
  {
    id: "sommerrolle", name: "Sommerrollen-Bowl mit Mango", origin: "Vietnam", flag: "VN", time: 20,
    colors: ["#F2C14E", "#F5F1E8", "#7FAE7A", "#E58B6A"],
    kid: "Nudeln kurz schneiden. Erdnuss-Dip nur, wenn keine Allergie bekannt ist.",
    ingredients: [
      ["Reisnudeln", 200, "g", "dry"], ["Hähnchenbrust", 300, "g", "meat"], ["Mango", 1, "Stk", "veg"],
      ["Gurke", 1, "Stk", "veg"], ["Karotten", 2, "Stk", "veg"], ["Minze", 1, "Topf", "veg"],
      ["Limette", 1, "Stk", "veg"], ["Erdnussmus", 2, "EL", "dry"]
    ],
    steps: [
      { icon: "boil", text: "Reisnudeln mit heißem Wasser übergießen. 5 Minuten ziehen lassen.", timer: 300, items: ["Reisnudeln"] },
      { icon: "pan", text: "Hähnchen in Streifen schneiden und 7 Minuten braten.", timer: 420, items: ["Hähnchen"] },
      { icon: "chop", text: "Mango, Gurke und Karotte in feine Streifen.", items: ["Mango", "Gurke", "Karotten"] },
      { icon: "mix", text: "Erdnussmus mit Limette und etwas Wasser verrühren.", items: ["Erdnussmus", "Limette"] },
      { icon: "serve", text: "Alles in Schalen, Minze drüber.", items: ["Minze"] }
    ]
  },
  {
    id: "souvlaki", name: "Hähnchen-Souvlaki mit Tzatziki", origin: "Griechenland", flag: "GR", time: 25,
    colors: ["#D9A066", "#F4F1E8", "#86A97A", "#E35D4A"],
    kid: "Fleisch in kleine Stücke, Knoblauch im Tzatziki sparsam.",
    ingredients: [
      ["Hähnchenbrust", 400, "g", "meat"], ["Griechischer Joghurt", 250, "g", "fresh"], ["Gurke", 1, "Stk", "veg"],
      ["Cherrytomaten", 250, "g", "veg"], ["Fladenbrot", 1, "Stk", "bread"], ["Zitrone", 1, "Stk", "veg"],
      ["Knoblauch", 1, "Zehe", "veg"], ["Oregano", 1, "TL", "pantry"], ["Olivenöl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Hähnchen würfeln, mit Öl, Zitrone und Oregano mischen.", items: ["Hähnchen", "Zitrone", "Oregano"] },
      { icon: "pan", text: "8 Minuten rundum braten.", timer: 480, items: [] },
      { icon: "mix", text: "Gurke raspeln, mit Joghurt und wenig Knoblauch verrühren.", items: ["Gurke", "Joghurt", "Knoblauch"] },
      { icon: "oven", text: "Fladenbrot kurz im Ofen oder Toaster wärmen.", items: ["Fladenbrot"] },
      { icon: "serve", text: "Mit Tomaten servieren. Tomaten fürs Kind vierteln.", items: ["Tomaten"] }
    ]
  },
  {
    id: "laibchen", name: "Gemüselaibchen mit Erdäpfel-Gurkensalat", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#C9A86A", "#8FB07E", "#F2EDE0", "#E7B07A"],
    kid: "Laibchen sind ideales Fingerfood. Salat ohne Essig für die Kleinen.",
    ingredients: [
      ["Zucchini", 1, "Stk", "veg"], ["Karotten", 2, "Stk", "veg"], ["Haferflocken", 80, "g", "dry"],
      ["Eier", 2, "Stk", "fresh"], ["Geriebener Käse", 60, "g", "fresh"], ["Kartoffeln", 500, "g", "veg"],
      ["Gurke", 1, "Stk", "veg"], ["Sauerrahm", 100, "g", "fresh"], ["Olivenöl", 3, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Kartoffeln würfeln und 12 Minuten kochen.", timer: 720, items: ["Kartoffeln"] },
      { icon: "chop", text: "Zucchini und Karotten raspeln, Zucchini gut ausdrücken.", items: ["Zucchini", "Karotten"] },
      { icon: "mix", text: "Mit Haferflocken, Eiern und Käse mischen. Laibchen formen.", items: ["Haferflocken", "Eier", "Käse"] },
      { icon: "pan", text: "Je Seite 4 Minuten goldbraun braten.", timer: 480, items: ["Olivenöl"] },
      { icon: "serve", text: "Kartoffeln mit Gurke und Sauerrahm zu Salat mischen.", items: ["Gurke", "Sauerrahm"] }
    ]
  },
  {
    id: "kaiserschmarrn", name: "Vollkorn-Kaiserschmarrn mit Apfelmus", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#E6C27A", "#F4EEDC", "#D99A6C", "#B5C99A"],
    kid: "Ohne Zuckerguss. Apfelmus macht ihn süß genug.",
    ingredients: [
      ["Eier", 4, "Stk", "fresh"], ["Milch", 300, "ml", "fresh"], ["Vollkornmehl", 200, "g", "dry"],
      ["Apfelmus ungesüßt", 1, "Glas", "dry"], ["Äpfel", 2, "Stk", "veg"], ["Butter", 30, "g", "pantry"],
      ["Rosinen", 30, "g", "dry"]
    ],
    steps: [
      { icon: "mix", text: "Eier, Milch und Mehl zu glattem Teig verrühren.", items: ["Eier", "Milch", "Mehl"] },
      { icon: "pan", text: "Butter in die Pfanne, Teig hinein. 5 Minuten stocken lassen.", timer: 300, items: ["Butter"] },
      { icon: "pan", text: "Wenden, mit zwei Gabeln zerreißen, Rosinen dazu. 4 Minuten braten.", timer: 240, items: ["Rosinen"] },
      { icon: "chop", text: "Äpfel in Spalten schneiden.", items: ["Äpfel"] },
      { icon: "serve", text: "Mit Apfelmus und Apfelspalten servieren.", items: ["Apfelmus"] }
    ]
  },
  {
    id: "blechhuhn", name: "Blech-Hähnchen mit Ofengemüse & Kräuterjoghurt", origin: "Deutschland", flag: "DE", time: 30,
    colors: ["#D9A066", "#E58B5A", "#8FAE7F", "#F4EFE4"],
    kid: "Hähnchen klein schneiden, Gemüse weich gebacken ist perfektes Fingerfood.",
    ingredients: [
      ["Hähnchenbrust", 400, "g", "meat"], ["Kartoffeln", 500, "g", "veg"], ["Karotten", 3, "Stk", "veg"],
      ["Rote Zwiebel", 1, "Stk", "veg"], ["Brokkoli", 1, "Stk", "veg"], ["Naturjoghurt", 200, "g", "fresh"],
      ["Schnittlauch", 1, "Bund", "veg"], ["Paprikapulver edelsüß", 1, "TL", "pantry"], ["Olivenöl", 3, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Ofen auf 220 Grad. Kartoffeln und Karotten klein würfeln.", items: ["Kartoffeln", "Karotten"] },
      { icon: "oven", text: "Mit Öl aufs Blech. 10 Minuten vorbacken.", timer: 600, items: ["Olivenöl"] },
      { icon: "mix", text: "Hähnchen würfeln, mit Paprika und Öl mischen. Brokkoli und Zwiebel klein schneiden.", items: ["Hähnchen", "Paprika", "Brokkoli"] },
      { icon: "oven", text: "Alles aufs Blech. Noch 15 Minuten backen.", timer: 900, items: [] },
      { icon: "serve", text: "Joghurt mit Schnittlauch verrühren und dazu servieren.", items: ["Joghurt", "Schnittlauch"] }
    ]
  },
  {
    id: "eiernockerl", name: "Eiernockerl mit grünem Salat", origin: "Österreich", flag: "AT", time: 20,
    colors: ["#F0D27A", "#9FC57F", "#F6F1E4", "#E8C9A0"],
    kid: "Ei gut durchgaren. Nockerl sind weich und leicht zu kauen.",
    ingredients: [
      ["Mehl", 300, "g", "pantry"], ["Eier", 6, "Stk", "fresh"], ["Milch", 200, "ml", "fresh"],
      ["Kopfsalat", 1, "Stk", "veg"], ["Schnittlauch", 1, "Bund", "veg"], ["Butter", 30, "g", "pantry"],
      ["Apfelessig", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "mix", text: "Mehl, 3 Eier und Milch zu zähem Teig verrühren.", items: ["Mehl", "Eier", "Milch"] },
      { icon: "boil", text: "Mit einem Löffel kleine Nockerl ins kochende Wasser streichen. 3 Minuten kochen.", timer: 180, items: [] },
      { icon: "pan", text: "Nockerl in Butter schwenken, 3 Eier verquirlt drüber. Rühren, bis alles gestockt ist.", timer: 240, items: ["Butter", "Eier"] },
      { icon: "chop", text: "Salat waschen, mit Essig und Öl anmachen.", items: ["Salat", "Essig"] },
      { icon: "serve", text: "Mit Schnittlauch bestreuen.", items: ["Schnittlauch"] }
    ]
  },
  {
    id: "macncheese", name: "Brokkoli-Mac-&-Cheese", origin: "USA", flag: "US", time: 20,
    colors: ["#F0C75E", "#7FA36E", "#F6F1E4", "#E8B86A"],
    kid: "Brokkoli in kleine Röschen schneiden. Ohne zusätzliches Salz.",
    ingredients: [
      ["Hörnchennudeln", 300, "g", "dry"], ["Brokkoli", 1, "Stk", "veg"], ["Milch", 300, "ml", "fresh"],
      ["Geriebener Bergkäse", 150, "g", "fresh"], ["Mehl", 2, "EL", "pantry"], ["Butter", 20, "g", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Nudeln kochen. Die letzten 4 Minuten Brokkoli-Röschen dazu.", timer: 600, items: ["Nudeln", "Brokkoli"] },
      { icon: "pan", text: "Butter schmelzen, Mehl einrühren, 1 Minute anschwitzen.", timer: 60, items: ["Butter", "Mehl"] },
      { icon: "mix", text: "Milch nach und nach einrühren, 3 Minuten köcheln, Käse schmelzen.", timer: 180, items: ["Milch", "Käse"] },
      { icon: "serve", text: "Nudeln und Brokkoli untermischen.", items: [] }
    ]
  },
  {
    id: "kokoscurry", name: "Hähnchen-Kokos-Curry mit Süßkartoffel", origin: "Sri Lanka", flag: "LK", time: 30,
    colors: ["#E5A54A", "#F4EEDF", "#7FA37A", "#D98A4B"],
    kid: "Mild würzen, Chili nur für die Großen.",
    ingredients: [
      ["Hähnchenbrust", 400, "g", "meat"], ["Süßkartoffel", 400, "g", "veg"], ["Kokosmilch", 400, "ml", "dry"],
      ["Babyspinat", 100, "g", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Ingwer", 1, "Stk", "veg"],
      ["Basmatireis", 250, "g", "dry"], ["Currypulver mild", 2, "TL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Reis aufsetzen, 15 Minuten.", timer: 900, items: ["Reis"] },
      { icon: "chop", text: "Zwiebel, Ingwer hacken. Süßkartoffel und Hähnchen klein würfeln.", items: ["Zwiebel", "Süßkartoffel", "Hähnchen"] },
      { icon: "pan", text: "Zwiebel, Ingwer und Hähnchen mit Curry 5 Minuten anbraten.", timer: 300, items: ["Curry"] },
      { icon: "boil", text: "Süßkartoffel und Kokosmilch dazu. 15 Minuten köcheln.", timer: 900, items: ["Kokosmilch"] },
      { icon: "serve", text: "Spinat unterrühren, mit Reis servieren.", items: ["Spinat"] }
    ]
  },
  {
    id: "burritobowl", name: "Burrito-Bowl mit Bohnen & Mais", origin: "Mexiko", flag: "MX", time: 25,
    colors: ["#E2A44C", "#7FA36E", "#C9553F", "#F4EFE4"],
    kid: "Bohnen leicht zerdrücken, Tomaten vierteln, alles getrennt auf den Teller.",
    ingredients: [
      ["Reis", 250, "g", "dry"], ["Schwarze Bohnen", 1, "Dose", "dry"], ["Mais", 1, "Dose", "dry"],
      ["Avocado", 1, "Stk", "veg"], ["Cherrytomaten", 250, "g", "veg"], ["Geriebener Käse", 100, "g", "fresh"],
      ["Sauerrahm", 100, "g", "fresh"], ["Limette", 1, "Stk", "veg"], ["Kreuzkümmel", 1, "TL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Reis aufsetzen, 15 Minuten.", timer: 900, items: ["Reis"] },
      { icon: "pan", text: "Bohnen und Mais mit Kreuzkümmel 5 Minuten erwärmen.", timer: 300, items: ["Bohnen", "Mais"] },
      { icon: "chop", text: "Avocado und Tomaten würfeln.", items: ["Avocado", "Tomaten"] },
      { icon: "serve", text: "Alles in Schalen. Käse, Sauerrahm und Limette drauf.", items: ["Käse", "Sauerrahm", "Limette"] }
    ]
  },
  {
    id: "polenta", name: "Cremige Polenta mit Linsen-Tomaten-Ragout", origin: "Italien", flag: "IT", time: 25,
    colors: ["#F0CF73", "#C9553F", "#8FAE7F", "#F6F1E4"],
    kid: "Polenta ist weich und gut zu löffeln. Etwas abkühlen lassen.",
    ingredients: [
      ["Instant-Polenta", 200, "g", "dry"], ["Rote Linsen", 100, "g", "dry"], ["Passierte Tomaten", 500, "g", "dry"],
      ["Karotten", 2, "Stk", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Parmesan", 40, "g", "fresh"],
      ["Gemüsebrühe (salzarm)", 800, "ml", "pantry"], ["Olivenöl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Zwiebel und Karotten fein würfeln.", items: ["Zwiebel", "Karotten"] },
      { icon: "pan", text: "In Öl 4 Minuten anschwitzen.", timer: 240, items: ["Olivenöl"] },
      { icon: "boil", text: "Linsen, Tomaten und 200 ml Wasser dazu. 15 Minuten köcheln.", timer: 900, items: ["Linsen", "Tomaten"] },
      { icon: "boil", text: "Brühe aufkochen, Polenta einrühren. 5 Minuten quellen lassen.", timer: 300, items: ["Polenta", "Brühe"] },
      { icon: "serve", text: "Parmesan in die Polenta, Ragout drüber.", items: ["Parmesan"] }
    ]
  },
  {
    id: "bacalhau", name: "Ofen-Kabeljau mit Tomaten & Kartoffeln", origin: "Portugal", flag: "PT", time: 30,
    colors: ["#F4EFE6", "#D9533F", "#E8C98A", "#8FAE7F"],
    kid: "Fisch auf Gräten prüfen und zerpflücken.",
    ingredients: [
      ["Kabeljaufilet", 400, "g", "meat"], ["Kartoffeln", 500, "g", "veg"], ["Cherrytomaten", 250, "g", "veg"],
      ["Rote Zwiebel", 1, "Stk", "veg"], ["Petersilie", 1, "Bund", "veg"], ["Zitrone", 1, "Stk", "veg"],
      ["Olivenöl", 3, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Ofen auf 210 Grad. Kartoffeln in dünne Scheiben, Zwiebel in Ringe.", items: ["Kartoffeln", "Zwiebel"] },
      { icon: "oven", text: "Mit Öl in eine Form, 12 Minuten backen.", timer: 720, items: ["Olivenöl"] },
      { icon: "mix", text: "Fisch und Tomaten drauflegen, Zitrone drüber.", items: ["Kabeljau", "Tomaten", "Zitrone"] },
      { icon: "oven", text: "Noch 14 Minuten backen.", timer: 840, items: [] },
      { icon: "serve", text: "Mit Petersilie bestreuen.", items: ["Petersilie"] }
    ]
  },
  {
    id: "padthai", name: "Milder Pad Thai mit Tofu", origin: "Thailand", flag: "TH", time: 25,
    colors: ["#E8C98A", "#E58B5A", "#86AC74", "#F5F0E4"],
    kid: "Nudeln kurz schneiden. Erdnüsse nur gehackt und ohne Allergie.",
    ingredients: [
      ["Reisbandnudeln", 250, "g", "dry"], ["Tofu natur", 200, "g", "fresh"], ["Eier", 2, "Stk", "fresh"],
      ["Karotten", 2, "Stk", "veg"], ["Sojasprossen", 150, "g", "veg"], ["Frühlingszwiebeln", 2, "Stk", "veg"],
      ["Limette", 1, "Stk", "veg"], ["Erdnüsse ungesalzen", 40, "g", "dry"], ["Sojasauce (salzreduziert)", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Nudeln mit heißem Wasser übergießen, 8 Minuten ziehen lassen.", timer: 480, items: ["Reisnudeln"] },
      { icon: "pan", text: "Tofu würfeln und 6 Minuten knusprig braten.", timer: 360, items: ["Tofu"] },
      { icon: "pan", text: "Karotten-Streifen dazu, Eier hinein und verrühren.", items: ["Karotten", "Eier"] },
      { icon: "mix", text: "Nudeln, Sprossen, Soja und Limette untermischen.", items: ["Sprossen", "Sojasauce", "Limette"] },
      { icon: "serve", text: "Gehackte Erdnüsse und Lauchzwiebel drüber.", items: ["Erdnüsse"] }
    ]
  },
  {
    id: "palatschinken", name: "Topfen-Palatschinken mit Beeren", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#F2D9A0", "#B5475A", "#F6F1E6", "#7E9E6E"],
    kid: "Aufrollen und in Stücke schneiden. Beeren halbieren.",
    ingredients: [
      ["Mehl", 200, "g", "pantry"], ["Eier", 3, "Stk", "fresh"], ["Milch", 400, "ml", "fresh"],
      ["Topfen (Quark)", 250, "g", "fresh"], ["Beeren (TK)", 300, "g", "frozen"], ["Banane", 1, "Stk", "veg"],
      ["Butter", 20, "g", "pantry"]
    ],
    steps: [
      { icon: "mix", text: "Mehl, Eier und Milch zu dünnem Teig verrühren.", items: ["Mehl", "Eier", "Milch"] },
      { icon: "pan", text: "In Butter dünne Palatschinken backen, je Seite 1 Minute.", timer: 600, items: ["Butter"] },
      { icon: "mix", text: "Topfen mit zerdrückter Banane verrühren.", items: ["Topfen", "Banane"] },
      { icon: "pan", text: "Beeren kurz in einem Topf erwärmen.", timer: 180, items: ["Beeren"] },
      { icon: "serve", text: "Palatschinken füllen, rollen, Beeren drüber.", items: [] }
    ]
  },
{
    id: "paprikahendl", name: "Paprikahendl mit Nockerl", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#C8743F", "#F3E6D3", "#8C5A3C", "#E9D2B4"],
    kid: "Nur edelsüßes Paprikapulver verwenden, das ist nicht scharf. Hendl klein schneiden.",
    ingredients: [
      ["Hendlbrust oder Hendlkeulen ohne Knochen", 500, "g", "meat"], ["Zwiebel", 2, "Stk", "veg"], ["Sauerrahm", 250, "g", "fresh"],
      ["Schlagobers", 100, "ml", "fresh"], ["Frische Nockerl oder Spätzle", 500, "g", "fresh"], ["Paprikapulver edelsüß", 2, "EL", "pantry"],
      ["Mehl", 1, "EL", "pantry"], ["Butter", 20, "g", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Zwiebeln fein hacken, Hendl in Stücke schneiden.", items: ["Zwiebel", "Hendl"] },
      { icon: "pan", text: "Zwiebeln in Butter 5 Minuten goldig rösten.", timer: 300, items: ["Butter"] },
      { icon: "pan", text: "Hendl dazu, kurz anbraten. Paprikapulver drüber und gleich mit 300 ml Wasser ablöschen.", items: ["Paprikapulver"] },
      { icon: "boil", text: "Zugedeckt 15 Minuten leise köcheln.", timer: 900, items: [] },
      { icon: "mix", text: "Sauerrahm mit Mehl und Obers glatt rühren, einrühren, kurz aufkochen.", items: ["Sauerrahm", "Obers", "Mehl"] },
      { icon: "serve", text: "Nockerl in Butter schwenken und mit dem Hendl servieren.", items: ["Nockerl"] }
    ]
  },
  {
    id: "faschiertelaibchen", name: "Faschierte Laibchen mit Erdäpfelpüree", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#8C5A3C", "#F3E9D8", "#B9A27E", "#E7D3B8"],
    kid: "Laibchen klein formen. Gurkensalat ohne Essig für die Kleinen.",
    ingredients: [
      ["Faschiertes gemischt", 500, "g", "meat"], ["Semmel vom Vortag", 1, "Stk", "bread"], ["Eier", 1, "Stk", "fresh"],
      ["Zwiebel", 1, "Stk", "veg"], ["Petersilie", 1, "Bund", "veg"], ["Erdäpfel mehlig", 800, "g", "veg"],
      ["Milch", 200, "ml", "fresh"], ["Gurke", 1, "Stk", "veg"], ["Sauerrahm", 100, "g", "fresh"],
      ["Senf", 1, "TL", "pantry"], ["Butter", 30, "g", "pantry"], ["Öl", 3, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Erdäpfel schälen, würfeln und 15 Minuten kochen.", timer: 900, items: ["Erdäpfel"] },
      { icon: "mix", text: "Semmel einweichen, ausdrücken. Mit Faschiertem, Ei, Zwiebel, Petersilie und Senf verkneten.", items: ["Faschiertes", "Semmel", "Ei"] },
      { icon: "pan", text: "Laibchen formen, je Seite 5 Minuten braten.", timer: 600, items: ["Öl"] },
      { icon: "mix", text: "Erdäpfel mit warmer Milch und Butter stampfen.", items: ["Milch", "Butter"] },
      { icon: "serve", text: "Gurke hobeln, mit Sauerrahm mischen. Alles anrichten.", items: ["Gurke", "Sauerrahm"] }
    ]
  },
  {
    id: "faschiertebaellchen", name: "Faschierte Bällchen in Tomatensauce", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#B5482F", "#8C5A3C", "#F3E6D3", "#E8D2B0"],
    kid: "Bällchen halbieren. Die Sauce ist mild und süßlich.",
    ingredients: [
      ["Faschiertes gemischt", 400, "g", "meat"], ["Eier", 1, "Stk", "fresh"], ["Semmelbrösel", 3, "EL", "pantry"],
      ["Passierte Tomaten", 700, "g", "dry"], ["Zwiebel", 1, "Stk", "veg"], ["Spiralnudeln", 300, "g", "dry"],
      ["Parmesan", 40, "g", "fresh"], ["Basilikum", 1, "Topf", "veg"]
    ],
    steps: [
      { icon: "mix", text: "Faschiertes mit Ei und Bröseln mischen, kleine Bällchen formen.", items: ["Faschiertes", "Ei", "Brösel"] },
      { icon: "pan", text: "Zwiebel hacken und in einem breiten Topf 3 Minuten anschwitzen.", timer: 180, items: ["Zwiebel"] },
      { icon: "boil", text: "Tomaten dazu, Bällchen hineinlegen. Zugedeckt 15 Minuten ziehen lassen.", timer: 900, items: ["Tomaten"] },
      { icon: "boil", text: "Parallel die Nudeln kochen.", timer: 600, items: ["Nudeln"] },
      { icon: "serve", text: "Mit Basilikum und Parmesan servieren.", items: ["Basilikum", "Parmesan"] }
    ]
  },
  {
    id: "faschierterbraten", name: "Faschierter Braten mit Erdäpfelpüree", origin: "Österreich", flag: "AT", time: 20, wait: 40,
    colors: ["#7A4E33", "#F3E9D8", "#9FB07E", "#D9BC94"],
    kid: "In dünne Scheiben schneiden. Reste schmecken am nächsten Tag kalt aufs Brot.",
    ingredients: [
      ["Faschiertes gemischt", 700, "g", "meat"], ["Semmel vom Vortag", 2, "Stk", "bread"], ["Eier", 2, "Stk", "fresh"],
      ["Zwiebel", 1, "Stk", "veg"], ["Karotten", 2, "Stk", "veg"], ["Erdäpfel mehlig", 800, "g", "veg"],
      ["Milch", 250, "ml", "fresh"], ["Senf", 1, "TL", "pantry"], ["Majoran", 1, "TL", "pantry"], ["Butter", 30, "g", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Ofen auf 180 Grad. Semmeln einweichen, Zwiebel und Karotte fein reiben.", items: ["Semmel", "Zwiebel", "Karotten"] },
      { icon: "mix", text: "Alles mit Faschiertem, Eiern, Senf und Majoran verkneten. Zu einem Laib formen.", items: ["Faschiertes", "Eier", "Majoran"] },
      { icon: "oven", text: "In einer Form 40 Minuten backen. Ab und zu mit etwas Wasser begießen.", timer: 2400, items: [] },
      { icon: "boil", text: "In der Zwischenzeit Erdäpfel kochen, mit Milch und Butter zu Püree stampfen.", timer: 900, items: ["Erdäpfel", "Milch"] },
      { icon: "serve", text: "Braten in Scheiben schneiden, mit Püree und Bratensaft servieren.", items: [] }
    ]
  },
  {
    id: "onepotbolo", name: "One-Pot-Pasta Bolognese", origin: "Italien", flag: "IT", time: 25,
    colors: ["#A8442E", "#8C5A3C", "#F3E6D3", "#E3C9A5"],
    kid: "Ein Topf, kein Abseihen. Fürs Kind mit wenig Parmesan.",
    ingredients: [
      ["Faschiertes Rind", 400, "g", "meat"], ["Penne", 350, "g", "dry"], ["Passierte Tomaten", 500, "g", "dry"],
      ["Karotten", 2, "Stk", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Parmesan", 40, "g", "fresh"], ["Olivenöl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Zwiebel und Karotten fein reiben.", items: ["Zwiebel", "Karotten"] },
      { icon: "pan", text: "Faschiertes im großen Topf 5 Minuten krümelig braten, Gemüse dazu.", timer: 300, items: ["Faschiertes"] },
      { icon: "boil", text: "Tomaten, Penne und 700 ml Wasser dazu. 12 Minuten köcheln, oft umrühren.", timer: 720, items: ["Penne", "Tomaten"] },
      { icon: "serve", text: "Wenn die Nudeln weich sind: Parmesan drüber, fertig.", items: ["Parmesan"] }
    ]
  },
  {
    id: "onepotpesto", name: "One-Pot-Pesto-Pasta mit Brokkoli", origin: "Italien", flag: "IT", time: 15,
    colors: ["#6F8F4E", "#F3E9D8", "#C7A46B", "#E6D6B8"],
    kid: "Pesto enthält oft Nüsse. Nur geben, wenn keine Allergie bekannt ist.",
    ingredients: [
      ["Spaghetti oder Trofie", 350, "g", "dry"], ["Brokkoli", 1, "Stk", "veg"], ["Basilikum-Pesto", 1, "Glas", "dry"],
      ["Cherrytomaten", 250, "g", "veg"], ["Mini-Mozzarella", 125, "g", "fresh"], ["Parmesan", 30, "g", "fresh"]
    ],
    steps: [
      { icon: "boil", text: "Nudeln im großen Topf kochen. Die letzten 4 Minuten Brokkoli-Röschen dazu.", timer: 600, items: ["Nudeln", "Brokkoli"] },
      { icon: "mix", text: "Eine Tasse Nudelwasser aufheben, dann abseihen.", items: [] },
      { icon: "mix", text: "Zurück in den Topf, Pesto und etwas Nudelwasser unterrühren.", items: ["Pesto"] },
      { icon: "serve", text: "Tomaten und Mozzarella vierteln, drüber. Parmesan drauf.", items: ["Tomaten", "Mozzarella", "Parmesan"] }
    ]
  },
  {
    id: "onepotrahm", name: "One-Pot Schinken-Erbsen-Rahmnudeln", origin: "Österreich", flag: "AT", time: 20,
    colors: ["#E9C98E", "#8DAA6A", "#D99C8A", "#F4ECDF"],
    kid: "Kinderliebling. Schinken klein würfeln.",
    ingredients: [
      ["Hörnchen oder Farfalle", 350, "g", "dry"], ["Beinschinken", 150, "g", "meat"], ["Erbsen", 200, "g", "frozen"],
      ["Schlagobers", 150, "ml", "fresh"], ["Parmesan", 40, "g", "fresh"], ["Gemüsebrühe (salzarm)", 800, "ml", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Schinken klein würfeln.", items: ["Schinken"] },
      { icon: "boil", text: "Nudeln mit Brühe im Topf 8 Minuten köcheln, oft umrühren.", timer: 480, items: ["Nudeln", "Brühe"] },
      { icon: "boil", text: "Erbsen, Schinken und Obers dazu, noch 3 Minuten.", timer: 180, items: ["Erbsen", "Obers"] },
      { icon: "serve", text: "Parmesan einrühren, fertig.", items: ["Parmesan"] }
    ]
  },
  {
    id: "onepotlachs", name: "One-Pot Lachs-Spinat-Pasta", origin: "Schweden", flag: "SE", time: 20,
    colors: ["#E9967A", "#5F7F4A", "#F4EDE0", "#D7C2A0"],
    kid: "Lachs zerpflücken und auf Gräten prüfen.",
    ingredients: [
      ["Bandnudeln", 350, "g", "dry"], ["Lachsfilet ohne Haut", 300, "g", "meat"], ["Blattspinat (TK)", 300, "g", "frozen"],
      ["Frischkäse", 150, "g", "fresh"], ["Zitrone", 1, "Stk", "veg"], ["Gemüsebrühe (salzarm)", 900, "ml", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Nudeln mit Brühe und Spinat in einen Topf. 8 Minuten köcheln, oft umrühren.", timer: 480, items: ["Nudeln", "Spinat", "Brühe"] },
      { icon: "chop", text: "Lachs in Würfel schneiden.", items: ["Lachs"] },
      { icon: "boil", text: "Lachs und Frischkäse dazu, 4 Minuten ziehen lassen.", timer: 240, items: ["Frischkäse"] },
      { icon: "serve", text: "Mit Zitronenschale und etwas Saft abschmecken.", items: ["Zitrone"] }
    ]
  },
  {
    id: "kartoffelauflauf", name: "Erdäpfel-Brokkoli-Auflauf", origin: "Österreich", flag: "AT", time: 15, wait: 35,
    colors: ["#E2B866", "#6F8F4E", "#F3E6D3", "#C69A6A"],
    kid: "Weich und mild. Etwas abkühlen lassen, innen sehr heiß.",
    ingredients: [
      ["Erdäpfel festkochend", 800, "g", "veg"], ["Brokkoli", 1, "Stk", "veg"], ["Beinschinken", 150, "g", "meat"],
      ["Schlagobers", 200, "ml", "fresh"], ["Milch", 200, "ml", "fresh"], ["Geriebener Bergkäse", 120, "g", "fresh"],
      ["Eier", 2, "Stk", "fresh"], ["Muskatnuss", 1, "Prise", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Ofen auf 200 Grad. Erdäpfel hauchdünn hobeln, Brokkoli in kleine Röschen.", items: ["Erdäpfel", "Brokkoli"] },
      { icon: "mix", text: "Obers, Milch, Eier und Muskat verquirlen.", items: ["Obers", "Milch", "Eier"] },
      { icon: "mix", text: "Erdäpfel, Brokkoli und Schinken in eine Form schichten, Guss drüber, Käse drauf.", items: ["Schinken", "Käse"] },
      { icon: "oven", text: "35 Minuten goldbraun backen.", timer: 2100, items: [] },
      { icon: "serve", text: "5 Minuten rasten lassen, dann schneiden.", items: [] }
    ]
  },
  {
    id: "zucchiniquiche", name: "Zucchini-Faschiertes-Quiche", origin: "Frankreich", flag: "FR", time: 15, wait: 30,
    colors: ["#D9B37A", "#6F8F4E", "#8C5A3C", "#F3E9D8"],
    kid: "In kleine Stücke schneiden. Schmeckt auch lauwarm.",
    ingredients: [
      ["Mürbteig oder Blätterteig (Kühlregal)", 1, "Pck", "fresh"], ["Faschiertes Rind", 300, "g", "meat"], ["Zucchini", 2, "Stk", "veg"],
      ["Zwiebel", 1, "Stk", "veg"], ["Eier", 3, "Stk", "fresh"], ["Sauerrahm", 200, "g", "fresh"],
      ["Geriebener Käse", 100, "g", "fresh"], ["Grüner Salat", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "chop", text: "Ofen auf 190 Grad. Zucchini grob raspeln und ausdrücken, Zwiebel hacken.", items: ["Zucchini", "Zwiebel"] },
      { icon: "pan", text: "Faschiertes mit Zwiebel 6 Minuten braten.", timer: 360, items: ["Faschiertes"] },
      { icon: "mix", text: "Teig in die Form legen. Eier, Sauerrahm und Käse verrühren, mit Zucchini und Faschiertem mischen.", items: ["Teig", "Eier", "Sauerrahm"] },
      { icon: "oven", text: "Einfüllen und 30 Minuten backen.", timer: 1800, items: [] },
      { icon: "serve", text: "Mit grünem Salat servieren.", items: ["Salat"] }
    ]
  },
  {
    id: "pikantepalatschinken", name: "Pikante Palatschinken mit Rahmsauce", origin: "Österreich", flag: "AT", time: 25, wait: 15,
    colors: ["#E8C48A", "#F4ECDF", "#7F9E5E", "#D99C8A"],
    kid: "In Scheiben schneiden. Die Rahmsauce ist mild.",
    ingredients: [
      ["Mehl", 200, "g", "pantry"], ["Eier", 3, "Stk", "fresh"], ["Milch", 400, "ml", "fresh"],
      ["Beinschinken", 200, "g", "meat"], ["Blattspinat (TK)", 300, "g", "frozen"], ["Geriebener Käse", 150, "g", "fresh"],
      ["Sauerrahm", 250, "g", "fresh"], ["Schlagobers", 100, "ml", "fresh"], ["Butter", 20, "g", "pantry"]
    ],
    steps: [
      { icon: "mix", text: "Ofen auf 200 Grad. Mehl, Eier und Milch zu dünnem Teig verrühren.", items: ["Mehl", "Eier", "Milch"] },
      { icon: "pan", text: "In Butter dünne Palatschinken backen.", timer: 600, items: ["Butter"] },
      { icon: "mix", text: "Spinat auftauen und ausdrücken. Palatschinken mit Schinken, Spinat und etwas Käse füllen und rollen.", items: ["Schinken", "Spinat", "Käse"] },
      { icon: "mix", text: "In eine Form legen. Sauerrahm mit Obers verrühren, drübergießen, Rest-Käse drauf.", items: ["Sauerrahm", "Obers"] },
      { icon: "oven", text: "15 Minuten überbacken.", timer: 900, items: [] }
    ]
  },
  {
    id: "wuerstel", name: "Würstel mit Dillrahmsauce & Erdäpfeln", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#B86A4A", "#F4ECDF", "#7F9E5E", "#E2C9A0"],
    kid: "Würstel immer der Länge nach vierteln (Verschluckgefahr). Würstel sind salzig, Sauce nicht nachsalzen.",
    ingredients: [
      ["Frankfurter oder Wiener Würstel", 6, "Stk", "meat"], ["Erdäpfel festkochend", 700, "g", "veg"], ["Dill", 1, "Bund", "veg"],
      ["Sauerrahm", 250, "g", "fresh"], ["Schlagobers", 100, "ml", "fresh"], ["Gemüsebrühe (salzarm)", 200, "ml", "pantry"],
      ["Mehl", 1, "EL", "pantry"], ["Butter", 20, "g", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Erdäpfel würfeln und 15 Minuten kochen.", timer: 900, items: ["Erdäpfel"] },
      { icon: "pan", text: "Mehl in Butter kurz anschwitzen, mit Brühe und Obers aufgießen, 3 Minuten köcheln.", timer: 180, items: ["Butter", "Mehl", "Obers"] },
      { icon: "mix", text: "Sauerrahm und viel gehackten Dill einrühren.", items: ["Sauerrahm", "Dill"] },
      { icon: "boil", text: "Würstel in der Sauce 5 Minuten heiß werden lassen (nicht kochen).", timer: 300, items: ["Würstel"] },
      { icon: "serve", text: "Mit Erdäpfeln servieren. Fürs Kind Würstel längs vierteln.", items: [] }
    ]
  },
  {
    id: "kartoffelgulasch", name: "Erdäpfelgulasch mit Würstel", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#B5552F", "#E2B866", "#8C5A3C", "#F3E6D3"],
    kid: "Würstel längs vierteln. Nur edelsüßes Paprikapulver, nicht scharf.",
    ingredients: [
      ["Erdäpfel speckig", 900, "g", "veg"], ["Zwiebel", 2, "Stk", "veg"], ["Frankfurter Würstel", 4, "Stk", "meat"],
      ["Tomatenmark", 1, "EL", "dry"], ["Paprikapulver edelsüß", 2, "EL", "pantry"], ["Majoran", 1, "TL", "pantry"],
      ["Kümmel gemahlen", 0.5, "TL", "pantry"], ["Schwarzbrot", 1, "Stk", "bread"], ["Öl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Zwiebeln fein hacken, Erdäpfel in Würfel.", items: ["Zwiebel", "Erdäpfel"] },
      { icon: "pan", text: "Zwiebeln in Öl 6 Minuten goldbraun rösten.", timer: 360, items: ["Öl"] },
      { icon: "pan", text: "Tomatenmark und Paprika kurz mitrühren, sofort mit 700 ml Wasser aufgießen.", items: ["Tomatenmark", "Paprikapulver"] },
      { icon: "boil", text: "Erdäpfel, Majoran und Kümmel dazu. 18 Minuten köcheln, bis es sämig wird.", timer: 1080, items: ["Majoran", "Kümmel"] },
      { icon: "serve", text: "Würstel in Scheiben 3 Minuten mitziehen lassen. Mit Brot servieren.", items: ["Würstel", "Brot"] }
    ]
  },
  {
    id: "tantanmen", name: "Tantanmen-Nudeln mit Faschiertem", origin: "Japan", flag: "JP", time: 20,
    colors: ["#C8743F", "#F3E6D3", "#6F8F4E", "#8C5A3C"],
    kid: "Ohne Chili fürs Kind, Nudeln mit der Schere kürzen. Chiliöl nur bei den Großen.",
    ingredients: [
      ["Ramen-Nudeln", 3, "Pck", "dry"], ["Faschiertes Schwein oder Rind", 300, "g", "meat"], ["Tahin (Sesampaste)", 3, "EL", "dry"],
      ["Pak Choi", 2, "Stk", "veg"], ["Frühlingszwiebeln", 2, "Stk", "veg"], ["Knoblauch", 1, "Zehe", "veg"],
      ["Ingwer", 1, "Stk", "veg"], ["Sojasauce (salzreduziert)", 2, "EL", "pantry"], ["Chiliöl (nur Erwachsene)", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Knoblauch und Ingwer hacken, Pak Choi halbieren, Lauchzwiebel in Ringe.", items: ["Knoblauch", "Ingwer", "Pak Choi"] },
      { icon: "pan", text: "Faschiertes mit Knoblauch und Ingwer 6 Minuten knusprig braten, 1 EL Soja dazu.", timer: 360, items: ["Faschiertes", "Sojasauce"] },
      { icon: "boil", text: "Nudeln und Pak Choi 3 Minuten kochen. 200 ml Kochwasser aufheben.", timer: 180, items: ["Ramen-Nudeln"] },
      { icon: "mix", text: "Tahin, restliche Soja und das Kochwasser zu cremiger Sauce verrühren.", items: ["Tahin"] },
      { icon: "serve", text: "Nudeln in die Sauce, Faschiertes und Lauchzwiebel drauf. Chiliöl für die Großen.", items: ["Chiliöl"] }
    ]
  },
  {
    id: "kasnocken", name: "Kasnocken mit Röstzwiebeln", origin: "Österreich", flag: "AT", time: 20,
    colors: ["#E8C27A", "#A0703F", "#7F9E5E", "#F4ECDF"],
    kid: "Käse ist salzig: fürs Kind eine kleinere Portion und viel Salat dazu.",
    ingredients: [
      ["Frische Spätzle oder Nockerl", 600, "g", "fresh"], ["Geriebener Bergkäse", 150, "g", "fresh"], ["Zwiebel", 2, "Stk", "veg"],
      ["Schnittlauch", 1, "Bund", "veg"], ["Grüner Salat", 1, "Stk", "veg"], ["Butter", 30, "g", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Zwiebeln in feine Ringe schneiden.", items: ["Zwiebel"] },
      { icon: "pan", text: "Zwiebeln in Butter 10 Minuten langsam goldbraun rösten, rausnehmen.", timer: 600, items: ["Butter"] },
      { icon: "pan", text: "Nockerl in der Pfanne 4 Minuten erhitzen, Käse drüber und schmelzen lassen.", timer: 240, items: ["Nockerl", "Käse"] },
      { icon: "serve", text: "Röstzwiebeln und Schnittlauch drauf. Salat dazu.", items: ["Schnittlauch", "Salat"] }
    ]
  },
  {
    id: "grenadiermarsch", name: "Grenadiermarsch", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#E2B866", "#B86A4A", "#F3E6D3", "#7F9E5E"],
    kid: "Klassisches Resteessen, das Kinder lieben. Mit Gurkensalat.",
    ingredients: [
      ["Erdäpfel festkochend", 500, "g", "veg"], ["Fleckerl oder kurze Nudeln", 250, "g", "dry"], ["Beinschinken", 150, "g", "meat"],
      ["Zwiebel", 1, "Stk", "veg"], ["Eier", 2, "Stk", "fresh"], ["Gurke", 1, "Stk", "veg"], ["Majoran", 1, "TL", "pantry"],
      ["Öl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Erdäpfel würfeln und 12 Minuten kochen. Nudeln parallel kochen.", timer: 720, items: ["Erdäpfel", "Nudeln"] },
      { icon: "pan", text: "Zwiebel und Schinken in Öl 4 Minuten rösten.", timer: 240, items: ["Zwiebel", "Schinken"] },
      { icon: "pan", text: "Erdäpfel und Nudeln dazu, 5 Minuten knusprig braten, Majoran drüber.", timer: 300, items: ["Majoran"] },
      { icon: "pan", text: "Eier verquirlen, drübergießen und durchstocken lassen.", items: ["Eier"] },
      { icon: "serve", text: "Mit Gurkensalat servieren.", items: ["Gurke"] }
    ]
  },
  {
    id: "schinkenfleckerl", name: "Überbackene Schinkenfleckerl", origin: "Österreich", flag: "AT", time: 15, wait: 20,
    colors: ["#E9C98E", "#D99C8A", "#F4ECDF", "#7F9E5E"],
    kid: "Ein Wiener Kinderklassiker. Mit grünem Salat.",
    ingredients: [
      ["Fleckerl", 300, "g", "dry"], ["Beinschinken", 200, "g", "meat"], ["Sauerrahm", 250, "g", "fresh"],
      ["Eier", 2, "Stk", "fresh"], ["Geriebener Käse", 80, "g", "fresh"], ["Grüner Salat", 1, "Stk", "veg"], ["Butter", 20, "g", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Ofen auf 200 Grad. Fleckerl kochen und abseihen.", timer: 600, items: ["Fleckerl"] },
      { icon: "chop", text: "Schinken klein würfeln.", items: ["Schinken"] },
      { icon: "mix", text: "Sauerrahm mit Eiern verrühren, mit Fleckerl und Schinken mischen.", items: ["Sauerrahm", "Eier"] },
      { icon: "oven", text: "In eine gebutterte Form, Käse drüber, 20 Minuten backen.", timer: 1200, items: ["Käse", "Butter"] },
      { icon: "serve", text: "Mit grünem Salat servieren.", items: ["Salat"] }
    ]
  },
  {
    id: "hendlstreifen", name: "Knusprige Hendlstreifen mit Erdäpfelsalat", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#D9A35E", "#F3E6D3", "#7F9E5E", "#C69A6A"],
    kid: "Panierte Streifen zum Selberhalten. Erdäpfelsalat mild abmachen.",
    ingredients: [
      ["Hendlbrust", 500, "g", "meat"], ["Semmelbrösel", 100, "g", "pantry"], ["Eier", 2, "Stk", "fresh"],
      ["Erdäpfel speckig", 700, "g", "veg"], ["Rote Zwiebel", 1, "Stk", "veg"], ["Vogerlsalat", 1, "Pck", "veg"],
      ["Zitrone", 1, "Stk", "veg"], ["Gemüsebrühe (salzarm)", 150, "ml", "pantry"], ["Mehl", 3, "EL", "pantry"], ["Öl", 6, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Erdäpfel in der Schale 18 Minuten kochen.", timer: 1080, items: ["Erdäpfel"] },
      { icon: "chop", text: "Hendl in Streifen schneiden. In Mehl, Ei und Bröseln wenden.", items: ["Hendl", "Mehl", "Eier", "Brösel"] },
      { icon: "pan", text: "In Öl je Seite 3 Minuten goldbraun braten.", timer: 360, items: ["Öl"] },
      { icon: "mix", text: "Erdäpfel schälen, in Scheiben, mit warmer Brühe und feiner Zwiebel marinieren.", items: ["Brühe", "Zwiebel"] },
      { icon: "serve", text: "Vogerlsalat unterheben, mit Zitronenspalten servieren.", items: ["Vogerlsalat", "Zitrone"] }
    ]
  },
  {
    id: "griessschmarrn", name: "Grießschmarrn mit Apfelkompott", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#EBCB8B", "#C98B5E", "#F4ECDF", "#B5C99A"],
    kid: "Ohne Staubzucker. Das Kompott macht ihn süß genug.",
    ingredients: [
      ["Weizengrieß", 200, "g", "dry"], ["Milch", 500, "ml", "fresh"], ["Eier", 2, "Stk", "fresh"],
      ["Äpfel", 4, "Stk", "veg"], ["Zimt", 1, "TL", "pantry"], ["Butter", 40, "g", "pantry"], ["Rosinen", 30, "g", "dry"]
    ],
    steps: [
      { icon: "boil", text: "Milch aufkochen, Grieß einrühren, 3 Minuten dick werden lassen. Abkühlen lassen.", timer: 180, items: ["Milch", "Grieß"] },
      { icon: "chop", text: "Äpfel schälen und würfeln.", items: ["Äpfel"] },
      { icon: "boil", text: "Mit wenig Wasser und Zimt 8 Minuten weich dünsten.", timer: 480, items: ["Zimt"] },
      { icon: "mix", text: "Eier und Rosinen unter den Grieß rühren.", items: ["Eier", "Rosinen"] },
      { icon: "pan", text: "In Butter 10 Minuten rösten und mit zwei Gabeln zerreißen.", timer: 600, items: ["Butter"] },
      { icon: "serve", text: "Mit Apfelkompott servieren.", items: [] }
    ]
  },
  {
    id: "spinatknoedel", name: "Spinatknödel mit brauner Butter", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#5F7F4A", "#E8C27A", "#F4ECDF", "#A0703F"],
    kid: "Knödel klein schneiden. Parmesan nur wenig.",
    ingredients: [
      ["Knödelbrot", 250, "g", "bread"], ["Blattspinat (TK)", 300, "g", "frozen"], ["Milch", 250, "ml", "fresh"],
      ["Eier", 2, "Stk", "fresh"], ["Zwiebel", 1, "Stk", "veg"], ["Parmesan", 50, "g", "fresh"],
      ["Grüner Salat", 1, "Stk", "veg"], ["Butter", 50, "g", "pantry"], ["Mehl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "mix", text: "Knödelbrot mit warmer Milch übergießen, 10 Minuten ziehen lassen.", timer: 600, items: ["Knödelbrot", "Milch"] },
      { icon: "pan", text: "Zwiebel hacken, in Butter anschwitzen, Spinat dazu, bis er aufgetaut ist. Gut ausdrücken.", items: ["Zwiebel", "Spinat"] },
      { icon: "mix", text: "Alles mit Eiern, Mehl und der Hälfte vom Parmesan verkneten. 8 Knödel formen.", items: ["Eier", "Mehl", "Parmesan"] },
      { icon: "boil", text: "In leicht wallendem Wasser 12 Minuten ziehen lassen.", timer: 720, items: [] },
      { icon: "serve", text: "Butter bräunen, drüber, Parmesan drauf. Salat dazu.", items: ["Butter", "Salat"] }
    ]
  },
  {
    id: "erdaepfelpuffer", name: "Erdäpfelpuffer mit Schnittlauch-Topfendip", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#D9B77A", "#F3EAD6", "#9DB07F", "#B98B5A"],
    kid: "Puffer klein schneiden und abkühlen lassen. Dip ohne Salz anrühren, nur wenig Zitrone.",
    ingredients: [
      ["Erdäpfel (mehligkochend)", 700, "g", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Eier", 2, "Stk", "fresh"],
      ["Topfen", 250, "g", "fresh"], ["Schnittlauch", 1, "Bund", "veg"], ["Gurke", 1, "Stk", "veg"],
      ["Mehl", 3, "EL", "pantry"], ["Öl", 4, "EL", "pantry"], ["Salz", 1, "Prise", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Erdäpfel schälen und fein reiben. Zwiebel reiben. Gut ausdrücken.", items: ["Erdäpfel", "Zwiebel"] },
      { icon: "mix", text: "Mit Eiern, Mehl und einer Prise Salz zu einem Teig rühren.", items: ["Eier", "Mehl", "Salz"] },
      { icon: "mix", text: "Topfen mit gehacktem Schnittlauch verrühren. Gurke in Stifte schneiden.", items: ["Topfen", "Schnittlauch", "Gurke"] },
      { icon: "pan", text: "Öl erhitzen, kleine Puffer formen und je 4 Minuten pro Seite goldbraun braten.", timer: 480, items: ["Öl"] },
      { icon: "serve", text: "Mit Dip und Gurkenstiften servieren.", items: [] }
    ]
  },
  {
    id: "hendlrahm", name: "Hendl-Rahmgeschnetzeltes mit Butternudeln", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#E8CFA0", "#F6EEDC", "#C9A374", "#A9C08F"],
    kid: "Hendl in kleine Stücke schneiden. Nudeln ohne Salzwasser-Überschuss kochen, Champignons klein hacken.",
    ingredients: [
      ["Hendlbrust", 400, "g", "meat"], ["Champignons", 200, "g", "veg"], ["Zwiebel", 1, "Stk", "veg"],
      ["Schlagobers", 200, "ml", "fresh"], ["Bandnudeln", 250, "g", "dry"], ["Petersilie", 1, "Bund", "veg"],
      ["Butter", 1, "EL", "pantry"], ["Mehl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Nudeln in Wasser kochen, wie auf der Packung steht.", timer: 600, items: ["Nudeln"] },
      { icon: "chop", text: "Hendl in dünne Streifen, Champignons in Scheiben, Zwiebel fein schneiden.", items: ["Hendlbrust", "Champignons", "Zwiebel"] },
      { icon: "pan", text: "Hendl in Butter 5 Minuten anbraten, mehlieren. Zwiebel und Pilze dazu, 4 Minuten braten.", timer: 540, items: ["Butter", "Mehl"] },
      { icon: "mix", text: "Schlagobers eingießen und 5 Minuten sanft köcheln lassen.", timer: 300, items: ["Schlagobers"] },
      { icon: "serve", text: "Nudeln abgießen, mit Petersilie über das Geschnetzelte geben.", items: ["Petersilie"] }
    ]
  },
  {
    id: "krautfleckerl", name: "Krautfleckerl mit Würfelspeck", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#D8C48A", "#EFE6CF", "#A58A5C", "#B5C28E"],
    kid: "Speck nur wenig verwenden (viel Salz) und sehr klein schneiden. Kraut weich dünsten.",
    ingredients: [
      ["Fleckerl (Nudeln)", 250, "g", "dry"], ["Weißkraut", 400, "g", "veg"], ["Zwiebel", 1, "Stk", "veg"],
      ["Speckwürfel", 60, "g", "meat"], ["Zucker", 1, "TL", "pantry"], ["Kümmel", 1, "Prise", "pantry"],
      ["Öl", 2, "EL", "pantry"], ["Schnittlauch", 1, "Bund", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Fleckerl in Wasser kochen und abgießen.", timer: 540, items: ["Fleckerl"] },
      { icon: "chop", text: "Kraut in dünne Streifen schneiden, Zwiebel fein hacken.", items: ["Weißkraut", "Zwiebel"] },
      { icon: "pan", text: "Zucker in Öl hellbraun rösten, Speck und Zwiebel dazu, dann das Kraut mit Kümmel 12 Minuten weich dünsten.", timer: 720, items: ["Zucker", "Speck", "Kümmel", "Öl"] },
      { icon: "mix", text: "Fleckerl untermischen und kurz durchrösten.", items: [] },
      { icon: "serve", text: "Mit Schnittlauch bestreut servieren.", items: ["Schnittlauch"] }
    ]
  },
  {
    id: "reisfleisch", name: "Faschiertes Reisfleisch", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#D98F5E", "#F2E2BF", "#B0653F", "#A8B87F"],
    kid: "Paprikapulver mild (edelsüß) und sparsam, keine Schärfe. Erbsen leicht zerdrücken (Verschluckgefahr).",
    ingredients: [
      ["Faschiertes (gemischt)", 400, "g", "meat"], ["Langkornreis", 200, "g", "dry"], ["Zwiebel", 1, "Stk", "veg"],
      ["Karotten", 2, "Stk", "veg"], ["Erbsen", 150, "g", "frozen"], ["Tomatenmark", 2, "EL", "pantry"],
      ["Paprikapulver edelsüß", 2, "TL", "pantry"], ["Gemüsebrühe (salzarm)", 500, "ml", "pantry"], ["Öl", 2, "EL", "pantry"], ["Parmesan", 30, "g", "fresh"]
    ],
    steps: [
      { icon: "chop", text: "Zwiebel hacken, Karotten fein würfeln.", items: ["Zwiebel", "Karotten"] },
      { icon: "pan", text: "Faschiertes in Öl krümelig anbraten, Zwiebel und Karotten 4 Minuten mitbraten.", timer: 480, items: ["Faschiertes", "Öl"] },
      { icon: "mix", text: "Tomatenmark und Paprikapulver unterrühren, Reis dazugeben.", items: ["Tomatenmark", "Paprikapulver", "Reis"] },
      { icon: "boil", text: "Brühe angießen, zugedeckt 15 Minuten bei kleiner Hitze garen. Erbsen die letzten 3 Minuten dazu.", timer: 900, items: ["Brühe", "Erbsen"] },
      { icon: "serve", text: "Mit Parmesan bestreut servieren.", items: ["Parmesan"] }
    ]
  },
  {
    id: "putenschnitzel", name: "Ofen-Putenschnitzel mit Petersil-Erdäpfeln", origin: "Österreich", flag: "AT", time: 30, wait: 15,
    colors: ["#E2B66B", "#F5ECD5", "#B07F45", "#9DB279"],
    kid: "Schnitzel in schmale Streifen schneiden. Zitrone nur zum Beträufeln für die Großen.",
    ingredients: [
      ["Putenschnitzel", 400, "g", "meat"], ["Semmelbrösel", 80, "g", "pantry"], ["Eier", 1, "Stk", "fresh"],
      ["Mehl", 3, "EL", "pantry"], ["Erdäpfel (festkochend)", 600, "g", "veg"], ["Petersilie", 1, "Bund", "veg"],
      ["Butter", 30, "g", "pantry"], ["Karotten", 2, "Stk", "veg"], ["Zitrone", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "chop", text: "Ofen auf 220 Grad. Erdäpfel schälen, vierteln und in Wasser kochen.", timer: 900, items: ["Erdäpfel"] },
      { icon: "mix", text: "Schnitzel in Mehl, verquirltem Ei und Bröseln wenden.", items: ["Putenschnitzel", "Mehl", "Eier", "Semmelbrösel"] },
      { icon: "oven", text: "Auf ein Blech mit Butterflöckchen legen, 15 Minuten backen, einmal wenden.", timer: 900, items: ["Butter"] },
      { icon: "boil", text: "Karotten in Stifte schneiden und 8 Minuten mit den Erdäpfeln mitkochen.", timer: 480, items: ["Karotten"] },
      { icon: "serve", text: "Erdäpfel mit Butter und Petersilie schwenken, mit Zitrone servieren.", items: ["Petersilie", "Zitrone"] }
    ]
  },
  {
    id: "zucchinipesto", name: "Pasta mit Zucchini-Basilikum-Pesto", origin: "Italien", flag: "IT", time: 20,
    colors: ["#B4C48B", "#EFE6CB", "#8FA66B", "#D8B98A"],
    kid: "Pesto mit Sonnenblumenkernen fein püriert, keine ganzen Nüsse oder Kerne (Verschluckgefahr). Wenig Salz.",
    ingredients: [
      ["Fusilli", 250, "g", "dry"], ["Zucchini", 2, "Stk", "veg"], ["Basilikum", 1, "Bund", "veg"],
      ["Sonnenblumenkerne", 40, "g", "pantry"], ["Parmesan", 50, "g", "fresh"], ["Frischkäse", 100, "g", "fresh"],
      ["Olivenöl", 3, "EL", "pantry"], ["Knoblauch", 1, "Zehe", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Fusilli in Wasser kochen, etwas Kochwasser aufheben.", timer: 600, items: ["Fusilli"] },
      { icon: "chop", text: "Zucchini grob raspeln, Basilikum zupfen.", items: ["Zucchini", "Basilikum"] },
      { icon: "mix", text: "Zucchini, Basilikum, Kerne, Parmesan, Knoblauch, Öl und Frischkäse fein pürieren.", items: ["Sonnenblumenkerne", "Parmesan", "Knoblauch", "Olivenöl", "Frischkäse"] },
      { icon: "serve", text: "Nudeln mit Pesto und einem Schuss Kochwasser vermengen.", items: [] }
    ]
  },
  {
    id: "bulgogi", name: "Bulgogi-Bällchen mit Reis und Gurke", origin: "Korea", flag: "KR", time: 25,
    colors: ["#B9764A", "#F3EBDD", "#8E9E6E", "#D9A877"],
    kid: "Kein Chili, Sojasauce nur wenig. Sesam mitbraten und Bällchen halbieren.",
    ingredients: [
      ["Rindfaschiertes", 400, "g", "meat"], ["Jasminreis", 250, "g", "dry"], ["Gurke", 1, "Stk", "veg"],
      ["Karotten", 2, "Stk", "veg"], ["Frühlingszwiebel", 2, "Stk", "veg"], ["Sojasauce (salzreduziert)", 2, "EL", "pantry"],
      ["Honig", 1, "EL", "pantry"], ["Sesamöl", 1, "TL", "pantry"], ["Sesam", 1, "EL", "pantry"], ["Knoblauch", 1, "Zehe", "veg"]
    ],
    steps: [
      { icon: "rice", text: "Reis nach Packung kochen.", timer: 720, items: ["Reis"] },
      { icon: "mix", text: "Faschiertes mit Sojasauce, Honig, Knoblauch, Sesamöl und gehackter Frühlingszwiebel verkneten. Kleine Bällchen formen.", items: ["Faschiertes", "Sojasauce", "Honig", "Knoblauch", "Sesamöl", "Frühlingszwiebel"] },
      { icon: "pan", text: "Bällchen in einer Pfanne 10 Minuten rundum braten.", timer: 600, items: [] },
      { icon: "chop", text: "Gurke und Karotten in dünne Stifte schneiden.", items: ["Gurke", "Karotten"] },
      { icon: "serve", text: "Auf Reis anrichten, mit Sesam bestreuen.", items: ["Sesam"] }
    ]
  },
  {
    id: "gnocchipfanne", name: "Gnocchi-Pfanne mit Zucchini und Mozzarella", origin: "Italien", flag: "IT", time: 20,
    colors: ["#E4C98F", "#F6EEDA", "#A9BC83", "#CF8E66"],
    kid: "Gnocchi und Cherrytomaten halbieren oder vierteln (Verschluckgefahr bei ganzen Tomaten).",
    ingredients: [
      ["Gnocchi", 500, "g", "fresh"], ["Zucchini", 2, "Stk", "veg"], ["Cherrytomaten", 250, "g", "veg"],
      ["Mozzarella", 125, "g", "fresh"], ["Basilikum", 1, "Topf", "veg"], ["Olivenöl", 2, "EL", "pantry"], ["Knoblauch", 1, "Zehe", "veg"]
    ],
    steps: [
      { icon: "chop", text: "Zucchini in Scheiben, Tomaten halbieren, Mozzarella zupfen.", items: ["Zucchini", "Cherrytomaten", "Mozzarella"] },
      { icon: "pan", text: "Gnocchi in Öl 6 Minuten goldbraun braten.", timer: 360, items: ["Gnocchi", "Olivenöl"] },
      { icon: "pan", text: "Zucchini und Knoblauch dazu, 5 Minuten braten. Tomaten 2 Minuten mitgaren.", timer: 420, items: ["Zucchini", "Knoblauch", "Cherrytomaten"] },
      { icon: "oven", text: "Mozzarella drauf, Deckel auflegen und 2 Minuten schmelzen lassen.", timer: 120, items: [] },
      { icon: "serve", text: "Mit Basilikum servieren.", items: ["Basilikum"] }
    ]
  },
  {
    id: "minitacos", name: "Mini-Tacos mit Hendl und Avocado", origin: "Mexiko", flag: "MX", time: 25,
    colors: ["#D8A869", "#F3E8CC", "#8FA86B", "#C0724A"],
    kid: "Ohne Chili füllen, Mais abseihen und leicht zerdrücken. Taco als Fingerfood in Streifen schneiden.",
    ingredients: [
      ["Hendlbrust", 400, "g", "meat"], ["Weizentortillas (klein)", 8, "Stk", "bread"], ["Avocado", 2, "Stk", "veg"],
      ["Mais (Dose)", 150, "g", "dry"], ["Tomaten", 2, "Stk", "veg"], ["Naturjoghurt", 100, "g", "fresh"],
      ["Paprikapulver edelsüß", 1, "TL", "pantry"], ["Kreuzkümmel", 1, "TL", "pantry"], ["Limette", 1, "Stk", "veg"], ["Öl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Hendl in schmale Streifen schneiden, mit Paprikapulver und Kreuzkümmel mischen.", items: ["Hendlbrust", "Paprikapulver", "Kreuzkümmel"] },
      { icon: "pan", text: "In Öl 8 Minuten durchbraten, Mais die letzten 2 Minuten dazu.", timer: 480, items: ["Öl", "Mais"] },
      { icon: "mix", text: "Avocado mit Limettensaft zerdrücken, Tomaten würfeln.", items: ["Avocado", "Limette", "Tomaten"] },
      { icon: "pan", text: "Tortillas kurz in der trockenen Pfanne erwärmen.", items: ["Tortillas"] },
      { icon: "serve", text: "Füllung, Avocado und Joghurt auf den Tortillas verteilen.", items: ["Joghurt"] }
    ]
  },
  {
    id: "butterchicken", name: "Mildes Butter-Chicken mit Basmatireis", origin: "Indien", flag: "IN", time: 30,
    colors: ["#D98E5A", "#F4E4C4", "#B8663E", "#A9BA86"],
    kid: "Ohne Chili kochen, nur mild würzen. Hendlstücke klein schneiden, Reis leicht anfeuchten.",
    ingredients: [
      ["Hendlbrust", 450, "g", "meat"], ["Basmatireis", 250, "g", "dry"], ["Passierte Tomaten", 400, "g", "dry"],
      ["Schlagobers", 150, "ml", "fresh"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 1, "Zehe", "veg"],
      ["Garam Masala", 2, "TL", "pantry"], ["Butter", 1, "EL", "pantry"], ["Naturjoghurt", 100, "g", "fresh"], ["Koriander", 1, "Bund", "veg"]
    ],
    steps: [
      { icon: "rice", text: "Reis nach Packung kochen.", timer: 780, items: ["Basmatireis"] },
      { icon: "chop", text: "Hendl würfeln und mit Joghurt und 1 TL Garam Masala mischen. Zwiebel und Knoblauch hacken.", items: ["Hendlbrust", "Joghurt", "Garam Masala", "Zwiebel", "Knoblauch"] },
      { icon: "pan", text: "Zwiebel in Butter 4 Minuten anschwitzen, Hendl 6 Minuten mitbraten.", timer: 600, items: ["Butter"] },
      { icon: "boil", text: "Tomaten und restliches Garam Masala dazu, 10 Minuten köcheln. Schlagobers einrühren.", timer: 600, items: ["Passierte Tomaten", "Schlagobers"] },
      { icon: "serve", text: "Mit Reis und Koriander servieren.", items: ["Koriander"] }
    ]
  },
  {
    id: "misoahornhendl", name: "Miso-Ahorn-Hendl vom Blech mit Erdäpfeln", origin: "USA", flag: "US", time: 15, wait: 40,
    colors: ["#C8743F", "#F4ECDF", "#E9C98E", "#8FAE7F"], kid: "",
    source: { name: "Carolina Gelen", url: "https://www.instagram.com/carolinagelen/", instagram: "https://www.instagram.com/carolinagelen/", handle: "@carolinagelen" },
    ingredients: [
      ["Hendl-Oberkeulen ohne Knochen", 600, "g", "meat"], ["Erdäpfel festkochend", 700, "g", "veg"], ["Zwiebeln", 2, "Stk", "veg"],
      ["Knoblauch", 2, "Zehe", "veg"], ["Frühlingszwiebeln", 2, "Stk", "veg"], ["Helle Misopaste", 2, "EL", "fresh"],
      ["Ahornsirup", 3, "EL", "pantry"], ["Sojasauce (salzreduziert)", 1, "EL", "pantry"], ["Olivenöl", 3, "EL", "pantry"], ["Sesam", 1, "TL", "pantry"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 220 Grad Ober-/Unterhitze vor. Lege ein großes Backblech mit Backpapier aus." },
      { icon: "mix", text: "Rühre in einer großen Schüssel {Helle Misopaste}, {Ahornsirup}, {Sojasauce (salzreduziert)} und {Olivenöl} glatt. Presse {Knoblauch} mit der Knoblauchpresse dazu und rühre um. Das ist die Miso-Ahorn-Sauce." },
      { icon: "chop", text: "Wasche {Erdäpfel festkochend} gründlich, schälen musst du sie nicht. Schneide sie in etwa 2 cm große Stücke. Schäle {Zwiebeln} und schneide sie in dicke Spalten (jede Zwiebel in 8 Teile)." },
      { icon: "mix", text: "Gib Erdäpfel und Zwiebeln in die Schüssel und mische sie mit gut zwei Dritteln der Sauce, bis alles glänzt. Verteile sie in einer Lage auf dem Blech." },
      { icon: "mix", text: "Tupfe {Hendl-Oberkeulen ohne Knochen} mit Küchenpapier trocken. Wende sie in der restlichen Sauce in der Schüssel und lege sie flach auf die Erdäpfel." },
      { icon: "oven", text: "Schiebe das Blech auf die mittlere Schiene und backe alles 35 bis 40 Minuten, bis die Erdäpfel weich und an den Rändern dunkelbraun und klebrig sind und das Hendl innen nicht mehr rosa ist.", timer: 2400 },
      { icon: "chop", text: "Schneide in der Zwischenzeit {Frühlingszwiebeln} in feine Ringe." },
      { icon: "serve", text: "Verteile Hendl und Erdäpfel auf Teller oder Schüsseln. Streue die Frühlingszwiebeln und {Sesam} darüber." }
    ]
  },
  {
    id: "groestl", name: "Tiroler Gröstl mit Spiegelei", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#C69A6A", "#F4ECDF", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Speckige Erdäpfel", 700, "g", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Selchfleisch oder Kochschinken", 200, "g", "meat"], ["Eier", 3, "Stk", "fresh"], ["Butterschmalz", 2, "EL", "pantry"], ["Kümmel", 0.5, "TL", "pantry"], ["Petersilie", 0.5, "Bund", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Wasche {Speckige Erdäpfel} und koche sie mit Schale in einem Topf mit Salzwasser 20 Minuten, bis du sie mit einem Messer leicht anstechen kannst. Abgießen und kurz ausdampfen lassen.", timer: 1200 },
      { icon: "chop", text: "Schäle die Erdäpfel, solange sie noch warm sind, und schneide sie in 5 mm dicke Scheiben. Schäle {Zwiebel} und schneide sie in feine Streifen. Schneide {Selchfleisch oder Kochschinken} in kleine Würfel von etwa 1 cm." },
      { icon: "pan", text: "Erhitze {Butterschmalz} in einer großen Pfanne auf mittlerer bis starker Hitze. Brate die Erdäpfel 8 Minuten, ohne viel zu rühren, bis sie unten goldbraun und knusprig sind. Dann wenden.", timer: 480 },
      { icon: "pan", text: "Gib Zwiebel, Fleisch und {Kümmel} dazu und brate alles weitere 5 Minuten, bis die Zwiebel weich und das Fleisch leicht gebräunt ist. Mit Salz und Pfeffer würzen.", timer: 300 },
      { icon: "pan", text: "Schiebe das Gröstl an den Rand oder halte es warm. Brate {Eier} in einer zweiten kleinen Pfanne mit etwas Fett 3 Minuten als Spiegeleier, bis das Eiweiß fest ist.", timer: 180 },
      { icon: "serve", text: "Hacke {Petersilie} fein. Gröstl auf Teller verteilen, je ein Spiegelei darauflegen und mit Petersilie bestreuen." }
    ]
  },
  {
    id: "faschiertesauflauf", name: "Erdäpfel-Faschiertes-Auflauf mit Käsehaube", origin: "Österreich", flag: "AT", time: 25, wait: 30,
    colors: ["#B5482F", "#F3E6D3", "#E9C98E", "#7F9E5E"], kid: "",
    ingredients: [
      ["Mehlige Erdäpfel", 700, "g", "veg"], ["Gemischtes Faschiertes", 400, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Karotte", 1, "Stk", "veg"], ["Passierte Paradeiser", 400, "g", "dry"], ["Milch", 150, "ml", "fresh"], ["Butter", 20, "g", "fresh"], ["Geriebener Käse", 100, "g", "fresh"], ["Olivenöl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Mehlige Erdäpfel}, schneide sie in grobe Stücke und koche sie in Salzwasser 15 Minuten, bis sie ganz weich sind.", timer: 900 },
      { icon: "chop", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor. Schäle {Zwiebel} und hacke sie fein. Schäle {Karotte} und reibe sie fein." },
      { icon: "pan", text: "Erhitze {Olivenöl} in einer großen Pfanne auf starker Hitze. Brate {Gemischtes Faschiertes} 5 Minuten krümelig, bis kein Rosa mehr zu sehen ist. Gib Zwiebel und Karotte dazu und brate sie 3 Minuten mit.", timer: 480 },
      { icon: "boil", text: "Gieße {Passierte Paradeiser} dazu, würze mit Salz und Pfeffer und lass die Sauce 5 Minuten bei mittlerer Hitze einköcheln.", timer: 300 },
      { icon: "mix", text: "Gieße die Erdäpfel ab und stampfe sie mit {Milch} und {Butter} zu einem glatten Püree. Mit Salz und einer Prise Muskat abschmecken." },
      { icon: "oven", text: "Fülle das Faschierte in eine Auflaufform, streiche das Püree darauf und streue {Geriebener Käse} darüber. 25 bis 30 Minuten backen, bis der Käse goldbraun ist.", timer: 1800 },
      { icon: "serve", text: "5 Minuten ruhen lassen, dann mit einem großen Löffel portionieren. Dazu passt grüner Salat." }
    ]
  },
  {
    id: "champignonhuhn", name: "Huhn in Champignonrahm mit Spätzle", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#D9BC94", "#F4F1EA", "#8C5A3C", "#9FB07E"], kid: "",
    ingredients: [
      ["Hühnerbrust", 450, "g", "meat"], ["Champignons", 250, "g", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Spätzle (Kühlregal)", 500, "g", "fresh"], ["Schlagobers", 200, "ml", "fresh"], ["Hühnersuppe oder Gemüsebrühe", 150, "ml", "pantry"], ["Butter", 20, "g", "fresh"], ["Öl", 1, "EL", "pantry"], ["Petersilie", 0.5, "Bund", "veg"]
    ],
    steps: [
      { icon: "chop", text: "Schneide {Hühnerbrust} in mundgerechte Streifen von etwa 1 cm Breite. Putze {Champignons} mit Küchenpapier und schneide sie in Scheiben. Schäle {Zwiebel} und hacke sie fein." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf starker Hitze. Brate das Huhn 5 Minuten rundum an, bis es außen goldbraun und innen nicht mehr rosa ist. Herausnehmen und auf einen Teller legen.", timer: 300 },
      { icon: "pan", text: "Gib Zwiebel und Champignons in dieselbe Pfanne und brate sie auf mittlerer Hitze 5 Minuten, bis die Pilze Farbe bekommen und das Wasser verdampft ist.", timer: 300 },
      { icon: "boil", text: "Gieße {Hühnersuppe oder Gemüsebrühe} und {Schlagobers} dazu und lass die Sauce 4 Minuten köcheln, bis sie leicht dick ist. Gib das Huhn zurück und würze mit Salz und Pfeffer.", timer: 240 },
      { icon: "pan", text: "Lass {Butter} in einer zweiten Pfanne schmelzen und schwenke {Spätzle (Kühlregal)} darin 4 Minuten, bis sie heiß sind und leicht knusprig werden.", timer: 240 },
      { icon: "serve", text: "Hacke {Petersilie} fein. Spätzle auf Teller verteilen, Champignonrahm darübergeben und mit Petersilie bestreuen." }
    ]
  },
  {
    id: "topfenknoedel", name: "Topfenknödel mit Butterbröseln und Zwetschkenröster", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#E9C98E", "#F4ECDF", "#8C3A5B", "#D99C8A"], kid: "",
    ingredients: [
      ["Topfen (20 %)", 500, "g", "fresh"], ["Eier", 2, "Stk", "fresh"], ["Weizengrieß", 100, "g", "dry"], ["Semmelbrösel", 120, "g", "bread"], ["Butter", 80, "g", "fresh"], ["Zucker", 2, "EL", "pantry"], ["Zwetschkenröster (Glas)", 1, "Glas", "dry"], ["Zimt", 0.5, "TL", "pantry"]
    ],
    steps: [
      { icon: "mix", text: "Verrühre {Topfen (20 %)}, {Eier}, {Weizengrieß} und 1 Prise Salz in einer Schüssel zu einem glatten Teig. 15 Minuten im Kühlschrank rasten lassen, damit der Grieß quillt.", timer: 900 },
      { icon: "boil", text: "Bring in einem großen Topf reichlich Wasser mit 1 Prise Salz zum Kochen." },
      { icon: "pan", text: "Lass {Butter} in einer Pfanne auf mittlerer Hitze schmelzen. Röste {Semmelbrösel} darin unter Rühren 4 Minuten, bis sie goldbraun sind. Rühre {Zucker} und {Zimt} unter und nimm die Pfanne vom Herd.", timer: 240 },
      { icon: "chop", text: "Forme mit nassen Händen aus dem Teig 9 bis 10 Knödel, etwa so groß wie ein Tischtennisball." },
      { icon: "boil", text: "Lege die Knödel ins Wasser, schalte auf kleine Flamme und lass sie 10 Minuten leicht ziehen, nicht sprudelnd kochen. Sie sind fertig, wenn sie oben schwimmen.", timer: 600 },
      { icon: "serve", text: "Hebe die Knödel mit einem Schaumlöffel heraus und wälze sie in den Butterbröseln. Erwärme {Zwetschkenröster (Glas)} kurz und serviere ihn dazu." }
    ]
  },
  {
    id: "gefuelltezucchini", name: "Gefüllte Zucchini mit Faschiertem und Reis", origin: "Österreich", flag: "AT", time: 25, wait: 25,
    colors: ["#7F9E5E", "#F3E6D3", "#B5482F", "#E9C98E"], kid: "",
    ingredients: [
      ["Zucchini", 3, "Stk", "veg"], ["Rinderfaschiertes", 300, "g", "meat"], ["Langkornreis", 100, "g", "dry"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 1, "Zehe", "veg"], ["Passierte Paradeiser", 400, "g", "dry"], ["Geriebener Käse", 80, "g", "fresh"], ["Olivenöl", 1, "EL", "pantry"], ["Oregano", 1, "TL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Koche {Langkornreis} nach Packungsangabe in leicht gesalzenem Wasser, etwa 12 Minuten. Heize den Ofen auf 200 Grad Ober-/Unterhitze vor.", timer: 720 },
      { icon: "chop", text: "Halbiere {Zucchini} der Länge nach und kratze das weiche Innere mit einem Teelöffel heraus, sodass ein 1 cm dicker Rand bleibt. Hacke das Innere fein. Schäle {Zwiebel} und hacke sie fein, presse {Knoblauch}." },
      { icon: "pan", text: "Erhitze {Olivenöl} in einer Pfanne auf starker Hitze. Brate {Rinderfaschiertes} 4 Minuten krümelig an, gib Zwiebel, Knoblauch und das gehackte Zucchini-Innere dazu und brate alles 4 Minuten weiter.", timer: 480 },
      { icon: "mix", text: "Mische den Reis und {Oregano} unter das Faschierte und würze kräftig mit Salz und Pfeffer." },
      { icon: "oven", text: "Gieße {Passierte Paradeiser} in eine Auflaufform und würze sie mit etwas Salz. Lege die Zucchinihälften hinein, fülle sie mit der Masse und streue {Geriebener Käse} darauf. 25 Minuten backen, bis die Zucchini weich und der Käse goldbraun ist.", timer: 1500 },
      { icon: "serve", text: "Je eine oder zwei Hälften mit etwas Paradeisersauce auf die Teller geben." }
    ]
  },
  {
    id: "bratwuerstel", name: "Bratwürstel mit Sauerkraut und Erdäpfelpüree", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#C8743F", "#F4ECDF", "#E8D2B0", "#9FB07E"], kid: "",
    ingredients: [
      ["Bratwürstel", 6, "Stk", "meat"], ["Sauerkraut", 500, "g", "fresh"], ["Mehlige Erdäpfel", 700, "g", "veg"], ["Milch", 150, "ml", "fresh"], ["Butter", 30, "g", "fresh"], ["Zwiebel", 1, "Stk", "veg"], ["Öl", 1, "EL", "pantry"], ["Kümmel", 0.5, "TL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Mehlige Erdäpfel}, schneide sie in grobe Stücke und koche sie in Salzwasser 18 Minuten, bis sie ganz weich sind.", timer: 1080 },
      { icon: "chop", text: "Schäle {Zwiebel} und schneide sie in feine Würfel. Lass {Sauerkraut} in einem Sieb abtropfen, wenn sehr viel Saft dabei ist." },
      { icon: "boil", text: "Brate die Zwiebel in einem Topf mit der Hälfte von {Butter} 3 Minuten glasig. Gib Sauerkraut, {Kümmel} und 100 ml Wasser dazu und lass es mit Deckel auf kleiner Flamme 15 Minuten dünsten.", timer: 900 },
      { icon: "pan", text: "Erhitze {Öl} in einer Pfanne auf mittlerer Hitze. Brate {Bratwürstel} 10 bis 12 Minuten und wende sie immer wieder, bis sie rundum braun und durch sind.", timer: 720 },
      { icon: "mix", text: "Gieße die Erdäpfel ab. Erwärme {Milch} kurz und stampfe die Erdäpfel mit Milch und der restlichen Butter zu einem cremigen Püree. Mit Salz abschmecken." },
      { icon: "serve", text: "Püree, Sauerkraut und Würstel auf die Teller verteilen. Fürs schnellere Essen die Würstel in Scheiben schneiden." }
    ]
  },
  {
    id: "kuerbislasagne", name: "Kürbis-Ricotta-Lasagne", origin: "Italien", flag: "IT", time: 25, wait: 35,
    colors: ["#E39B4F", "#F4ECDF", "#7F9E5E", "#E9C98E"], kid: "",
    ingredients: [
      ["Hokkaido-Kürbis", 800, "g", "veg"], ["Ricotta", 250, "g", "fresh"], ["Lasagneblätter", 250, "g", "dry"], ["Babyspinat", 100, "g", "veg"], ["Milch", 300, "ml", "fresh"], ["Mozzarella", 125, "g", "fresh"], ["Parmesan", 40, "g", "fresh"], ["Olivenöl", 2, "EL", "pantry"], ["Muskatnuss", 0, "", "pantry"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor. Wasche {Hokkaido-Kürbis}, halbiere ihn, kratze die Kerne heraus und schneide ihn mit Schale in 1 cm große Würfel." },
      { icon: "boil", text: "Gib die Kürbiswürfel mit {Olivenöl} und 150 ml Wasser in einen breiten Topf. Mit Deckel auf mittlerer Hitze 12 Minuten weich dünsten, dann mit dem Stabmixer oder einer Gabel grob zerdrücken. Mit Salz würzen.", timer: 720 },
      { icon: "mix", text: "Verrühre {Ricotta} mit {Milch}, einer Prise {Muskatnuss} und Salz zu einer cremigen Sauce. Hacke {Babyspinat} grob und mische ihn unter das Kürbismus." },
      { icon: "mix", text: "Streiche in einer Auflaufform etwas Ricottasauce auf den Boden. Schichte dann abwechselnd {Lasagneblätter}, Kürbis und Ricottasauce, drei Lagen. Oben mit Ricottasauce abschließen." },
      { icon: "oven", text: "Zupfe {Mozzarella} in kleine Stücke, verteile ihn darauf und reibe {Parmesan} darüber. 30 bis 35 Minuten backen, bis die Nudeln weich sind und oben alles goldbraun blubbert.", timer: 2100 },
      { icon: "serve", text: "10 Minuten ruhen lassen, dann schneiden. So fällt die Lasagne nicht auseinander." }
    ]
  },
  {
    id: "oyakodon", name: "Oyakodon – Huhn mit Ei auf Reis", origin: "Japan", flag: "JP", time: 25,
    colors: ["#E9C98E", "#F5F1E8", "#8FAE7F", "#C8743F"], kid: "",
    ingredients: [
      ["Sushi- oder Jasminreis", 250, "g", "dry"], ["Hühneroberkeulen ohne Haut", 400, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Eier", 4, "Stk", "fresh"], ["Sojasauce (salzreduziert)", 2, "EL", "pantry"], ["Honig", 1, "TL", "pantry"], ["Gemüsebrühe", 200, "ml", "pantry"], ["Frühlingszwiebel", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "rice", text: "Wasche {Sushi- oder Jasminreis} in einem Sieb, bis das Wasser klar ist. Koche ihn mit der eineinhalbfachen Menge Wasser auf und lass ihn mit Deckel auf kleinster Flamme 15 Minuten quellen.", timer: 900 },
      { icon: "chop", text: "Schneide {Hühneroberkeulen ohne Haut} in kleine Stücke von etwa 2 cm. Schäle {Zwiebel} und schneide sie in dünne Streifen." },
      { icon: "boil", text: "Gib {Gemüsebrühe}, {Sojasauce (salzreduziert)} und {Honig} in eine breite Pfanne mit Deckel und bring alles zum Köcheln. Lege Zwiebel und Huhn hinein und lass es 8 Minuten zugedeckt köcheln, bis das Huhn durch ist.", timer: 480 },
      { icon: "mix", text: "Verquirle {Eier} in einer Schüssel nur kurz mit der Gabel, es dürfen noch Streifen von Eiweiß zu sehen sein." },
      { icon: "pan", text: "Gieße die Eier gleichmäßig über das Huhn, lege den Deckel auf und lass alles auf kleiner Flamme 2 bis 3 Minuten stocken, bis das Ei fast fest, aber noch saftig ist.", timer: 180 },
      { icon: "serve", text: "Schneide {Frühlingszwiebel} in feine Ringe. Reis in Schüsseln füllen, Huhn mit Ei und etwas Sud darübergeben und mit Frühlingszwiebel bestreuen." }
    ]
  },
  {
    id: "shepherdspie", name: "Shepherd's Pie mit Faschiertem und Erbsen", origin: "Großbritannien", flag: "GB", time: 25, wait: 25,
    colors: ["#C69A6A", "#F4F1EA", "#7F9E5E", "#E2D3BC"], kid: "",
    ingredients: [
      ["Mehlige Erdäpfel", 800, "g", "veg"], ["Rinderfaschiertes", 400, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Karotten", 2, "Stk", "veg"], ["Erbsen", 150, "g", "frozen"], ["Tomatenmark", 1, "EL", "pantry"], ["Rindssuppe oder Gemüsebrühe", 200, "ml", "pantry"], ["Milch", 150, "ml", "fresh"], ["Butter", 30, "g", "fresh"], ["Geriebener Käse", 60, "g", "fresh"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Mehlige Erdäpfel}, schneide sie in grobe Stücke und koche sie in Salzwasser 15 Minuten, bis sie ganz weich sind.", timer: 900 },
      { icon: "chop", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor. Schäle {Zwiebel} und hacke sie fein. Schäle {Karotten} und schneide sie in kleine Würfel von etwa 5 mm." },
      { icon: "pan", text: "Brate {Rinderfaschiertes} in einer großen Pfanne auf starker Hitze 5 Minuten krümelig. Gib Zwiebel und Karotten dazu und brate sie 3 Minuten mit. Rühre {Tomatenmark} ein und brate es 1 Minute mit.", timer: 540 },
      { icon: "boil", text: "Gieße {Rindssuppe oder Gemüsebrühe} dazu und lass alles 8 Minuten köcheln, bis die Sauce dick ist. Rühre {Erbsen} unter und würze mit Salz und Pfeffer.", timer: 480 },
      { icon: "mix", text: "Gieße die Erdäpfel ab und stampfe sie mit {Milch} und {Butter} zu einem glatten Püree." },
      { icon: "oven", text: "Fülle das Faschierte in eine Auflaufform, verteile das Püree darauf und ziehe mit einer Gabel Rillen hinein. Streue {Geriebener Käse} darüber und backe alles 20 bis 25 Minuten, bis die Oberfläche goldbraun ist.", timer: 1500 },
      { icon: "serve", text: "5 Minuten stehen lassen, dann mit einem großen Löffel auf die Teller geben." }
    ]
  },
  {
    id: "tajine", name: "Milde Huhn-Tajine mit Karotten und Couscous", origin: "Marokko", flag: "MA", time: 30,
    colors: ["#D98E5A", "#F4E4C4", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Hühneroberkeulen ohne Haut", 500, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Karotten", 3, "Stk", "veg"], ["Kichererbsen (Dose)", 1, "Dose", "dry"], ["Getrocknete Marillen", 60, "g", "dry"], ["Gemüsebrühe", 300, "ml", "pantry"], ["Kreuzkümmel", 1, "TL", "pantry"], ["Zimt", 0.5, "TL", "pantry"], ["Couscous", 200, "g", "dry"], ["Olivenöl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Schneide {Hühneroberkeulen ohne Haut} in Stücke von etwa 3 cm. Schäle {Zwiebel} und hacke sie fein. Schäle {Karotten} und schneide sie in 1 cm dicke Scheiben. Schneide {Getrocknete Marillen} in kleine Stücke." },
      { icon: "pan", text: "Erhitze {Olivenöl} in einem breiten Topf auf mittlerer bis starker Hitze. Brate das Huhn 5 Minuten rundum an. Gib Zwiebel, {Kreuzkümmel} und {Zimt} dazu und brate alles 2 Minuten, bis es duftet.", timer: 420 },
      { icon: "boil", text: "Gib Karotten, Marillen und {Gemüsebrühe} dazu. Gieße {Kichererbsen (Dose)} in ein Sieb, spüle sie ab und gib sie auch in den Topf. Mit Deckel auf kleiner Flamme 15 Minuten schmoren, bis die Karotten weich sind.", timer: 900 },
      { icon: "boil", text: "Bring in der Zwischenzeit 250 ml Wasser mit 1 Prise Salz zum Kochen. Gieße es über {Couscous} in einer Schüssel, decke sie mit einem Teller ab und lass den Couscous 5 Minuten quellen. Dann mit einer Gabel auflockern.", timer: 300 },
      { icon: "serve", text: "Tajine mit Salz abschmecken und mit dem Couscous servieren. Wer mag, streut gehackte Petersilie oder Koriander darüber." }
    ]
  },
  {
    id: "rahmschnitzel", name: "Rahmschnitzel mit Butterreis", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#D9BC94", "#F4F1EA", "#8C5A3C", "#9FB07E"], kid: "",
    ingredients: [
      ["Schweinsschnitzel", 450, "g", "meat"], ["Glattes Mehl", 2, "EL", "pantry"], ["Zwiebel", 1, "Stk", "veg"], ["Schlagobers", 200, "ml", "fresh"], ["Rindssuppe oder Gemüsebrühe", 150, "ml", "pantry"], ["Langkornreis", 200, "g", "dry"], ["Butter", 30, "g", "fresh"], ["Öl", 2, "EL", "pantry"], ["Petersilie", 0.5, "Bund", "veg"]
    ],
    steps: [
      { icon: "rice", text: "Koche {Langkornreis} nach Packungsangabe in Salzwasser, etwa 12 Minuten. Abgießen und die Hälfte von {Butter} unterrühren.", timer: 720 },
      { icon: "chop", text: "Leg {Schweinsschnitzel} zwischen zwei Lagen Frischhaltefolie und klopf sie mit einem Topf oder Fleischklopfer etwa 5 mm dünn. Salze und pfeffere sie und wende sie in {Glattes Mehl}. Schäle {Zwiebel} und hacke sie fein." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf starker Hitze. Brate die Schnitzel pro Seite 2 Minuten, bis sie goldbraun sind. Leg sie auf einen Teller und deck sie ab.", timer: 240 },
      { icon: "pan", text: "Schalte auf mittlere Hitze. Lass die restliche Butter in der Pfanne schmelzen und brate die Zwiebel 3 Minuten glasig. Rühr dabei den Bratensatz vom Pfannenboden los.", timer: 180 },
      { icon: "boil", text: "Gieß {Rindssuppe oder Gemüsebrühe} und {Schlagobers} dazu und lass die Sauce 4 Minuten köcheln, bis sie leicht dick ist. Mit Salz und Pfeffer abschmecken.", timer: 240 },
      { icon: "pan", text: "Leg die Schnitzel mit dem ausgetretenen Saft zurück in die Sauce und lass sie 1 Minute darin ziehen, nicht mehr kochen, sonst werden sie zäh.", timer: 60 },
      { icon: "serve", text: "Hacke {Petersilie} fein. Schnitzel mit viel Rahmsauce und dem Butterreis anrichten und mit Petersilie bestreuen." }
    ]
  },
  {
    id: "linsenwuerstel", name: "Steirisches Linsengemüse mit Frankfurtern", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#8C5A3C", "#F3E9D8", "#C8743F", "#9FB07E"], kid: "",
    ingredients: [
      ["Braune Linsen (Dose)", 2, "Dose", "dry"], ["Frankfurter Würstel", 4, "Stk", "meat"], ["Karotten", 2, "Stk", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Speckwürfel", 80, "g", "meat"], ["Glattes Mehl", 1, "EL", "pantry"], ["Rindssuppe oder Gemüsebrühe", 300, "ml", "pantry"], ["Apfelessig", 1, "EL", "pantry"], ["Schlagobers", 80, "ml", "fresh"], ["Brot", 3, "Scheibe", "bread"]
    ],
    steps: [
      { icon: "chop", text: "Schäle {Zwiebel} und hacke sie fein. Schäle {Karotten} und schneide sie in kleine Würfel von etwa 5 mm. Gieß {Braune Linsen (Dose)} in ein Sieb und spül sie kurz ab." },
      { icon: "pan", text: "Brate {Speckwürfel} in einem mittleren Topf auf mittlerer Hitze 3 Minuten, bis sie Fett abgeben. Gib Zwiebel und Karotten dazu und brate alles 4 Minuten, bis die Zwiebel glasig ist.", timer: 420 },
      { icon: "mix", text: "Streu {Glattes Mehl} darüber und rühr 1 Minute um. Gieß dann {Rindssuppe oder Gemüsebrühe} unter Rühren dazu, damit keine Klümpchen entstehen." },
      { icon: "boil", text: "Gib die Linsen dazu und lass alles 10 Minuten bei kleiner Hitze köcheln, bis die Karotten weich sind. Rühr {Schlagobers} und {Apfelessig} ein und schmeck mit Salz und Pfeffer ab.", timer: 600 },
      { icon: "boil", text: "Leg {Frankfurter Würstel} für die letzten 5 Minuten oben auf die Linsen und lass sie mit Deckel heiß werden. Nicht kochen, sonst platzen sie.", timer: 300 },
      { icon: "serve", text: "Linsen in tiefe Teller geben, die Würstel darauflegen und {Brot} dazu servieren. Fürs leichtere Essen die Würstel in Scheiben schneiden." }
    ]
  },
  {
    id: "ofenchampignons", name: "Knusprige Ofen-Champignons mit Sauce Tartare und Erdäpfelsalat", origin: "Österreich", flag: "AT", time: 30, wait: 20,
    colors: ["#E9C98E", "#F4ECDF", "#B0784F", "#8FAE7F"], kid: "",
    ingredients: [
      ["Große Champignons", 400, "g", "veg"], ["Eier", 2, "Stk", "fresh"], ["Glattes Mehl", 4, "EL", "pantry"], ["Semmelbrösel", 100, "g", "bread"], ["Öl", 4, "EL", "pantry"], ["Speckige Erdäpfel", 600, "g", "veg"], ["Rote Zwiebel", 0.5, "Stk", "veg"], ["Essig", 3, "EL", "pantry"], ["Mayonnaise", 4, "EL", "pantry"], ["Joghurt", 4, "EL", "fresh"], ["Essiggurkerl", 3, "Stk", "dry"]
    ],
    steps: [
      { icon: "boil", text: "Koche {Speckige Erdäpfel} mit Schale in Salzwasser 20 Minuten, bis sie weich sind. Heize den Ofen auf 220 Grad Ober-/Unterhitze vor und leg ein Blech mit Backpapier aus.", timer: 1200 },
      { icon: "chop", text: "Putze {Große Champignons} mit Küchenpapier und schneide die Stiele kurz ab. Große Pilze halbierst du." },
      { icon: "mix", text: "Stell drei tiefe Teller auf: {Glattes Mehl}, verquirlte {Eier} mit einer Prise Salz und {Semmelbrösel}. Wende jeden Pilz erst in Mehl, dann im Ei, dann in den Bröseln und drück sie gut an." },
      { icon: "oven", text: "Leg die Pilze aufs Blech, träufle {Öl} darüber und backe sie 18 bis 20 Minuten, bis die Panier goldbraun und knusprig ist. Nach der Hälfte wenden.", timer: 1200 },
      { icon: "chop", text: "Schäle die warmen Erdäpfel und schneide sie in dünne Scheiben. Schneide {Rote Zwiebel} sehr fein. Mische beides mit {Essig}, 4 EL warmem Wasser, Salz und Pfeffer und lass den Salat ziehen." },
      { icon: "mix", text: "Hacke {Essiggurkerl} fein und verrühre sie mit {Mayonnaise} und {Joghurt} zur Sauce Tartare." },
      { icon: "serve", text: "Champignons mit Sauce Tartare und Erdäpfelsalat servieren." }
    ]
  },
  {
    id: "zwiebelrostbraten", name: "Zwiebelrostbraten mit Bratkartoffeln", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#7A4E33", "#EBE6DA", "#C69A6A", "#9FB07E"], kid: "",
    ingredients: [
      ["Rumpsteak", 450, "g", "meat"], ["Zwiebeln", 3, "Stk", "veg"], ["Glattes Mehl", 3, "EL", "pantry"], ["Speckige Erdäpfel", 600, "g", "veg"], ["Rindssuppe", 200, "ml", "pantry"], ["Butter", 20, "g", "fresh"], ["Öl", 6, "EL", "pantry"], ["Senf", 1, "TL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Wasche {Speckige Erdäpfel}, schneide sie mit Schale in 5 mm dünne Scheiben und tupfe sie trocken. Schäle {Zwiebeln} und schneide sie in hauchdünne Ringe." },
      { icon: "pan", text: "Erhitze die Hälfte von {Öl} in einer großen Pfanne auf mittlerer Hitze. Brate die Erdäpfelscheiben 15 Minuten, wende sie immer wieder, bis sie goldbraun und weich sind. Salzen.", timer: 900 },
      { icon: "pan", text: "Wende die Zwiebelringe in {Glattes Mehl} und schüttle das überschüssige Mehl ab. Brate sie in einer zweiten Pfanne mit dem restlichen Öl auf mittlerer Hitze 6 Minuten unter Wenden goldbraun und knusprig. Auf Küchenpapier legen und salzen.", timer: 360 },
      { icon: "chop", text: "Schneide den Fettrand von {Rumpsteak} alle 2 cm ein, damit sich das Fleisch nicht wölbt. Bestreiche es dünn mit {Senf} und pfeffere es." },
      { icon: "pan", text: "Brate die Steaks in der Zwiebelpfanne auf starker Hitze pro Seite 2 bis 3 Minuten. Herausnehmen, salzen und 3 Minuten ruhen lassen.", timer: 300 },
      { icon: "boil", text: "Gieß {Rindssuppe} in die Pfanne, kratze den Bratensatz los und lass den Saft 3 Minuten einkochen. Rühr {Butter} ein.", timer: 180 },
      { icon: "serve", text: "Steaks in Streifen schneiden, mit dem Saft übergießen, die Röstzwiebeln obendrauf geben und mit den Bratkartoffeln servieren." }
    ]
  },
  {
    id: "topfenspinatstrudel", name: "Topfen-Spinat-Strudel", origin: "Österreich", flag: "AT", time: 20, wait: 30,
    colors: ["#7F9E5E", "#F4ECDF", "#E9C98E", "#C8743F"], kid: "",
    ingredients: [
      ["Strudelteig (Kühlregal)", 1, "Packung", "fresh"], ["Blattspinat (TK)", 300, "g", "frozen"], ["Topfen", 250, "g", "fresh"], ["Feta", 100, "g", "fresh"], ["Eier", 2, "Stk", "fresh"], ["Knoblauch", 1, "Zehe", "veg"], ["Butter", 40, "g", "fresh"], ["Muskatnuss", 0, "", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Taue {Blattspinat (TK)} in einem Topf auf kleiner Hitze 5 Minuten auf. Gib ihn in ein Sieb und drück ihn mit einem Löffel kräftig aus, damit der Strudel nicht matschig wird.", timer: 300 },
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor und leg ein Blech mit Backpapier aus. Schmilz {Butter} in einem kleinen Topf." },
      { icon: "mix", text: "Hacke den Spinat grob. Presse {Knoblauch} dazu. Verrühre {Topfen}, eines der {Eier}, den Spinat und zerbröselten {Feta}. Mit Salz, Pfeffer und etwas {Muskatnuss} würzen." },
      { icon: "mix", text: "Leg zwei Blätter von {Strudelteig (Kühlregal)} übereinander auf ein Küchentuch und bestreiche sie mit flüssiger Butter. Verteile die Füllung auf dem unteren Drittel und lass rundum 3 cm Rand frei." },
      { icon: "mix", text: "Schlag die Seitenränder ein und roll den Strudel mithilfe des Tuchs auf. Leg ihn mit der Naht nach unten aufs Blech. Verquirle das zweite Ei und bestreiche den Strudel damit." },
      { icon: "oven", text: "Backe den Strudel 25 bis 30 Minuten, bis er goldbraun und knusprig ist.", timer: 1800 },
      { icon: "serve", text: "5 Minuten abkühlen lassen, dann mit einem scharfen Messer in Stücke schneiden. Dazu passt grüner Salat." }
    ]
  },
  {
    id: "kaspressknoedel", name: "Kaspressknödel mit Krautsalat", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#E9C98E", "#F4ECDF", "#7F9E5E", "#C8743F"], kid: "",
    ingredients: [
      ["Knödelbrot", 200, "g", "bread"], ["Milch", 200, "ml", "fresh"], ["Eier", 2, "Stk", "fresh"], ["Bergkäse", 150, "g", "fresh"], ["Zwiebel", 1, "Stk", "veg"], ["Schnittlauch", 0.5, "Bund", "veg"], ["Butterschmalz", 3, "EL", "pantry"], ["Weißkraut", 300, "g", "veg"], ["Apfelessig", 3, "EL", "pantry"], ["Öl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Hobel oder schneide {Weißkraut} in ganz feine Streifen. Mische es mit 1 TL Salz und knete es mit den Händen 2 Minuten, bis es weich wird. Rühre {Apfelessig} und {Öl} unter und lass den Salat ziehen." },
      { icon: "mix", text: "Erwärme {Milch} kurz und gieß sie über {Knödelbrot} in einer Schüssel. 10 Minuten durchziehen lassen.", timer: 600 },
      { icon: "chop", text: "Schäle {Zwiebel} und hacke sie fein. Reibe {Bergkäse} grob. Schneide {Schnittlauch} in feine Röllchen." },
      { icon: "mix", text: "Gib Zwiebel, Käse, Schnittlauch, {Eier} und eine Prise Salz zum Brot und knete alles gut durch. Forme mit nassen Händen 9 flache Laibchen von etwa 2 cm Dicke." },
      { icon: "pan", text: "Erhitze {Butterschmalz} in einer großen Pfanne auf mittlerer Hitze. Brate die Knödel pro Seite 4 Minuten, bis sie goldbraun sind und der Käse innen schmilzt.", timer: 480 },
      { icon: "serve", text: "Kaspressknödel mit dem Krautsalat servieren." }
    ]
  },
  {
    id: "kuerbiscurry", name: "Kürbis-Kokos-Curry mit Kichererbsen", origin: "Indien", flag: "IN", time: 25,
    colors: ["#E39B4F", "#F4ECDF", "#8FAE7F", "#E9C98E"], kid: "",
    ingredients: [
      ["Hokkaido-Kürbis", 600, "g", "veg"], ["Kichererbsen (Dose)", 1, "Dose", "dry"], ["Kokosmilch", 400, "ml", "dry"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 2, "Zehe", "veg"], ["Ingwer", 1, "cm", "veg"], ["Milde Currypaste oder Currypulver", 2, "TL", "pantry"], ["Babyspinat", 80, "g", "veg"], ["Basmatireis", 200, "g", "dry"], ["Öl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Koche {Basmatireis} nach Packungsangabe, etwa 12 Minuten.", timer: 720 },
      { icon: "chop", text: "Wasche {Hokkaido-Kürbis}, entkerne ihn und schneide ihn mit Schale in 2 cm große Würfel. Schäle {Zwiebel} und hacke sie fein. Presse {Knoblauch}. Schäle {Ingwer} mit einem Teelöffel und reibe ihn fein." },
      { icon: "pan", text: "Erhitze {Öl} in einem großen Topf auf mittlerer Hitze. Brate Zwiebel 3 Minuten glasig, dann Knoblauch, Ingwer und {Milde Currypaste oder Currypulver} 1 Minute mit, bis es duftet.", timer: 240 },
      { icon: "boil", text: "Gib die Kürbiswürfel und {Kokosmilch} dazu. Gieß {Kichererbsen (Dose)} ab, spül sie und gib sie auch in den Topf. Mit Deckel 15 Minuten köcheln lassen, bis der Kürbis weich ist.", timer: 900 },
      { icon: "mix", text: "Rühr {Babyspinat} unter, bis er zusammenfällt, und schmeck das Curry mit Salz ab." },
      { icon: "serve", text: "Curry mit dem Reis servieren." }
    ]
  },
  {
    id: "carbonara", name: "Spaghetti Carbonara", origin: "Italien", flag: "IT", time: 20,
    colors: ["#E9C98E", "#F4F1EA", "#8C5A3C", "#E2D3BC"], kid: "",
    ingredients: [
      ["Spaghetti", 320, "g", "dry"], ["Speckwürfel oder Guanciale", 120, "g", "meat"], ["Eier", 3, "Stk", "fresh"], ["Parmesan", 60, "g", "fresh"], ["Pfeffer", 0, "", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Bring in einem großen Topf reichlich Wasser zum Kochen und salze es. Koche {Spaghetti} nach Packungsangabe, etwa 9 Minuten, bis sie al dente sind.", timer: 540 },
      { icon: "pan", text: "Brate in der Zwischenzeit {Speckwürfel oder Guanciale} in einer großen Pfanne ohne Öl auf mittlerer Hitze 5 Minuten, bis sie knusprig sind. Dann die Pfanne vom Herd nehmen.", timer: 300 },
      { icon: "mix", text: "Reibe {Parmesan} fein und verquirle ihn mit {Eier} und viel {Pfeffer} in einer Schüssel zu einer dicken Creme." },
      { icon: "mix", text: "Nimm vor dem Abgießen eine Tasse Nudelwasser ab. Gib die abgetropften Spaghetti zum Speck in die Pfanne und lass sie 30 Sekunden abkühlen." },
      { icon: "pan", text: "Gieß die Eiercreme und 4 EL Nudelwasser darüber und schwenke alles auf ganz kleiner Hitze 1 bis 2 Minuten, bis eine cremige Sauce entsteht und das Ei gestockt, aber nicht bröselig ist. Ist es zu dick, mehr Nudelwasser dazu.", timer: 120 },
      { icon: "serve", text: "Sofort servieren, mit etwas Parmesan und Pfeffer obendrauf." }
    ]
  },
  {
    id: "katsuhuhn", name: "Knuspriges Katsu-Huhn mit Reis und Krautsalat", origin: "Japan", flag: "JP", time: 30,
    colors: ["#C8743F", "#F5F1E8", "#8FAE7F", "#E9C98E"], kid: "",
    ingredients: [
      ["Hühnerbrust", 450, "g", "meat"], ["Eier", 1, "Stk", "fresh"], ["Glattes Mehl", 3, "EL", "pantry"], ["Panko-Brösel", 100, "g", "dry"], ["Öl", 6, "EL", "pantry"], ["Sushi- oder Jasminreis", 200, "g", "dry"], ["Weißkraut", 200, "g", "veg"], ["Ketchup", 3, "EL", "pantry"], ["Sojasauce (salzreduziert)", 2, "EL", "pantry"], ["Honig", 1, "TL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Wasche {Sushi- oder Jasminreis} in einem Sieb, koche ihn mit der eineinhalbfachen Menge Wasser auf und lass ihn mit Deckel auf kleinster Flamme 15 Minuten quellen.", timer: 900 },
      { icon: "chop", text: "Schneide {Hühnerbrust} waagrecht in zwei dünne Hälften und klopfe sie auf etwa 1 cm flach. Salzen. Hobel {Weißkraut} in hauchdünne Streifen." },
      { icon: "mix", text: "Stell drei Teller auf: {Glattes Mehl}, verquirltes {Eier} und {Panko-Brösel}. Wende das Huhn nacheinander darin und drück die Brösel gut an." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf mittlerer Hitze. Brate das Huhn pro Seite 4 Minuten, bis es goldbraun ist und innen nicht mehr rosa. Auf Küchenpapier abtropfen lassen.", timer: 480 },
      { icon: "mix", text: "Verrühre {Ketchup}, {Sojasauce (salzreduziert)} und {Honig} zu einer Katsu-Sauce." },
      { icon: "serve", text: "Schneide das Huhn in Streifen. Mit Reis und Krautsalat anrichten und die Sauce darüberträufeln." }
    ]
  },
  {
    id: "tortilla", name: "Spanische Tortilla mit Erdäpfeln und Zwiebeln", origin: "Spanien", flag: "ES", time: 30, wait: 10,
    colors: ["#E9C98E", "#F4ECDF", "#C8743F", "#8FAE7F"], kid: "",
    ingredients: [
      ["Festkochende Erdäpfel", 600, "g", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Eier", 6, "Stk", "fresh"], ["Olivenöl", 6, "EL", "pantry"], ["Gemischter Salat", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "chop", text: "Schäle {Festkochende Erdäpfel}, viertle sie und schneide sie in 3 mm dünne Scheiben. Schäle {Zwiebel} und schneide sie in feine Streifen." },
      { icon: "pan", text: "Erhitze {Olivenöl} in einer beschichteten Pfanne (ca. 24 cm) auf mittlerer Hitze. Gib Erdäpfel und Zwiebel dazu, salze sie und lass sie mit Deckel 15 Minuten weich schmoren. Ab und zu wenden, sie sollen weich, aber nicht braun werden.", timer: 900 },
      { icon: "mix", text: "Verquirle {Eier} mit einer Prise Salz in einer großen Schüssel. Gib die Erdäpfel aus der Pfanne dazu, das Öl bleibt in der Pfanne. 5 Minuten ziehen lassen.", timer: 300 },
      { icon: "pan", text: "Gieß die Masse zurück in die Pfanne und lass sie auf kleiner Hitze mit Deckel 8 Minuten stocken, bis der Rand fest ist.", timer: 480 },
      { icon: "pan", text: "Leg einen großen Teller auf die Pfanne, dreh beides mit Schwung um und lass die Tortilla zurück in die Pfanne gleiten. Noch 3 Minuten braten, bis sie innen fest ist.", timer: 180 },
      { icon: "serve", text: "Kurz ruhen lassen, in Stücke schneiden und mit {Gemischter Salat} servieren. Schmeckt warm und kalt." }
    ]
  },
  {
    id: "cremespinat", name: "Cremespinat mit Spiegelei und Röstkartoffeln", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#7F9E5E", "#F4ECDF", "#E9C98E", "#C8743F"], kid: "",
    ingredients: [
      ["Blattspinat (TK)", 450, "g", "frozen"], ["Speckige Erdäpfel", 600, "g", "veg"], ["Eier", 3, "Stk", "fresh"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 1, "Zehe", "veg"], ["Schlagobers", 100, "ml", "fresh"], ["Butter", 20, "g", "fresh"], ["Öl", 3, "EL", "pantry"], ["Muskatnuss", 0, "", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Wasche {Speckige Erdäpfel} und schneide sie mit Schale in 1 cm große Würfel. Schäle {Zwiebel} und hacke sie fein. Presse {Knoblauch}." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf mittlerer Hitze. Brate die Erdäpfelwürfel 15 bis 18 Minuten, wende sie alle paar Minuten, bis sie rundum goldbraun und innen weich sind. Salzen.", timer: 1020 },
      { icon: "pan", text: "Lass in der Zwischenzeit {Butter} in einem Topf auf mittlerer Hitze schmelzen und schwitze Zwiebel und Knoblauch 3 Minuten glasig.", timer: 180 },
      { icon: "boil", text: "Gib {Blattspinat (TK)} und 3 EL Wasser dazu und lass ihn mit Deckel 8 Minuten auftauen und heiß werden. Rühre ab und zu um.", timer: 480 },
      { icon: "mix", text: "Gieß {Schlagobers} dazu und püriere den Spinat mit dem Stabmixer cremig. Mit Salz und etwas {Muskatnuss} abschmecken." },
      { icon: "pan", text: "Schiebe die Erdäpfel an den Rand der Pfanne und brate {Eier} daneben 3 Minuten als Spiegeleier, bis das Eiweiß ganz fest ist.", timer: 180 },
      { icon: "serve", text: "Cremespinat auf die Teller geben, Spiegelei darauflegen und die Röstkartoffeln daneben." }
    ]
  },
  {
    id: "ofenbackhuhn", name: "Knuspriges Ofen-Backhuhn mit Erdäpfel-Vogerlsalat", origin: "Österreich", flag: "AT", time: 25, wait: 35,
    colors: ["#C8743F", "#F4ECDF", "#8FAE7F", "#E9C98E"], kid: "",
    ingredients: [
      ["Hühnerunterkeulen", 8, "Stk", "meat"], ["Eier", 2, "Stk", "fresh"], ["Glattes Mehl", 4, "EL", "pantry"], ["Semmelbrösel", 120, "g", "bread"], ["Öl", 4, "EL", "pantry"], ["Speckige Erdäpfel", 500, "g", "veg"], ["Vogerlsalat", 100, "g", "veg"], ["Rote Zwiebel", 0.5, "Stk", "veg"], ["Apfelessig", 3, "EL", "pantry"], ["Zitrone", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Koche {Speckige Erdäpfel} mit Schale in Salzwasser 20 Minuten, bis sie weich sind. Heize den Ofen auf 200 Grad Umluft vor und lege ein Blech mit Backpapier aus.", timer: 1200 },
      { icon: "chop", text: "Tupfe {Hühnerunterkeulen} trocken und salze sie rundum." },
      { icon: "mix", text: "Stell drei tiefe Teller auf: {Glattes Mehl}, verquirlte {Eier} und {Semmelbrösel}. Wende jede Keule in Mehl, dann im Ei, dann in den Bröseln und drück die Panier gut an." },
      { icon: "oven", text: "Leg die Keulen aufs Blech, träufle {Öl} darüber und backe sie 35 Minuten, bis die Panier goldbraun ist und beim Einstechen klarer Saft austritt. Nach 20 Minuten einmal wenden.", timer: 2100 },
      { icon: "chop", text: "Schäle die warmen Erdäpfel und schneide sie in dünne Scheiben. Hacke {Rote Zwiebel} sehr fein. Mische beides mit {Apfelessig}, 4 EL warmem Wasser, Salz und Pfeffer und lass den Salat 10 Minuten ziehen." },
      { icon: "mix", text: "Wasche {Vogerlsalat} gut, schleudere ihn trocken und heb ihn erst kurz vor dem Essen unter den Erdäpfelsalat." },
      { icon: "serve", text: "Schneide {Zitrone} in Spalten und serviere das Backhuhn mit dem Salat und den Zitronenspalten." }
    ]
  },
  {
    id: "lauchnudelauflauf", name: "Schinken-Lauch-Nudelauflauf", origin: "Österreich", flag: "AT", time: 20, wait: 25,
    colors: ["#E9C98E", "#F3E6D3", "#9FB07E", "#D99C8A"], kid: "",
    ingredients: [
      ["Penne", 300, "g", "dry"], ["Lauch", 1, "Stk", "veg"], ["Kochschinken", 150, "g", "meat"], ["Schlagobers", 200, "ml", "fresh"], ["Milch", 150, "ml", "fresh"], ["Eier", 2, "Stk", "fresh"], ["Geriebener Käse", 100, "g", "fresh"], ["Butter", 1, "EL", "fresh"]
    ],
    steps: [
      { icon: "boil", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor. Koche {Penne} in Salzwasser 2 Minuten kürzer als auf der Packung steht, dann abgießen.", timer: 480 },
      { icon: "chop", text: "Schneide {Lauch} längs auf, wasch ihn gut zwischen den Blättern und schneide ihn in feine Ringe. Schneide {Kochschinken} in kleine Streifen." },
      { icon: "pan", text: "Lass {Butter} in einer Pfanne auf mittlerer Hitze schmelzen und dünste den Lauch 5 Minuten, bis er weich ist.", timer: 300 },
      { icon: "mix", text: "Verquirle {Schlagobers}, {Milch}, {Eier} und die Hälfte von {Geriebener Käse} mit Salz und Pfeffer in einer Schüssel." },
      { icon: "mix", text: "Mische Nudeln, Lauch und Schinken in einer Auflaufform. Gieß die Eiermilch darüber und streu den restlichen Käse darauf." },
      { icon: "oven", text: "Backe den Auflauf 25 Minuten, bis die Eiermilch gestockt und der Käse goldbraun ist.", timer: 1500 },
      { icon: "serve", text: "5 Minuten ruhen lassen, dann portionieren. Dazu passt grüner Salat." }
    ]
  },
  {
    id: "schupfnudeln", name: "Schupfnudeln mit Sauerkraut und Speck", origin: "Österreich", flag: "AT", time: 20,
    colors: ["#E8D2B0", "#F4ECDF", "#C69A6A", "#9FB07E"], kid: "",
    ingredients: [
      ["Schupfnudeln (Kühlregal)", 500, "g", "fresh"], ["Sauerkraut", 400, "g", "fresh"], ["Speckwürfel", 100, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Butterschmalz", 2, "EL", "pantry"], ["Kümmel", 0.5, "TL", "pantry"], ["Schnittlauch", 0.5, "Bund", "veg"]
    ],
    steps: [
      { icon: "chop", text: "Schäle {Zwiebel} und schneide sie in feine Streifen. Lass {Sauerkraut} in einem Sieb abtropfen und drück es leicht aus." },
      { icon: "pan", text: "Erhitze {Butterschmalz} in einer großen Pfanne auf mittlerer bis starker Hitze. Brate {Schupfnudeln (Kühlregal)} 6 Minuten, wende sie öfter, bis sie rundum goldbraun sind. Aus der Pfanne nehmen.", timer: 360 },
      { icon: "pan", text: "Brate {Speckwürfel} und Zwiebel in derselben Pfanne 4 Minuten, bis der Speck knusprig und die Zwiebel weich ist.", timer: 240 },
      { icon: "pan", text: "Gib Sauerkraut und {Kümmel} dazu und brate alles 4 Minuten mit, bis das Kraut heiß ist. Dann die Schupfnudeln wieder dazugeben und 2 Minuten durchschwenken.", timer: 360 },
      { icon: "serve", text: "Schneide {Schnittlauch} in Röllchen und streue ihn über die Schupfnudeln." }
    ]
  },
  {
    id: "forellemuellerin", name: "Forelle Müllerin mit Petersilerdäpfeln", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#D9BC94", "#F4F1EA", "#7F9E5E", "#E9C98E"], kid: "",
    ingredients: [
      ["Forellenfilets mit Haut", 4, "Stk", "meat"], ["Glattes Mehl", 3, "EL", "pantry"], ["Speckige Erdäpfel", 700, "g", "veg"], ["Butter", 50, "g", "fresh"], ["Öl", 2, "EL", "pantry"], ["Zitrone", 1, "Stk", "veg"], ["Petersilie", 1, "Bund", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Speckige Erdäpfel}, schneide große Stücke halb und koche sie in Salzwasser 18 Minuten, bis sie weich sind.", timer: 1080 },
      { icon: "chop", text: "Hacke {Petersilie} fein. Schneide {Zitrone} halb: eine Hälfte in Spalten, die andere auspressen." },
      { icon: "mix", text: "Tupfe {Forellenfilets mit Haut} trocken, prüfe sie mit den Fingern auf Gräten und zieh sie mit einer Pinzette heraus. Salze sie und wende sie in {Glattes Mehl}, überschüssiges Mehl abklopfen." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf mittlerer bis starker Hitze. Lege die Filets mit der Hautseite nach unten hinein und brate sie 3 Minuten, bis die Haut knusprig ist. Wenden und noch 1 Minute braten.", timer: 240 },
      { icon: "pan", text: "Nimm den Fisch heraus. Lass {Butter} in der Pfanne aufschäumen, bis sie hellbraun ist und nussig riecht, und rühr Zitronensaft und die Hälfte der Petersilie ein.", timer: 60 },
      { icon: "mix", text: "Gieß die Erdäpfel ab und schwenk sie mit der restlichen Petersilie und einem Löffel der braunen Butter." },
      { icon: "serve", text: "Forelle mit der Petersilbutter übergießen und mit Erdäpfeln und Zitronenspalten servieren." }
    ]
  },
  {
    id: "wuerstelschlafrock", name: "Würstel im Schlafrock mit Gurkensalat", origin: "Österreich", flag: "AT", time: 15, wait: 20,
    colors: ["#E9C98E", "#F4ECDF", "#C8743F", "#8FAE7F"], kid: "",
    ingredients: [
      ["Blätterteig (Kühlregal)", 1, "Packung", "fresh"], ["Frankfurter Würstel", 6, "Stk", "meat"], ["Geriebener Käse", 60, "g", "fresh"], ["Eier", 1, "Stk", "fresh"], ["Salatgurke", 1, "Stk", "veg"], ["Sauerrahm", 100, "g", "fresh"], ["Dille", 0.5, "Bund", "veg"], ["Apfelessig", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor und lege ein Blech mit Backpapier aus." },
      { icon: "chop", text: "Roll {Blätterteig (Kühlregal)} aus und schneide ihn in 6 gleich breite Streifen. Streu {Geriebener Käse} darauf." },
      { icon: "mix", text: "Wickle {Frankfurter Würstel} jeweils schräg in einen Teigstreifen, sodass sich die Ränder etwas überlappen. Leg sie mit dem Teigende nach unten aufs Blech." },
      { icon: "oven", text: "Verquirle {Eier} und bestreiche den Teig damit. Backe die Würstel 18 bis 20 Minuten, bis der Teig aufgegangen und goldbraun ist.", timer: 1200 },
      { icon: "chop", text: "Hobel {Salatgurke} in dünne Scheiben. Hacke {Dille} fein." },
      { icon: "mix", text: "Verrühre {Sauerrahm}, {Apfelessig}, Dille, Salz und eine Prise Zucker und mische die Gurken darunter." },
      { icon: "serve", text: "Würstel im Schlafrock kurz abkühlen lassen und mit dem Gurkensalat servieren. Dazu passt Senf oder Ketchup." }
    ]
  },
  {
    id: "thaibasilhuhn", name: "Mildes Thai-Basilikum-Huhn mit Reis", origin: "Thailand", flag: "TH", time: 20,
    colors: ["#8FAE7F", "#F5F1E8", "#C8743F", "#E9C98E"], kid: "",
    ingredients: [
      ["Jasminreis", 250, "g", "dry"], ["Hühnerfaschiertes oder Hühnerbrust", 450, "g", "meat"], ["Fisolen", 150, "g", "veg"], ["Knoblauch", 2, "Zehe", "veg"], ["Sojasauce (salzreduziert)", 2, "EL", "pantry"], ["Austernsauce", 1, "EL", "pantry"], ["Brauner Zucker", 1, "TL", "pantry"], ["Thai-Basilikum oder Basilikum", 1, "Bund", "veg"], ["Öl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Wasch {Jasminreis} in einem Sieb, koche ihn mit der eineinhalbfachen Menge Wasser auf und lass ihn mit Deckel auf kleinster Flamme 15 Minuten quellen.", timer: 900 },
      { icon: "chop", text: "Hacke {Hühnerfaschiertes oder Hühnerbrust} fein, wenn du Brust nimmst. Schneide {Fisolen} in 2 cm lange Stücke. Hacke {Knoblauch} fein." },
      { icon: "mix", text: "Verrühre {Sojasauce (salzreduziert)}, {Austernsauce}, {Brauner Zucker} und 2 EL Wasser in einer Tasse." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne oder einem Wok auf starker Hitze. Brate Knoblauch und Fisolen 2 Minuten, dann das Huhn dazu und 5 Minuten krümelig braten, bis es nicht mehr rosa ist.", timer: 420 },
      { icon: "pan", text: "Gieß die Sauce dazu und lass alles 1 Minute einkochen, bis es glänzt. Zupf die Blätter von {Thai-Basilikum oder Basilikum} und rühr sie unter, bis sie zusammenfallen.", timer: 60 },
      { icon: "serve", text: "Mit dem Reis servieren. Wer es scharf mag, gibt bei sich Chiliflocken dazu." }
    ]
  },
  {
    id: "sorrentina", name: "Gnocchi alla Sorrentina", origin: "Italien", flag: "IT", time: 20, wait: 15,
    colors: ["#C9503A", "#F4ECDF", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Gnocchi (Kühlregal)", 800, "g", "fresh"], ["Passierte Paradeiser", 500, "g", "dry"], ["Knoblauch", 1, "Zehe", "veg"], ["Olivenöl", 2, "EL", "pantry"], ["Mozzarella", 2, "Stk", "fresh"], ["Parmesan", 40, "g", "fresh"], ["Basilikum", 0.5, "Bund", "veg"], ["Oregano", 1, "TL", "pantry"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 220 Grad Ober-/Unterhitze vor." },
      { icon: "boil", text: "Erhitze {Olivenöl} in einem Topf auf mittlerer Hitze. Presse {Knoblauch} hinein und brate ihn 1 Minute, bis er duftet. Gieß {Passierte Paradeiser} dazu, würze mit {Oregano} und Salz und lass die Sauce 8 Minuten köcheln.", timer: 540 },
      { icon: "boil", text: "Koche {Gnocchi (Kühlregal)} in Salzwasser, bis sie an der Oberfläche schwimmen, etwa 2 Minuten. Mit einem Schaumlöffel herausheben.", timer: 120 },
      { icon: "mix", text: "Mische die Gnocchi mit der Sauce und den Blättern von {Basilikum} und fülle alles in eine Auflaufform." },
      { icon: "oven", text: "Zupfe {Mozzarella} in Stücke, verteile ihn darauf und reibe {Parmesan} darüber. Backe die Gnocchi 12 bis 15 Minuten, bis der Käse geschmolzen ist und braune Stellen hat.", timer: 900 },
      { icon: "serve", text: "Kurz abkühlen lassen und direkt aus der Form servieren." }
    ]
  },
  {
    id: "kofta", name: "Kofta-Spieße mit Hummus und Fladenbrot", origin: "Libanon", flag: "LB", time: 30,
    colors: ["#B5482F", "#F4ECDF", "#E9C98E", "#7F9E5E"], kid: "",
    ingredients: [
      ["Lammfaschiertes oder Rinderfaschiertes", 450, "g", "meat"], ["Zwiebel", 0.5, "Stk", "veg"], ["Petersilie", 0.5, "Bund", "veg"], ["Kreuzkümmel", 1, "TL", "pantry"], ["Zimt", 0.25, "TL", "pantry"], ["Hummus", 200, "g", "fresh"], ["Fladenbrot", 1, "Stk", "bread"], ["Gurke", 1, "Stk", "veg"], ["Cherryparadeiser", 200, "g", "veg"], ["Naturjoghurt", 150, "g", "fresh"], ["Öl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Reibe {Zwiebel} fein auf der Reibe. Hacke {Petersilie} fein." },
      { icon: "mix", text: "Knete {Lammfaschiertes oder Rinderfaschiertes} mit Zwiebel, der Hälfte der Petersilie, {Kreuzkümmel}, {Zimt} und 1 TL Salz gut durch. Forme mit nassen Händen 10 längliche Würstchen von etwa 10 cm." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf mittlerer bis starker Hitze. Brate die Kofta 8 bis 10 Minuten und wende sie immer wieder, bis sie rundum braun und innen durch sind.", timer: 600 },
      { icon: "chop", text: "Schneide {Gurke} in Würfel und {Cherryparadeiser} in Viertel. Mische beides mit der restlichen Petersilie und einer Prise Salz." },
      { icon: "oven", text: "Wärme {Fladenbrot} 3 Minuten im Ofen oder in einer trockenen Pfanne auf und schneide es in Stücke.", timer: 180 },
      { icon: "serve", text: "Streiche {Hummus} auf die Teller, leg die Kofta darauf und serviere Salat, {Naturjoghurt} und Fladenbrot dazu." }
    ]
  },
  {
    id: "tomatenei", name: "Chinesisches Tomaten-Ei mit Reis", origin: "China", flag: "CN", time: 20,
    colors: ["#D9573E", "#F5F1E8", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Jasminreis", 250, "g", "dry"], ["Eier", 6, "Stk", "fresh"], ["Reife Paradeiser", 4, "Stk", "veg"], ["Frühlingszwiebeln", 2, "Stk", "veg"], ["Ketchup", 2, "EL", "pantry"], ["Sojasauce (salzreduziert)", 1, "TL", "pantry"], ["Zucker", 1, "TL", "pantry"], ["Öl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Wasch {Jasminreis} in einem Sieb, koche ihn mit der eineinhalbfachen Menge Wasser auf und lass ihn mit Deckel auf kleinster Flamme 15 Minuten quellen.", timer: 900 },
      { icon: "chop", text: "Schneide {Reife Paradeiser} in Spalten. Schneide {Frühlingszwiebeln} in Ringe und trenne das Weiße vom Grünen. Verquirle {Eier} mit einer Prise Salz." },
      { icon: "pan", text: "Erhitze die Hälfte von {Öl} in einer Pfanne auf mittlerer Hitze. Gieß die Eier hinein und schieb sie langsam zusammen, bis sie gerade gestockt, aber noch weich sind. Herausnehmen.", timer: 120 },
      { icon: "pan", text: "Erhitze das restliche Öl und brate das Weiße der Frühlingszwiebeln 30 Sekunden. Gib die Paradeiser dazu und brate sie 4 Minuten, bis sie weich werden und Saft ziehen.", timer: 270 },
      { icon: "mix", text: "Rühre {Ketchup}, {Sojasauce (salzreduziert)}, {Zucker} und 3 EL Wasser ein und lass alles 1 Minute köcheln. Gib die Eier zurück und mische sie vorsichtig unter.", timer: 60 },
      { icon: "serve", text: "Über den Reis geben und mit dem Grün der Frühlingszwiebeln bestreuen." }
    ]
  },
  {
    id: "leberkaese", name: "Leberkäse mit Erdäpfelpüree und Spiegelei", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#C69A6A", "#F4ECDF", "#E9C98E", "#9FB07E"], kid: "",
    ingredients: [
      ["Leberkäse in Scheiben", 400, "g", "meat"], ["Mehlige Erdäpfel", 700, "g", "veg"], ["Milch", 150, "ml", "fresh"], ["Butter", 30, "g", "fresh"], ["Eier", 3, "Stk", "fresh"], ["Öl", 2, "EL", "pantry"], ["Essiggurkerl", 4, "Stk", "dry"], ["Schnittlauch", 0.5, "Bund", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Mehlige Erdäpfel}, schneide sie in grobe Stücke und koche sie in Salzwasser 15 bis 18 Minuten, bis sie ganz weich sind.", timer: 1020 },
      { icon: "pan", text: "Erhitze die Hälfte von {Öl} in einer großen Pfanne auf mittlerer Hitze. Brate {Leberkäse in Scheiben} pro Seite 3 Minuten, bis er außen knusprig braun ist. Warm halten.", timer: 360 },
      { icon: "mix", text: "Gieß die Erdäpfel ab. Erwärme {Milch} kurz und stampfe die Erdäpfel mit Milch und {Butter} zu einem cremigen Püree. Mit Salz abschmecken." },
      { icon: "pan", text: "Gib das restliche Öl in die Pfanne und brate {Eier} 3 Minuten als Spiegeleier, bis das Eiweiß ganz fest ist.", timer: 180 },
      { icon: "chop", text: "Schneide {Schnittlauch} in feine Röllchen und {Essiggurkerl} der Länge nach in Viertel." },
      { icon: "serve", text: "Püree und Leberkäse auf die Teller geben, das Spiegelei darauflegen und mit Schnittlauch bestreuen. Die Gurkerl daneben legen." }
    ]
  },
  {
    id: "krautstrudel", name: "Krautstrudel mit Speck", origin: "Österreich", flag: "AT", time: 25, wait: 30,
    colors: ["#E8D2B0", "#F4ECDF", "#9FB07E", "#C69A6A"], kid: "",
    ingredients: [
      ["Strudelteig (Kühlregal)", 1, "Packung", "fresh"], ["Weißkraut", 500, "g", "veg"], ["Speckwürfel", 100, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Kümmel", 0.5, "TL", "pantry"], ["Sauerrahm", 125, "g", "fresh"], ["Butter", 40, "g", "fresh"], ["Eier", 1, "Stk", "fresh"]
    ],
    steps: [
      { icon: "chop", text: "Entferne den harten Strunk von {Weißkraut} und schneide das Kraut in feine Streifen von etwa 3 mm. Schäle {Zwiebel} und hacke sie fein." },
      { icon: "pan", text: "Brate {Speckwürfel} in einer großen Pfanne auf mittlerer Hitze 3 Minuten, bis sie Fett abgeben. Gib Zwiebel dazu und brate sie 2 Minuten glasig.", timer: 300 },
      { icon: "pan", text: "Gib das Kraut und {Kümmel} dazu, salze und pfeffere es und brate alles unter Rühren 10 Minuten, bis das Kraut weich und leicht gebräunt ist. Abkühlen lassen und {Sauerrahm} unterrühren.", timer: 600 },
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor und lege ein Blech mit Backpapier aus. Schmilz {Butter} in einem kleinen Topf." },
      { icon: "mix", text: "Leg zwei Blätter von {Strudelteig (Kühlregal)} übereinander auf ein Küchentuch und bestreiche sie mit Butter. Verteile die Füllung auf dem unteren Drittel, lass rundum 3 cm Rand frei, schlag die Seiten ein und roll den Strudel mithilfe des Tuchs auf." },
      { icon: "oven", text: "Leg den Strudel mit der Naht nach unten aufs Blech, bestreiche ihn mit verquirltem {Eier} und backe ihn 25 bis 30 Minuten, bis er goldbraun und knusprig ist.", timer: 1800 },
      { icon: "serve", text: "5 Minuten abkühlen lassen und in Stücke schneiden. Dazu passt ein Joghurt-Schnittlauch-Dip." }
    ]
  },
  {
    id: "knoedelmitei", name: "Geröstete Knödel mit Ei und Vogerlsalat", origin: "Österreich", flag: "AT", time: 20,
    colors: ["#E9C98E", "#F4ECDF", "#8FAE7F", "#C8743F"], kid: "",
    ingredients: [
      ["Semmelknödel (fertig)", 4, "Stk", "fresh"], ["Eier", 4, "Stk", "fresh"], ["Milch", 3, "EL", "fresh"], ["Butterschmalz", 2, "EL", "pantry"], ["Schnittlauch", 0.5, "Bund", "veg"], ["Vogerlsalat", 100, "g", "veg"], ["Kürbiskernöl", 2, "EL", "pantry"], ["Apfelessig", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Schneide {Semmelknödel (fertig)} in 1 cm dicke Scheiben und dann in Würfel. Schneide {Schnittlauch} in feine Röllchen." },
      { icon: "pan", text: "Erhitze {Butterschmalz} in einer großen Pfanne auf mittlerer Hitze. Röste die Knödelwürfel 6 bis 8 Minuten, wende sie dabei öfter, bis sie rundum goldbraun und knusprig sind.", timer: 480 },
      { icon: "mix", text: "Verquirle {Eier} mit {Milch} und einer Prise Salz." },
      { icon: "pan", text: "Gieß die Eier über die Knödel und schieb alles 2 Minuten langsam zusammen, bis das Ei gestockt, aber noch saftig ist. Den halben Schnittlauch unterheben.", timer: 120 },
      { icon: "mix", text: "Wasche {Vogerlsalat} gut und schleudere ihn trocken. Verrühre {Apfelessig}, {Kürbiskernöl}, 1 EL Wasser und eine Prise Salz und mische den Salat damit an." },
      { icon: "serve", text: "Knödel mit Ei auf die Teller geben, mit dem restlichen Schnittlauch bestreuen und den Salat dazu servieren." }
    ]
  },
  {
    id: "reisauflauf", name: "Apfel-Reisauflauf", origin: "Österreich", flag: "AT", time: 20, wait: 35,
    colors: ["#E9C98E", "#F4ECDF", "#D99C8A", "#C69A6A"], kid: "",
    ingredients: [
      ["Milchreis", 200, "g", "dry"], ["Milch", 800, "ml", "fresh"], ["Äpfel", 2, "Stk", "veg"], ["Eier", 2, "Stk", "fresh"], ["Zucker", 40, "g", "pantry"], ["Vanillezucker", 1, "Packung", "pantry"], ["Zimt", 1, "TL", "pantry"], ["Butter", 20, "g", "fresh"]
    ],
    steps: [
      { icon: "boil", text: "Bring {Milch} mit {Vanillezucker} und einer Prise Salz in einem mittleren Topf zum Kochen. Rühre {Milchreis} ein und lass ihn auf kleinster Flamme mit Deckel 20 Minuten quellen. Ab und zu umrühren, damit nichts anbrennt.", timer: 1200 },
      { icon: "chop", text: "Heize den Ofen auf 180 Grad Ober-/Unterhitze vor. Fette eine Auflaufform mit etwas von {Butter} ein. Schäle {Äpfel}, entferne das Kerngehäuse und schneide sie in dünne Spalten." },
      { icon: "mix", text: "Trenne {Eier}. Rühre die Dotter und die Hälfte von {Zucker} unter den etwas abgekühlten Milchreis." },
      { icon: "mix", text: "Schlag das Eiweiß mit dem restlichen Zucker steif und heb es vorsichtig unter den Reis." },
      { icon: "oven", text: "Fülle die Hälfte des Reises in die Form, leg die Apfelspalten darauf und streu {Zimt} darüber. Den restlichen Reis darauf verteilen und mit Butterflocken belegen. 30 bis 35 Minuten backen, bis die Oberfläche goldbraun ist.", timer: 2100 },
      { icon: "serve", text: "Kurz abkühlen lassen und warm servieren, gerne mit Apfelmus oder Kompott." }
    ]
  },
  {
    id: "kohlsprossengnocchi", name: "Gnocchi-Pfanne mit Kohlsprossen und Speck", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#7F9E5E", "#F4ECDF", "#E9C98E", "#C8743F"], kid: "",
    ingredients: [
      ["Gnocchi (Kühlregal)", 600, "g", "fresh"], ["Kohlsprossen", 400, "g", "veg"], ["Speckwürfel", 100, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Schlagobers", 150, "ml", "fresh"], ["Parmesan", 40, "g", "fresh"], ["Öl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Putze {Kohlsprossen}: schneide den Strunk ab, entferne welke Blätter und halbiere sie. Schäle {Zwiebel} und schneide sie in feine Streifen." },
      { icon: "boil", text: "Koche die Kohlsprossen in Salzwasser 5 Minuten vor, bis sie fast weich sind. Abgießen.", timer: 300 },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf mittlerer bis starker Hitze. Brate {Gnocchi (Kühlregal)} 6 Minuten, bis sie rundum goldbraun sind. Aus der Pfanne nehmen.", timer: 360 },
      { icon: "pan", text: "Brate {Speckwürfel} und Zwiebel in derselben Pfanne 3 Minuten. Gib die Kohlsprossen mit der Schnittfläche nach unten dazu und brate sie 4 Minuten, bis sie Farbe bekommen.", timer: 420 },
      { icon: "boil", text: "Gieß {Schlagobers} dazu, gib die Gnocchi zurück und lass alles 2 Minuten köcheln, bis die Sauce cremig ist. Mit Salz und Pfeffer abschmecken.", timer: 120 },
      { icon: "serve", text: "Reibe {Parmesan} darüber und serviere die Pfanne gleich." }
    ]
  },
  {
    id: "ofensaibling", name: "Saibling vom Blech mit Kräuter-Erdäpfeln", origin: "Österreich", flag: "AT", time: 20, wait: 30,
    colors: ["#E39B4F", "#F4F1EA", "#7F9E5E", "#E9C98E"], kid: "",
    ingredients: [
      ["Saiblingsfilets mit Haut", 4, "Stk", "meat"], ["Kleine Erdäpfel (Drillinge)", 700, "g", "veg"], ["Karotten", 3, "Stk", "veg"], ["Olivenöl", 3, "EL", "pantry"], ["Zitrone", 1, "Stk", "veg"], ["Dille oder Petersilie", 0.5, "Bund", "veg"], ["Butter", 20, "g", "fresh"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor. Lege ein Backblech mit Backpapier aus." },
      { icon: "chop", text: "Wasche {Kleine Erdäpfel (Drillinge)} und halbiere sie. Schäle {Karotten} und schneide sie schräg in 1 cm dicke Scheiben." },
      { icon: "oven", text: "Mische Erdäpfel und Karotten auf dem Blech mit {Olivenöl} und Salz. Backe alles 20 Minuten, bis die Erdäpfel fast weich sind.", timer: 1200 },
      { icon: "chop", text: "Schneide {Zitrone} in dünne Scheiben. Tupfe {Saiblingsfilets mit Haut} trocken, fahre mit den Fingern darüber und zieh Gräten mit einer Pinzette heraus. Salze die Filets." },
      { icon: "oven", text: "Schiebe das Gemüse zur Seite, lege die Filets mit der Haut nach unten in die Mitte, Zitronenscheiben und Butterflöckchen von {Butter} darauf. Noch 10 Minuten backen, bis der Fisch sich leicht mit der Gabel zerteilen lässt.", timer: 600 },
      { icon: "serve", text: "Hacke {Dille oder Petersilie} fein, streu sie über Fisch und Erdäpfel und serviere alles direkt vom Blech." }
    ]
  },
  {
    id: "fischcurry", name: "Mildes Fisch-Kokos-Curry mit Reis", origin: "Indien", flag: "IN", time: 25,
    colors: ["#E9C98E", "#F5F1E8", "#8FAE7F", "#D98E5A"], kid: "",
    ingredients: [
      ["Basmatireis", 250, "g", "dry"], ["Weißfischfilet (z. B. Kabeljau)", 400, "g", "meat"], ["Kokosmilch", 400, "ml", "dry"], ["Passierte Paradeiser", 200, "g", "dry"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 2, "Zehe", "veg"], ["Ingwer", 2, "cm", "veg"], ["Milde Currypaste oder Currypulver", 2, "TL", "pantry"], ["Erbsen", 150, "g", "frozen"], ["Öl", 1, "EL", "pantry"], ["Limette", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "rice", text: "Koche {Basmatireis} nach Packungsangabe, etwa 12 Minuten.", timer: 720 },
      { icon: "chop", text: "Schäle {Zwiebel} und hacke sie fein. Presse {Knoblauch}. Schäle {Ingwer} mit einem Teelöffel und reibe ihn fein. Schneide {Weißfischfilet (z. B. Kabeljau)} in 3 cm große Stücke." },
      { icon: "pan", text: "Erhitze {Öl} in einem breiten Topf auf mittlerer Hitze. Brate die Zwiebel 3 Minuten glasig, dann Knoblauch, Ingwer und {Milde Currypaste oder Currypulver} 1 Minute, bis es duftet.", timer: 240 },
      { icon: "boil", text: "Gieß {Kokosmilch} und {Passierte Paradeiser} dazu und lass die Sauce 5 Minuten köcheln. Mit Salz abschmecken.", timer: 300 },
      { icon: "boil", text: "Leg den Fisch und {Erbsen} in die Sauce und lass alles mit Deckel auf kleiner Flamme 5 Minuten ziehen, bis der Fisch weiß ist und leicht zerfällt. Nicht mehr umrühren, damit er ganz bleibt.", timer: 300 },
      { icon: "serve", text: "Schneide {Limette} in Spalten und serviere das Curry mit Reis und Limette zum Beträufeln." }
    ]
  },
  {
    id: "gyozapfanne", name: "Knusprige Gyoza-Pfanne mit Gemüse", origin: "Japan", flag: "JP", time: 20,
    colors: ["#E9C98E", "#F5F1E8", "#8FAE7F", "#C8743F"], kid: "",
    ingredients: [
      ["Gyoza mit Huhn oder Gemüse (TK)", 600, "g", "frozen"], ["Pak Choi", 2, "Stk", "veg"], ["Karotten", 2, "Stk", "veg"], ["Öl", 2, "EL", "pantry"], ["Sojasauce (salzreduziert)", 3, "EL", "pantry"], ["Reisessig", 1, "EL", "pantry"], ["Sesam", 1, "EL", "pantry"], ["Sushi- oder Jasminreis", 150, "g", "dry"]
    ],
    steps: [
      { icon: "rice", text: "Koche {Sushi- oder Jasminreis} mit der eineinhalbfachen Menge Wasser auf und lass ihn mit Deckel auf kleinster Flamme 15 Minuten quellen.", timer: 900 },
      { icon: "chop", text: "Schneide {Pak Choi} der Länge nach in Viertel und wasche ihn gut. Schäle {Karotten} und schneide sie in dünne Stifte." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen beschichteten Pfanne mit Deckel auf mittlerer bis starker Hitze. Leg {Gyoza mit Huhn oder Gemüse (TK)} mit der flachen Seite nach unten hinein und brate sie 3 Minuten, bis die Unterseite goldbraun ist.", timer: 180 },
      { icon: "boil", text: "Gieß 100 ml Wasser dazu, leg Karotten und Pak Choi um die Gyoza, Deckel drauf und alles 6 Minuten dämpfen, bis das Wasser verdampft und die Teigtaschen glasig sind.", timer: 360 },
      { icon: "mix", text: "Verrühre {Sojasauce (salzreduziert)} und {Reisessig} zu einer Dip-Sauce." },
      { icon: "serve", text: "Gyoza und Gemüse mit Reis anrichten, mit {Sesam} bestreuen und die Sauce zum Dippen dazustellen." }
    ]
  },
  {
    id: "enchiladas", name: "Enchiladas mit Huhn, Bohnen und Käse", origin: "Mexiko", flag: "MX", time: 25, wait: 20,
    colors: ["#C9503A", "#F4ECDF", "#E9C98E", "#7F9E5E"], kid: "",
    ingredients: [
      ["Weizentortillas", 6, "Stk", "bread"], ["Hühnerbrust", 350, "g", "meat"], ["Schwarze Bohnen (Dose)", 1, "Dose", "dry"], ["Mais (Dose)", 150, "g", "dry"], ["Passierte Paradeiser", 500, "g", "dry"], ["Kreuzkümmel", 1, "TL", "pantry"], ["Paprikapulver edelsüß", 1, "TL", "pantry"], ["Geriebener Käse", 150, "g", "fresh"], ["Sauerrahm", 125, "g", "fresh"], ["Öl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor." },
      { icon: "chop", text: "Schneide {Hühnerbrust} in kleine Würfel von etwa 1 cm. Gieß {Schwarze Bohnen (Dose)} und {Mais (Dose)} in ein Sieb und spül sie ab." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf starker Hitze. Brate das Huhn 5 Minuten, bis es nicht mehr rosa ist. Würze mit {Kreuzkümmel}, {Paprikapulver edelsüß} und Salz, gib Bohnen, Mais und 4 EL von {Passierte Paradeiser} dazu und vermische alles.", timer: 300 },
      { icon: "mix", text: "Würze die restlichen Paradeiser mit Salz und streich ein Drittel davon in eine Auflaufform. Verteile die Füllung auf {Weizentortillas}, streu etwas von {Geriebener Käse} darauf und roll sie auf." },
      { icon: "oven", text: "Leg die Rollen mit der Naht nach unten in die Form, gieß die restliche Paradeisersauce darüber und streu den übrigen Käse darauf. 18 bis 20 Minuten backen, bis der Käse goldbraun blubbert.", timer: 1200 },
      { icon: "serve", text: "Mit je einem Klecks {Sauerrahm} servieren. Fürs leichtere Essen die Rollen halbieren." }
    ]
  },
  {
    id: "moussaka", name: "Schnelle Erdäpfel-Moussaka", origin: "Griechenland", flag: "GR", time: 30, wait: 30,
    colors: ["#7A4E33", "#F4ECDF", "#E9C98E", "#8C3A5B"], kid: "",
    ingredients: [
      ["Melanzani", 1, "Stk", "veg"], ["Festkochende Erdäpfel", 500, "g", "veg"], ["Lammfaschiertes oder Rinderfaschiertes", 400, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 1, "Zehe", "veg"], ["Passierte Paradeiser", 400, "g", "dry"], ["Zimt", 0.5, "TL", "pantry"], ["Griechischer Joghurt", 250, "g", "fresh"], ["Eier", 1, "Stk", "fresh"], ["Geriebener Käse", 60, "g", "fresh"], ["Olivenöl", 3, "EL", "pantry"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor. Schneide {Melanzani} und geschälte {Festkochende Erdäpfel} in 5 mm dünne Scheiben. Leg beides auf ein Blech mit Backpapier, bestreiche es mit {Olivenöl}, salze es und backe es 15 Minuten vor.", timer: 900 },
      { icon: "chop", text: "Schäle {Zwiebel} und hacke sie fein. Presse {Knoblauch}." },
      { icon: "pan", text: "Brate {Lammfaschiertes oder Rinderfaschiertes} in einer großen Pfanne auf starker Hitze 5 Minuten krümelig. Gib Zwiebel und Knoblauch dazu und brate sie 2 Minuten mit.", timer: 420 },
      { icon: "boil", text: "Rühre {Passierte Paradeiser} und {Zimt} ein, salze und pfeffere und lass die Sauce 8 Minuten einköcheln, bis sie dick ist.", timer: 480 },
      { icon: "mix", text: "Verrühre {Griechischer Joghurt}, {Eier} und die Hälfte von {Geriebener Käse} mit einer Prise Salz." },
      { icon: "oven", text: "Schichte in einer Auflaufform Erdäpfel, Fleischsauce und Melanzani übereinander. Streich die Joghurtcreme darauf und streu den restlichen Käse darüber. 25 bis 30 Minuten backen, bis die Oberfläche goldbraun ist.", timer: 1800 },
      { icon: "serve", text: "10 Minuten ruhen lassen, dann in Stücke schneiden." }
    ]
  },
  {
    id: "cevapcici", name: "Ćevapčići mit Petersilerdäpfeln und Zwiebelsenf", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#7A4E33", "#F4ECDF", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Gemischtes Faschiertes", 500, "g", "meat"], ["Knoblauch", 2, "Zehe", "veg"], ["Paprikapulver edelsüß", 1, "TL", "pantry"], ["Natron", 0.25, "TL", "pantry"], ["Kleine Erdäpfel (Drillinge)", 700, "g", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Senf", 3, "EL", "pantry"], ["Petersilie", 0.5, "Bund", "veg"], ["Butter", 20, "g", "fresh"], ["Öl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Koche {Kleine Erdäpfel (Drillinge)} mit Schale in Salzwasser 18 Minuten, bis sie weich sind.", timer: 1080 },
      { icon: "mix", text: "Presse {Knoblauch} zu {Gemischtes Faschiertes}. Gib {Paprikapulver edelsüß}, {Natron}, 1 TL Salz und 3 EL kaltes Wasser dazu und knete alles 2 Minuten kräftig durch, bis die Masse klebrig ist." },
      { icon: "chop", text: "Forme mit nassen Händen etwa 18 fingerdicke Röllchen von 7 cm Länge. Schäle {Zwiebel} und hacke sie sehr fein." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf mittlerer bis starker Hitze. Brate die Ćevapčići 8 bis 10 Minuten und wende sie immer wieder, bis sie rundum braun und innen durch sind.", timer: 600 },
      { icon: "mix", text: "Rühre die Hälfte der Zwiebel unter {Senf}. Hacke {Petersilie} fein." },
      { icon: "mix", text: "Gieß die Erdäpfel ab, halbiere sie und schwenk sie mit {Butter}, Petersilie und Salz." },
      { icon: "serve", text: "Ćevapčići mit den Erdäpfeln, dem Zwiebelsenf und der restlichen rohen Zwiebel servieren." }
    ]
  },
  {
    id: "kohlrabigratin", name: "Kohlrabi-Erdäpfel-Gratin mit Schinken", origin: "Österreich", flag: "AT", time: 20, wait: 40,
    colors: ["#E8D2B0", "#F4ECDF", "#9FB07E", "#D99C8A"], kid: "",
    ingredients: [
      ["Kohlrabi", 2, "Stk", "veg"], ["Festkochende Erdäpfel", 500, "g", "veg"], ["Kochschinken", 120, "g", "meat"], ["Schlagobers", 250, "ml", "fresh"], ["Milch", 150, "ml", "fresh"], ["Knoblauch", 1, "Zehe", "veg"], ["Geriebener Käse", 100, "g", "fresh"], ["Butter", 1, "EL", "fresh"], ["Muskatnuss", 0, "", "pantry"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 190 Grad Ober-/Unterhitze vor. Fette eine Auflaufform mit {Butter} ein." },
      { icon: "chop", text: "Schäle {Kohlrabi} und {Festkochende Erdäpfel} und hobel oder schneide beides in 3 mm dünne Scheiben. Schneide {Kochschinken} in Streifen." },
      { icon: "boil", text: "Gib {Schlagobers} und {Milch} in einen Topf, presse {Knoblauch} dazu und würze mit 1 TL Salz, Pfeffer und etwas {Muskatnuss}. Kurz aufkochen lassen." },
      { icon: "mix", text: "Schichte Kohlrabi, Erdäpfel und Schinken dachziegelartig in die Form. Gieß die heiße Rahmmilch darüber, sie soll das Gemüse fast bedecken." },
      { icon: "oven", text: "Streu {Geriebener Käse} darüber und backe das Gratin 35 bis 40 Minuten, bis das Gemüse weich ist (Messerprobe) und der Käse goldbraun.", timer: 2400 },
      { icon: "serve", text: "10 Minuten ruhen lassen, damit die Sauce etwas fester wird. Dazu passt grüner Salat." }
    ]
  },
  {
    id: "gebackenerkarfiol", name: "Gebackener Karfiol mit Sauce Tartare", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#E9C98E", "#F4ECDF", "#8FAE7F", "#C8743F"], kid: "",
    ingredients: [
      ["Karfiol", 1, "Stk", "veg"], ["Eier", 2, "Stk", "fresh"], ["Glattes Mehl", 4, "EL", "pantry"], ["Semmelbrösel", 120, "g", "bread"], ["Öl zum Herausbacken", 200, "ml", "pantry"], ["Mayonnaise", 3, "EL", "pantry"], ["Naturjoghurt", 4, "EL", "fresh"], ["Essiggurkerl", 3, "Stk", "dry"], ["Zitrone", 1, "Stk", "veg"], ["Petersilerdäpfel oder Reis als Beilage", 500, "g", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Koche {Petersilerdäpfel oder Reis als Beilage} nach Wunsch: Erdäpfel geschält 18 Minuten in Salzwasser oder Reis nach Packung.", timer: 1080 },
      { icon: "chop", text: "Teile {Karfiol} in mundgerechte Röschen. Koche sie in Salzwasser 4 Minuten vor, bis sie bissfest sind, und lass sie in einem Sieb gut abtropfen und abkühlen.", timer: 240 },
      { icon: "mix", text: "Stell drei tiefe Teller auf: {Glattes Mehl}, verquirlte {Eier} mit einer Prise Salz und {Semmelbrösel}. Wende die Röschen nacheinander darin." },
      { icon: "pan", text: "Erhitze {Öl zum Herausbacken} in einer tiefen Pfanne auf mittlerer Hitze, bis an einem Holzlöffelstiel kleine Bläschen aufsteigen. Back die Röschen portionsweise 3 bis 4 Minuten rundum goldbraun. Auf Küchenpapier abtropfen lassen.", timer: 240 },
      { icon: "mix", text: "Hacke {Essiggurkerl} fein und verrühre sie mit {Mayonnaise}, {Naturjoghurt} und etwas Saft von {Zitrone} zur Sauce Tartare." },
      { icon: "serve", text: "Karfiol mit Sauce Tartare, Zitronenspalten und der Beilage servieren." }
    ]
  },
  {
    id: "wienerschnitzel", name: "Wiener Schnitzel vom Schwein mit Erdäpfel-Gurken-Salat", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#D9A066", "#F4ECDF", "#8FAE7F", "#E9C98E"], kid: "",
    ingredients: [
      ["Schweinsschnitzel", 450, "g", "meat"], ["Eier", 2, "Stk", "fresh"], ["Glattes Mehl", 4, "EL", "pantry"], ["Semmelbrösel", 120, "g", "bread"], ["Butterschmalz", 150, "g", "pantry"], ["Speckige Erdäpfel", 500, "g", "veg"], ["Salatgurke", 0.5, "Stk", "veg"], ["Apfelessig", 3, "EL", "pantry"], ["Zitrone", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Koche {Speckige Erdäpfel} mit Schale in Salzwasser 20 Minuten, bis sie weich sind.", timer: 1200 },
      { icon: "chop", text: "Leg {Schweinsschnitzel} zwischen Frischhaltefolie und klopf sie 4 mm dünn. Salze sie auf beiden Seiten." },
      { icon: "mix", text: "Stell drei tiefe Teller auf: {Glattes Mehl}, mit einer Gabel verquirlte {Eier} und {Semmelbrösel}. Wende jedes Schnitzel in Mehl, zieh es durchs Ei und leg es locker in die Brösel. Nicht festdrücken, dann wird die Panier schön wellig." },
      { icon: "pan", text: "Erhitze {Butterschmalz} in einer großen Pfanne auf mittlerer bis starker Hitze, etwa 1 cm hoch. Back die Schnitzel pro Seite 2 bis 3 Minuten goldbraun und schwenk die Pfanne dabei leicht, damit Fett über die Oberseite schwappt. Auf Küchenpapier abtropfen lassen.", timer: 300 },
      { icon: "chop", text: "Schäle die warmen Erdäpfel und schneide sie in dünne Scheiben. Hobel {Salatgurke} dünn dazu. Mische alles mit {Apfelessig}, 3 EL warmem Wasser, Salz und Pfeffer." },
      { icon: "serve", text: "Schnitzel mit Spalten von {Zitrone} und dem Salat servieren." }
    ]
  },
  {
    id: "spaetzleauflauf", name: "Spinat-Spätzle-Auflauf mit Käse", origin: "Österreich", flag: "AT", time: 15, wait: 20,
    colors: ["#7F9E5E", "#F4ECDF", "#E9C98E", "#C8743F"], kid: "",
    ingredients: [
      ["Spätzle (Kühlregal)", 500, "g", "fresh"], ["Blattspinat (TK)", 300, "g", "frozen"], ["Zwiebel", 1, "Stk", "veg"], ["Schlagobers", 200, "ml", "fresh"], ["Eier", 2, "Stk", "fresh"], ["Bergkäse", 150, "g", "fresh"], ["Butter", 1, "EL", "fresh"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor. Taue {Blattspinat (TK)} in einem Topf mit 3 EL Wasser 5 Minuten auf, dann gut ausdrücken.", timer: 300 },
      { icon: "chop", text: "Schäle {Zwiebel} und hacke sie fein. Reibe {Bergkäse} grob." },
      { icon: "pan", text: "Lass {Butter} in einer Pfanne schmelzen und dünste die Zwiebel 3 Minuten glasig. Gib den Spinat dazu und würze mit Salz und Pfeffer.", timer: 180 },
      { icon: "mix", text: "Verquirle {Schlagobers} und {Eier} mit einer Prise Salz. Mische {Spätzle (Kühlregal)}, Spinat und die Hälfte des Käses in einer Auflaufform." },
      { icon: "oven", text: "Gieß die Eiersahne darüber, streu den restlichen Käse darauf und backe den Auflauf 20 Minuten, bis er gestockt und oben goldbraun ist.", timer: 1200 },
      { icon: "serve", text: "Kurz ruhen lassen und servieren. Dazu passt Tomatensalat." }
    ]
  },
  {
    id: "putenspiesse", name: "Putenspießchen mit Petersilreis und Joghurtsauce", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#E9C98E", "#F4ECDF", "#8FAE7F", "#C8743F"], kid: "",
    ingredients: [
      ["Putenbrust", 450, "g", "meat"], ["Zucchini", 1, "Stk", "veg"], ["Olivenöl", 3, "EL", "pantry"], ["Zitrone", 1, "Stk", "veg"], ["Langkornreis", 200, "g", "dry"], ["Petersilie", 1, "Bund", "veg"], ["Naturjoghurt", 200, "g", "fresh"], ["Knoblauch", 1, "Zehe", "veg"], ["Holzspieße", 8, "Stk", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Koche {Langkornreis} nach Packung in Salzwasser, etwa 12 Minuten.", timer: 720 },
      { icon: "chop", text: "Schneide {Putenbrust} in 3 cm große Würfel. Schneide {Zucchini} in 1 cm dicke Scheiben und diese halbieren." },
      { icon: "mix", text: "Mische Pute und Zucchini mit 2 EL von {Olivenöl}, abgeriebener Schale und etwas Saft von {Zitrone}, Salz und Pfeffer. Stecke alles abwechselnd auf {Holzspieße}." },
      { icon: "pan", text: "Erhitze das restliche Öl in einer großen Pfanne auf mittlerer bis starker Hitze. Brate die Spieße 8 bis 10 Minuten, wende sie dabei, bis das Fleisch rundum gebräunt und innen nicht mehr rosa ist.", timer: 600 },
      { icon: "mix", text: "Hacke {Petersilie} fein und mische die Hälfte unter den Reis. Verrühre {Naturjoghurt} mit gepresstem {Knoblauch}, Salz und der restlichen Petersilie." },
      { icon: "serve", text: "Spieße mit Petersilreis und Joghurtsauce servieren." }
    ]
  },
  {
    id: "bamigoreng", name: "Mildes Bami Goreng mit Huhn", origin: "Indonesien", flag: "ID", time: 25,
    colors: ["#C8743F", "#F5F1E8", "#8FAE7F", "#E9C98E"], kid: "",
    ingredients: [
      ["Mie-Nudeln", 250, "g", "dry"], ["Hühnerbrust", 350, "g", "meat"], ["Karotten", 2, "Stk", "veg"], ["Chinakohl", 0.25, "Stk", "veg"], ["Frühlingszwiebeln", 2, "Stk", "veg"], ["Knoblauch", 2, "Zehe", "veg"], ["Eier", 2, "Stk", "fresh"], ["Süße Sojasauce (Kecap Manis)", 3, "EL", "pantry"], ["Sojasauce (salzreduziert)", 1, "EL", "pantry"], ["Öl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Koche {Mie-Nudeln} nach Packung, meist 4 Minuten. Abgießen und kalt abspülen, damit sie nicht kleben.", timer: 240 },
      { icon: "chop", text: "Schneide {Hühnerbrust} in dünne Streifen. Schäle {Karotten} und schneide sie in feine Stifte. Schneide {Chinakohl} in Streifen und {Frühlingszwiebeln} in Ringe. Hacke {Knoblauch} fein." },
      { icon: "pan", text: "Erhitze {Öl} in einem Wok oder einer großen Pfanne auf starker Hitze. Brate das Huhn 4 Minuten, bis es nicht mehr rosa ist, und schieb es an den Rand.", timer: 240 },
      { icon: "pan", text: "Brate Knoblauch und Karotten 2 Minuten, dann Chinakohl und das Weiße der Frühlingszwiebeln 2 Minuten. Schlag {Eier} in die Mitte und rühr sie 1 Minute, bis sie stocken.", timer: 300 },
      { icon: "pan", text: "Gib die Nudeln, {Süße Sojasauce (Kecap Manis)} und {Sojasauce (salzreduziert)} dazu und schwenk alles 2 Minuten, bis es heiß ist und glänzt.", timer: 120 },
      { icon: "serve", text: "Mit dem Grün der Frühlingszwiebeln bestreuen und servieren." }
    ]
  },
  {
    id: "pide", name: "Pide mit Spinat und Feta", origin: "Türkei", flag: "TR", time: 20, wait: 15,
    colors: ["#E9C98E", "#F4ECDF", "#7F9E5E", "#C8743F"], kid: "",
    ingredients: [
      ["Pizzateig (Kühlregal)", 1, "Packung", "fresh"], ["Babyspinat", 150, "g", "veg"], ["Feta", 150, "g", "fresh"], ["Mozzarella", 1, "Stk", "fresh"], ["Zwiebel", 0.5, "Stk", "veg"], ["Eier", 3, "Stk", "fresh"], ["Olivenöl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 220 Grad Ober-/Unterhitze vor. Lege ein Blech mit Backpapier aus." },
      { icon: "chop", text: "Hacke {Babyspinat} grob. Schäle {Zwiebel} und hacke sie fein. Zerbrösel {Feta} und zupf {Mozzarella} klein." },
      { icon: "pan", text: "Brate die Zwiebel in {Olivenöl} 2 Minuten glasig, gib den Spinat dazu und lass ihn 1 Minute zusammenfallen. Leicht salzen.", timer: 180 },
      { icon: "mix", text: "Rolle {Pizzateig (Kühlregal)} aus und schneide ihn in 3 längliche Stücke. Verteile Spinat, Feta und Mozzarella darauf, lass rundum 2 cm Rand frei und klappe die Ränder schiffchenförmig nach innen, die Enden zusammendrücken." },
      { icon: "oven", text: "Backe die Pide 10 Minuten. Dann je ein Ei von {Eier} in die Mitte schlagen und noch 4 bis 5 Minuten backen, bis das Eiweiß fest und der Teig goldbraun ist.", timer: 900 },
      { icon: "serve", text: "In Stücke schneiden und warm servieren." }
    ]
  },
  {
    id: "fiskgratang", name: "Schwedischer Fischauflauf mit Erdäpfelpüree", origin: "Schweden", flag: "SE", time: 25, wait: 20,
    colors: ["#F4ECDF", "#E9C98E", "#8FAE7F", "#D99C8A"], kid: "",
    ingredients: [
      ["Weißfischfilet (z. B. Kabeljau)", 450, "g", "meat"], ["Mehlige Erdäpfel", 700, "g", "veg"], ["Milch", 150, "ml", "fresh"], ["Butter", 30, "g", "fresh"], ["Erbsen", 150, "g", "frozen"], ["Schlagobers", 150, "ml", "fresh"], ["Dille", 0.5, "Bund", "veg"], ["Zitrone", 0.5, "Stk", "veg"], ["Geriebener Käse", 60, "g", "fresh"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Mehlige Erdäpfel}, schneide sie in Stücke und koche sie in Salzwasser 15 Minuten weich.", timer: 900 },
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor. Schneide {Weißfischfilet (z. B. Kabeljau)} in große Stücke und leg sie mit {Erbsen} in eine Auflaufform. Salzen." },
      { icon: "mix", text: "Hacke {Dille} fein. Verrühre {Schlagobers} mit der Dille, dem Saft von {Zitrone} und einer Prise Salz und gieß es über den Fisch." },
      { icon: "mix", text: "Gieß die Erdäpfel ab und stampfe sie mit {Milch} und {Butter} zu einem cremigen Püree." },
      { icon: "oven", text: "Verteile das Püree über dem Fisch, streu {Geriebener Käse} darauf und backe alles 20 Minuten, bis die Oberfläche goldbraun ist und der Fisch gar.", timer: 1200 },
      { icon: "serve", text: "5 Minuten stehen lassen und servieren." }
    ]
  },
  {
    id: "japchae", name: "Japchae – Glasnudeln mit Rind und Gemüse", origin: "Korea", flag: "KR", time: 30,
    colors: ["#7A4E33", "#F5F1E8", "#8FAE7F", "#E39B4F"], kid: "",
    ingredients: [
      ["Süßkartoffel-Glasnudeln", 200, "g", "dry"], ["Rindfleisch zum Kurzbraten", 250, "g", "meat"], ["Babyspinat", 100, "g", "veg"], ["Karotten", 2, "Stk", "veg"], ["Champignons", 150, "g", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 2, "Zehe", "veg"], ["Sojasauce (salzreduziert)", 4, "EL", "pantry"], ["Brauner Zucker", 1, "EL", "pantry"], ["Sesamöl", 2, "EL", "pantry"], ["Sesam", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Koche {Süßkartoffel-Glasnudeln} nach Packung, meist 6 Minuten, bis sie weich und glasig sind. Abgießen, kalt abspülen und mit einer Schere zwei-, dreimal durchschneiden.", timer: 360 },
      { icon: "chop", text: "Schneide {Rindfleisch zum Kurzbraten} in dünne Streifen. Schäle {Karotten} und schneide sie in feine Stifte. Schneide {Champignons} in Scheiben und {Zwiebel} in Streifen. Presse {Knoblauch}." },
      { icon: "mix", text: "Verrühre {Sojasauce (salzreduziert)}, {Brauner Zucker}, die Hälfte von {Sesamöl} und den Knoblauch. Misch 2 EL davon unter das Fleisch." },
      { icon: "pan", text: "Erhitze das restliche Sesamöl in einer großen Pfanne auf starker Hitze. Brate das Fleisch 2 Minuten, nimm es heraus. Brate dann Zwiebel, Karotten und Pilze 4 Minuten, bis sie weich sind.", timer: 360 },
      { icon: "pan", text: "Gib Nudeln, {Babyspinat}, Fleisch und die restliche Sauce dazu und schwenk alles 2 Minuten, bis der Spinat zusammenfällt und die Nudeln die Sauce aufgesogen haben.", timer: 120 },
      { icon: "serve", text: "Mit {Sesam} bestreuen und servieren. Schmeckt warm und lauwarm." }
    ]
  },
  {
    id: "rahmwirsing", name: "Rahmwirsing mit Erdäpfeln und Spiegelei", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#9FB07E", "#F4ECDF", "#E9C98E", "#C8743F"], kid: "",
    ingredients: [
      ["Wirsing", 1, "Stk", "veg"], ["Speckige Erdäpfel", 600, "g", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Butter", 30, "g", "fresh"], ["Glattes Mehl", 1, "EL", "pantry"], ["Gemüsebrühe", 200, "ml", "pantry"], ["Schlagobers", 100, "ml", "fresh"], ["Eier", 3, "Stk", "fresh"], ["Öl", 1, "EL", "pantry"], ["Muskatnuss", 0, "", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Speckige Erdäpfel}, halbiere große Stücke und koche sie in Salzwasser 18 Minuten weich.", timer: 1080 },
      { icon: "chop", text: "Entferne die äußeren Blätter von {Wirsing}, schneide ihn in Viertel, den harten Strunk heraus und die Blätter in 1 cm breite Streifen. Wasche sie in einem Sieb. Schäle {Zwiebel} und hacke sie fein." },
      { icon: "pan", text: "Lass {Butter} in einem breiten Topf auf mittlerer Hitze schmelzen und dünste die Zwiebel 3 Minuten glasig. Streu {Glattes Mehl} darüber und rühr 1 Minute um.", timer: 240 },
      { icon: "boil", text: "Gieß {Gemüsebrühe} unter Rühren dazu, gib den Wirsing hinein und lass ihn mit Deckel 10 Minuten weich dünsten. Ab und zu umrühren.", timer: 600 },
      { icon: "mix", text: "Rühr {Schlagobers} ein und schmeck mit Salz, Pfeffer und etwas {Muskatnuss} ab." },
      { icon: "pan", text: "Erhitze {Öl} in einer Pfanne und brate {Eier} 3 Minuten als Spiegeleier, bis das Eiweiß fest ist.", timer: 180 },
      { icon: "serve", text: "Rahmwirsing mit den Erdäpfeln auf die Teller geben und je ein Spiegelei darauflegen." }
    ]
  },
  {
    id: "schweinsfiletmaroni", name: "Schweinsfilet mit Maroni-Erdäpfelpüree und Bratensaft", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#7A4E33", "#F4ECDF", "#C69A6A", "#9FB07E"], kid: "",
    ingredients: [
      ["Schweinsfilet", 450, "g", "meat"], ["Mehlige Erdäpfel", 600, "g", "veg"], ["Maroni (gekocht, vakuumiert)", 150, "g", "dry"], ["Milch", 150, "ml", "fresh"], ["Butter", 40, "g", "fresh"], ["Rindssuppe", 150, "ml", "pantry"], ["Öl", 1, "EL", "pantry"], ["Thymian", 2, "Zweig", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Mehlige Erdäpfel}, schneide sie in grobe Stücke und koche sie in Salzwasser 15 Minuten. Gib {Maroni (gekocht, vakuumiert)} für die letzten 5 Minuten dazu.", timer: 900 },
      { icon: "chop", text: "Schneide {Schweinsfilet} in 3 cm dicke Medaillons und drück sie mit der Handfläche etwas flach. Salze und pfeffere sie." },
      { icon: "pan", text: "Erhitze {Öl} in einer Pfanne auf starker Hitze. Brate die Medaillons mit {Thymian} pro Seite 3 Minuten, bis sie außen braun und innen zartrosa sind. Auf einem Teller unter Alufolie ruhen lassen.", timer: 360 },
      { icon: "boil", text: "Gieß {Rindssuppe} in die Pfanne, kratz den Bratensatz los und lass den Saft 3 Minuten einkochen. Rühr die Hälfte von {Butter} ein.", timer: 180 },
      { icon: "mix", text: "Gieß Erdäpfel und Maroni ab und stampfe sie mit {Milch} und der restlichen Butter zu einem cremigen Püree. Mit Salz abschmecken." },
      { icon: "serve", text: "Medaillons auf dem Maroni-Püree anrichten und mit dem Bratensaft übergießen." }
    ]
  },
  {
    id: "roteruebenlaibchen", name: "Rote-Rüben-Laibchen mit Kren-Joghurt", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#8C3A5B", "#F4ECDF", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Rote Rüben (vorgekocht)", 400, "g", "veg"], ["Mehlige Erdäpfel", 300, "g", "veg"], ["Eier", 1, "Stk", "fresh"], ["Haferflocken", 60, "g", "dry"], ["Feta", 100, "g", "fresh"], ["Öl", 4, "EL", "pantry"], ["Naturjoghurt", 200, "g", "fresh"], ["Kren (Glas)", 1, "TL", "pantry"], ["Vogerlsalat", 80, "g", "veg"]
    ],
    steps: [
      { icon: "chop", text: "Schäle {Mehlige Erdäpfel} und reibe sie grob. Drück sie in einem sauberen Geschirrtuch fest aus. Reibe {Rote Rüben (vorgekocht)} grob und drück sie ebenfalls leicht aus. Am besten Handschuhe tragen, Rote Rüben färben stark." },
      { icon: "mix", text: "Mische Erdäpfel, Rote Rüben, {Eier}, {Haferflocken}, zerbröselten {Feta} und 1 TL Salz. 10 Minuten ziehen lassen, damit die Flocken binden.", timer: 600 },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf mittlerer Hitze. Setze pro Laibchen 2 EL Masse hinein, drück sie flach und brate sie pro Seite 4 Minuten, bis sie knusprig sind.", timer: 480 },
      { icon: "mix", text: "Verrühre {Naturjoghurt} mit {Kren (Glas)} und einer Prise Salz." },
      { icon: "serve", text: "Laibchen mit dem Kren-Joghurt und {Vogerlsalat} servieren." }
    ]
  },
  {
    id: "risipisi", name: "Risipisi mit Schinken und Parmesan", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#E9C98E", "#F4ECDF", "#7F9E5E", "#D99C8A"], kid: "",
    ingredients: [
      ["Risottoreis oder Rundkornreis", 250, "g", "dry"], ["Erbsen", 250, "g", "frozen"], ["Kochschinken", 150, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Gemüsebrühe", 800, "ml", "pantry"], ["Butter", 30, "g", "fresh"], ["Parmesan", 50, "g", "fresh"]
    ],
    steps: [
      { icon: "chop", text: "Schäle {Zwiebel} und hacke sie fein. Schneide {Kochschinken} in kleine Würfel. Erhitze {Gemüsebrühe} in einem kleinen Topf." },
      { icon: "pan", text: "Lass die Hälfte von {Butter} in einem breiten Topf auf mittlerer Hitze schmelzen. Dünste die Zwiebel 3 Minuten glasig, gib {Risottoreis oder Rundkornreis} dazu und rühr 1 Minute, bis die Körner glänzen.", timer: 240 },
      { icon: "boil", text: "Gieß einen Schöpfer heiße Brühe dazu und rühr, bis sie fast aufgesogen ist. So weitermachen, immer einen Schöpfer nach dem anderen, etwa 16 Minuten, bis der Reis cremig und fast weich ist.", timer: 960 },
      { icon: "boil", text: "Rühr {Erbsen} und den Schinken ein und lass alles noch 3 Minuten köcheln, bis die Erbsen heiß sind.", timer: 180 },
      { icon: "mix", text: "Nimm den Topf vom Herd. Reibe {Parmesan} dazu, rühr die restliche Butter unter und schmeck mit Salz und Pfeffer ab." },
      { icon: "serve", text: "Kurz ziehen lassen und in tiefen Tellern servieren." }
    ]
  },
  {
    id: "topfennudeln", name: "Topfennudeln mit Speck und Schnittlauch", origin: "Österreich", flag: "AT", time: 20,
    colors: ["#F4ECDF", "#E9C98E", "#C8743F", "#8FAE7F"], kid: "",
    ingredients: [
      ["Bandnudeln", 300, "g", "dry"], ["Topfen (20 %)", 250, "g", "fresh"], ["Speckwürfel", 100, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Butter", 20, "g", "fresh"], ["Sauerrahm", 100, "g", "fresh"], ["Schnittlauch", 1, "Bund", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Koche {Bandnudeln} in reichlich Salzwasser nach Packung, etwa 8 Minuten. Heb vor dem Abgießen eine Tasse Nudelwasser auf.", timer: 480 },
      { icon: "chop", text: "Schäle {Zwiebel} und hacke sie fein. Schneide {Schnittlauch} in feine Röllchen." },
      { icon: "pan", text: "Brate {Speckwürfel} in einer großen Pfanne auf mittlerer Hitze 4 Minuten, bis sie knusprig sind. Gib Zwiebel und {Butter} dazu und brate 2 Minuten weiter.", timer: 360 },
      { icon: "mix", text: "Verrühre {Topfen (20 %)} mit {Sauerrahm}, 4 EL Nudelwasser und Pfeffer zu einer glatten Creme." },
      { icon: "pan", text: "Gib die Nudeln in die Pfanne und schwenk sie mit dem Speck. Nimm die Pfanne vom Herd und rühr die Topfencreme unter. Ist es zu dick, noch etwas Nudelwasser dazu.", timer: 60 },
      { icon: "serve", text: "Mit viel Schnittlauch bestreuen und sofort servieren." }
    ]
  },
  {
    id: "schwammerlgulasch", name: "Schwammerlgulasch mit Serviettenknödel", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#8C5A3C", "#F4ECDF", "#E9C98E", "#9FB07E"], kid: "",
    ingredients: [
      ["Champignons und Kräuterseitlinge", 600, "g", "veg"], ["Zwiebeln", 2, "Stk", "veg"], ["Paprikapulver edelsüß", 1, "EL", "pantry"], ["Tomatenmark", 1, "EL", "pantry"], ["Gemüsebrühe", 250, "ml", "pantry"], ["Sauerrahm", 125, "g", "fresh"], ["Öl", 2, "EL", "pantry"], ["Serviettenknödel (fertig)", 1, "Packung", "fresh"], ["Petersilie", 0.5, "Bund", "veg"]
    ],
    steps: [
      { icon: "chop", text: "Putze {Champignons und Kräuterseitlinge} mit Küchenpapier und schneide sie in mundgerechte Stücke. Schäle {Zwiebeln} und schneide sie in feine Würfel." },
      { icon: "pan", text: "Erhitze {Öl} in einem breiten Topf auf mittlerer Hitze und brate die Zwiebeln 5 Minuten, bis sie goldgelb sind.", timer: 300 },
      { icon: "pan", text: "Gib die Pilze dazu und brate sie auf starker Hitze 5 Minuten, bis sie Farbe bekommen und kein Wasser mehr im Topf steht.", timer: 300 },
      { icon: "boil", text: "Rühr {Tomatenmark} und {Paprikapulver edelsüß} kurz ein, gieß sofort {Gemüsebrühe} dazu, damit das Paprikapulver nicht bitter wird. 8 Minuten köcheln lassen.", timer: 480 },
      { icon: "boil", text: "Wärme {Serviettenknödel (fertig)} nach Packungsangabe auf, meist in Scheiben in einer Pfanne oder im Dampf.", timer: 300 },
      { icon: "mix", text: "Rühr {Sauerrahm} unter das Gulasch und schmeck mit Salz ab. Nicht mehr kochen lassen." },
      { icon: "serve", text: "Hacke {Petersilie} fein. Gulasch mit den Knödelscheiben anrichten und mit Petersilie bestreuen." }
    ]
  },
  {
    id: "pastanorma", name: "Pasta alla Norma mit Melanzani", origin: "Italien", flag: "IT", time: 30,
    colors: ["#5E3A5A", "#F4ECDF", "#C9503A", "#8FAE7F"], kid: "",
    ingredients: [
      ["Melanzani", 2, "Stk", "veg"], ["Penne", 320, "g", "dry"], ["Passierte Paradeiser", 500, "g", "dry"], ["Knoblauch", 2, "Zehe", "veg"], ["Olivenöl", 5, "EL", "pantry"], ["Basilikum", 0.5, "Bund", "veg"], ["Mozzarella oder Ricotta salata", 125, "g", "fresh"]
    ],
    steps: [
      { icon: "chop", text: "Schneide {Melanzani} in 2 cm große Würfel, salze sie und lass sie 10 Minuten in einem Sieb ziehen. Dann mit Küchenpapier trocken tupfen.", timer: 600 },
      { icon: "pan", text: "Erhitze 4 EL von {Olivenöl} in einer großen Pfanne auf mittlerer bis starker Hitze. Brate die Melanzani 8 bis 10 Minuten unter Wenden, bis sie rundum goldbraun und weich sind.", timer: 600 },
      { icon: "boil", text: "Koche {Penne} in reichlich Salzwasser nach Packung, etwa 10 Minuten.", timer: 600 },
      { icon: "boil", text: "Schieb die Melanzani an den Rand, gib das restliche Öl dazu, presse {Knoblauch} hinein und brate ihn 30 Sekunden. Gieß {Passierte Paradeiser} dazu und lass die Sauce 8 Minuten köcheln. Salzen.", timer: 480 },
      { icon: "mix", text: "Gib die abgetropften Nudeln in die Sauce, zupf {Basilikum} darüber und schwenk alles gut durch." },
      { icon: "serve", text: "Auf Teller verteilen und {Mozzarella oder Ricotta salata} klein gezupft oder gerieben darüber geben." }
    ]
  },
  {
    id: "saagpaneer", name: "Milder Spinat mit Paneer (Saag Paneer)", origin: "Indien", flag: "IN", time: 25,
    colors: ["#7F9E5E", "#F5F1E8", "#E9C98E", "#C8743F"], kid: "",
    ingredients: [
      ["Basmatireis", 250, "g", "dry"], ["Paneer oder Halloumi", 250, "g", "fresh"], ["Blattspinat (TK)", 450, "g", "frozen"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 2, "Zehe", "veg"], ["Ingwer", 2, "cm", "veg"], ["Garam Masala", 1, "TL", "pantry"], ["Schlagobers", 100, "ml", "fresh"], ["Öl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Koche {Basmatireis} nach Packung, etwa 12 Minuten.", timer: 720 },
      { icon: "chop", text: "Schneide {Paneer oder Halloumi} in 2 cm große Würfel. Schäle {Zwiebel} und hacke sie fein. Presse {Knoblauch}. Schäle {Ingwer} mit einem Teelöffel und reibe ihn fein." },
      { icon: "pan", text: "Erhitze {Öl} in einem breiten Topf auf mittlerer bis starker Hitze. Brate die Käsewürfel 4 Minuten rundum goldbraun und nimm sie heraus.", timer: 240 },
      { icon: "pan", text: "Brate die Zwiebel im selben Topf 4 Minuten weich. Gib Knoblauch, Ingwer und {Garam Masala} dazu und brate sie 1 Minute, bis es duftet.", timer: 300 },
      { icon: "boil", text: "Gib {Blattspinat (TK)} und 100 ml Wasser dazu und lass ihn mit Deckel 8 Minuten auftauen und heiß werden.", timer: 480 },
      { icon: "mix", text: "Rühr {Schlagobers} ein, püriere den Spinat mit dem Stabmixer grob und schmeck mit Salz ab. Die Käsewürfel unterheben." },
      { icon: "serve", text: "Mit dem Reis servieren." }
    ]
  },
  {
    id: "yakisoba", name: "Yakisoba – gebratene Nudeln mit Huhn und Kraut", origin: "Japan", flag: "JP", time: 25,
    colors: ["#C8743F", "#F5F1E8", "#9FB07E", "#E9C98E"], kid: "",
    ingredients: [
      ["Udon- oder Mie-Nudeln", 400, "g", "dry"], ["Hühnerbrust", 300, "g", "meat"], ["Weißkraut", 200, "g", "veg"], ["Karotten", 2, "Stk", "veg"], ["Frühlingszwiebeln", 2, "Stk", "veg"], ["Worcestersauce", 2, "EL", "pantry"], ["Ketchup", 2, "EL", "pantry"], ["Sojasauce (salzreduziert)", 2, "EL", "pantry"], ["Honig", 1, "TL", "pantry"], ["Öl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Bereite {Udon- oder Mie-Nudeln} nach Packung zu, abgießen und kurz kalt abspülen.", timer: 240 },
      { icon: "chop", text: "Schneide {Hühnerbrust} in dünne Streifen, {Weißkraut} in feine Streifen und geschälte {Karotten} in dünne Stifte. Schneide {Frühlingszwiebeln} in Ringe." },
      { icon: "mix", text: "Verrühre {Worcestersauce}, {Ketchup}, {Sojasauce (salzreduziert)} und {Honig} in einer Tasse." },
      { icon: "pan", text: "Erhitze {Öl} in einem Wok oder einer großen Pfanne auf starker Hitze. Brate das Huhn 4 Minuten, bis es nicht mehr rosa ist. Gib Kraut und Karotten dazu und brate sie 4 Minuten, bis sie weich, aber noch bissfest sind.", timer: 480 },
      { icon: "pan", text: "Gib Nudeln und Sauce dazu und schwenk alles 2 Minuten, bis die Nudeln heiß sind und gleichmäßig braun glänzen.", timer: 120 },
      { icon: "serve", text: "Mit Frühlingszwiebeln bestreuen und servieren." }
    ]
  },
  {
    id: "mujaddara", name: "Mujaddara – Linsenreis mit Röstzwiebeln und Joghurt", origin: "Libanon", flag: "LB", time: 30,
    colors: ["#8C5A3C", "#F4ECDF", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Braune Tellerlinsen", 150, "g", "dry"], ["Basmatireis", 150, "g", "dry"], ["Zwiebeln", 3, "Stk", "veg"], ["Olivenöl", 5, "EL", "pantry"], ["Kreuzkümmel", 1, "TL", "pantry"], ["Zimt", 0.25, "TL", "pantry"], ["Naturjoghurt", 250, "g", "fresh"], ["Gurke", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Spül {Braune Tellerlinsen} in einem Sieb ab und koche sie in 600 ml Wasser 12 Minuten, bis sie fast weich sind. Nicht abgießen.", timer: 720 },
      { icon: "chop", text: "Schäle {Zwiebeln} und schneide sie in hauchdünne Ringe." },
      { icon: "pan", text: "Erhitze {Olivenöl} in einer großen Pfanne auf mittlerer Hitze. Brate die Zwiebeln 15 Minuten unter Rühren, bis sie tief goldbraun und knusprig sind. Leicht salzen.", timer: 900 },
      { icon: "boil", text: "Spül {Basmatireis} ab und gib ihn mit {Kreuzkümmel}, {Zimt}, 1 TL Salz und einem Drittel der Zwiebeln zu den Linsen. Gieß Wasser nach, bis alles 1 cm bedeckt ist. Mit Deckel auf kleiner Flamme 12 Minuten garen, bis Reis und Linsen weich sind.", timer: 720 },
      { icon: "chop", text: "Reibe {Gurke} grob und mische sie mit {Naturjoghurt} und einer Prise Salz." },
      { icon: "serve", text: "Linsenreis mit einer Gabel auflockern, auf Teller geben, die restlichen Röstzwiebeln obendrauf und den Gurkenjoghurt dazu servieren." }
    ]
  },
  {
    id: "cordonbleuhuhn", name: "Cordon bleu vom Huhn aus dem Ofen mit Reis", origin: "Österreich", flag: "AT", time: 30, wait: 25,
    colors: ["#D9A066", "#F4ECDF", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Hühnerbrust", 3, "Stk", "meat"], ["Kochschinken", 3, "Scheibe", "meat"], ["Bergkäse in Scheiben", 3, "Scheibe", "fresh"], ["Eier", 2, "Stk", "fresh"], ["Glattes Mehl", 4, "EL", "pantry"], ["Semmelbrösel", 120, "g", "bread"], ["Öl", 3, "EL", "pantry"], ["Langkornreis", 200, "g", "dry"], ["Zitrone", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Umluft vor und lege ein Blech mit Backpapier aus." },
      { icon: "chop", text: "Schneide jede {Hühnerbrust} seitlich tief ein, aber nicht ganz durch, sodass eine Tasche entsteht. Klapp sie auf, leg sie zwischen Frischhaltefolie und klopf sie 1 cm dünn. Salzen." },
      { icon: "mix", text: "Leg auf jede Hälfte eine Scheibe von {Kochschinken} und {Bergkäse in Scheiben}, klapp das Fleisch zu und drück die Ränder fest. Wende es in {Glattes Mehl}, dann in verquirlten {Eier} und zuletzt in {Semmelbrösel}." },
      { icon: "oven", text: "Leg die Cordon bleus aufs Blech, beträufle sie mit {Öl} und backe sie 25 Minuten, bis die Panier goldbraun ist und kein rosa Fleischsaft mehr austritt. Nach 15 Minuten einmal wenden.", timer: 1500 },
      { icon: "rice", text: "Koche in der Zwischenzeit {Langkornreis} nach Packung in Salzwasser, etwa 12 Minuten.", timer: 720 },
      { icon: "serve", text: "Schneide {Zitrone} in Spalten und serviere die Cordon bleus mit Reis und Zitrone. Dazu passt grüner Salat." }
    ]
  },
  {
    id: "tortelliniauflauf", name: "Tortellini-Auflauf mit Schinkenrahm", origin: "Österreich", flag: "AT", time: 15, wait: 20,
    colors: ["#E9C98E", "#F4ECDF", "#D99C8A", "#8FAE7F"], kid: "",
    ingredients: [
      ["Tortellini mit Käsefülle (Kühlregal)", 500, "g", "fresh"], ["Kochschinken", 150, "g", "meat"], ["Erbsen", 150, "g", "frozen"], ["Schlagobers", 250, "ml", "fresh"], ["Milch", 100, "ml", "fresh"], ["Parmesan", 30, "g", "fresh"], ["Mozzarella", 1, "Stk", "fresh"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor." },
      { icon: "boil", text: "Koche {Tortellini mit Käsefülle (Kühlregal)} in Salzwasser 2 Minuten kürzer als auf der Packung steht. Gib {Erbsen} für die letzte Minute dazu und gieß alles ab.", timer: 120 },
      { icon: "chop", text: "Schneide {Kochschinken} in kleine Streifen." },
      { icon: "mix", text: "Verrühre {Schlagobers} und {Milch} mit geriebenem {Parmesan}, Salz und Pfeffer. Mische Tortellini, Erbsen und Schinken in einer Auflaufform und gieß die Sauce darüber." },
      { icon: "oven", text: "Zupf {Mozzarella} in Stücke, verteile ihn darauf und backe den Auflauf 18 bis 20 Minuten, bis die Sauce blubbert und der Käse goldbraun ist.", timer: 1200 },
      { icon: "serve", text: "Kurz ruhen lassen und mit einem großen Löffel portionieren." }
    ]
  },
  {
    id: "gefuellteofenerdaepfel", name: "Gefüllte Ofenerdäpfel mit Schinken und Sauerrahm", origin: "Österreich", flag: "AT", time: 15, wait: 50,
    colors: ["#C69A6A", "#F4ECDF", "#9FB07E", "#E9C98E"], kid: "",
    ingredients: [
      ["Große mehlige Erdäpfel", 4, "Stk", "veg"], ["Kochschinken", 120, "g", "meat"], ["Geriebener Käse", 100, "g", "fresh"], ["Sauerrahm", 250, "g", "fresh"], ["Schnittlauch", 1, "Bund", "veg"], ["Butter", 20, "g", "fresh"], ["Olivenöl", 1, "EL", "pantry"], ["Gurke", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor. Schrubbe {Große mehlige Erdäpfel}, stich sie mehrmals mit einer Gabel ein, reibe sie mit {Olivenöl} und Salz ein und leg sie auf ein Blech." },
      { icon: "oven", text: "Backe die Erdäpfel 45 Minuten, bis sie sich beim Einstechen ganz weich anfühlen.", timer: 2700 },
      { icon: "chop", text: "Schneide {Kochschinken} in kleine Würfel. Schneide {Schnittlauch} in Röllchen. Rühre die Hälfte davon unter {Sauerrahm} und salze ihn." },
      { icon: "mix", text: "Schneide die Erdäpfel der Länge nach halb, löffle das Innere heraus und lass einen 1 cm Rand. Zerdrück das Innere mit {Butter}, Schinken und der Hälfte von {Geriebener Käse}. Salzen und pfeffern." },
      { icon: "oven", text: "Fülle die Masse zurück in die Schalen, streu den restlichen Käse darauf und backe sie noch 8 bis 10 Minuten, bis der Käse goldbraun ist.", timer: 600 },
      { icon: "serve", text: "Schneide {Gurke} in Stifte. Erdäpfel mit Schnittlauch-Sauerrahm, restlichem Schnittlauch und den Gurken servieren." }
    ]
  },
  {
    id: "wuerstelblech", name: "Würstel-Erdäpfel-Blech mit Zwiebeln und Karotten", origin: "Österreich", flag: "AT", time: 15, wait: 35,
    colors: ["#C8743F", "#F4ECDF", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Speckige Erdäpfel", 700, "g", "veg"], ["Karotten", 3, "Stk", "veg"], ["Rote Zwiebeln", 2, "Stk", "veg"], ["Frankfurter Würstel", 6, "Stk", "meat"], ["Olivenöl", 3, "EL", "pantry"], ["Paprikapulver edelsüß", 1, "TL", "pantry"], ["Rosmarin", 2, "Zweig", "veg"], ["Senf", 2, "EL", "pantry"], ["Sauerrahm", 125, "g", "fresh"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 210 Grad Ober-/Unterhitze vor und lege ein großes Blech mit Backpapier aus." },
      { icon: "chop", text: "Wasche {Speckige Erdäpfel} und schneide sie mit Schale in Spalten. Schäle {Karotten} und schneide sie schräg in 2 cm Stücke. Schäle {Rote Zwiebeln} und schneide sie in Achtel." },
      { icon: "mix", text: "Mische alles auf dem Blech mit {Olivenöl}, {Paprikapulver edelsüß}, den Nadeln von {Rosmarin} und 1 TL Salz und verteil es in einer Lage." },
      { icon: "oven", text: "Backe das Gemüse 25 Minuten, bis die Erdäpfel an den Rändern goldbraun werden.", timer: 1500 },
      { icon: "chop", text: "Schneide {Frankfurter Würstel} schräg in 3 cm Stücke, leg sie aufs Blech und backe alles noch 10 Minuten, bis die Würstel leicht aufplatzen.", timer: 600 },
      { icon: "mix", text: "Verrühre {Senf} mit {Sauerrahm} zu einem Dip." },
      { icon: "serve", text: "Direkt vom Blech mit dem Senf-Dip servieren." }
    ]
  },
  {
    id: "polentaschnitten", name: "Knusprige Polentaschnitten mit Paradeisersauce", origin: "Österreich", flag: "AT", time: 25, wait: 20,
    colors: ["#E9C98E", "#F4ECDF", "#C9503A", "#8FAE7F"], kid: "",
    ingredients: [
      ["Polentagrieß (Instant)", 200, "g", "dry"], ["Gemüsebrühe", 800, "ml", "pantry"], ["Parmesan", 50, "g", "fresh"], ["Butter", 30, "g", "fresh"], ["Passierte Paradeiser", 500, "g", "dry"], ["Knoblauch", 1, "Zehe", "veg"], ["Olivenöl", 3, "EL", "pantry"], ["Basilikum", 0.5, "Bund", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Bring {Gemüsebrühe} in einem Topf zum Kochen. Lass {Polentagrieß (Instant)} unter ständigem Rühren mit dem Schneebesen einrieseln und koch ihn nach Packung, meist 5 Minuten, bis er dick ist.", timer: 300 },
      { icon: "mix", text: "Rühr {Butter} und geriebenen {Parmesan} ein. Streich die Polenta 2 cm dick in eine mit Backpapier ausgelegte Form und lass sie 20 Minuten fest werden.", timer: 1200 },
      { icon: "boil", text: "Erhitze 1 EL von {Olivenöl} in einem kleinen Topf, presse {Knoblauch} hinein und gieß {Passierte Paradeiser} dazu. Salzen und 10 Minuten köcheln lassen.", timer: 600 },
      { icon: "chop", text: "Stürze die Polenta auf ein Brett und schneide sie in Rechtecke von etwa 4 x 8 cm." },
      { icon: "pan", text: "Erhitze das restliche Öl in einer beschichteten Pfanne auf mittlerer bis starker Hitze. Brate die Schnitten pro Seite 4 Minuten, bis sie goldbraun und knusprig sind.", timer: 480 },
      { icon: "serve", text: "Schnitten mit der Paradeisersauce anrichten und mit Blättern von {Basilikum} bestreuen." }
    ]
  },
  {
    id: "lachslaibchen", name: "Lachs-Erdäpfel-Laibchen mit Dill-Joghurt", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#E39B4F", "#F4ECDF", "#8FAE7F", "#E9C98E"], kid: "",
    ingredients: [
      ["Lachsfilet ohne Haut", 300, "g", "meat"], ["Mehlige Erdäpfel", 500, "g", "veg"], ["Eier", 1, "Stk", "fresh"], ["Semmelbrösel", 60, "g", "bread"], ["Dille", 1, "Bund", "veg"], ["Zitrone", 1, "Stk", "veg"], ["Naturjoghurt", 200, "g", "fresh"], ["Öl", 3, "EL", "pantry"], ["Gemischter Salat", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Mehlige Erdäpfel}, schneide sie in Stücke und koche sie in Salzwasser 15 Minuten weich. Abgießen, zerstampfen und etwas abkühlen lassen.", timer: 900 },
      { icon: "chop", text: "Prüfe {Lachsfilet ohne Haut} mit den Fingern auf Gräten und schneide ihn in sehr kleine Würfel von etwa 5 mm. Hacke {Dille} fein." },
      { icon: "mix", text: "Mische Erdäpfel, Lachs, {Eier}, {Semmelbrösel}, die Hälfte der Dille, abgeriebene Schale von {Zitrone} und 1 TL Salz. Forme 10 Laibchen." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf mittlerer Hitze. Brate die Laibchen pro Seite 4 Minuten, bis sie goldbraun und innen heiß sind.", timer: 480 },
      { icon: "mix", text: "Verrühre {Naturjoghurt} mit der restlichen Dille, einem Spritzer Zitronensaft und Salz." },
      { icon: "serve", text: "Laibchen mit Dill-Joghurt und {Gemischter Salat} servieren." }
    ]
  },
  {
    id: "sushibowl", name: "Sushi-Bowl mit Lachs, Gurke und Avocado", origin: "Japan", flag: "JP", time: 25,
    colors: ["#E39B4F", "#F5F1E8", "#8FAE7F", "#E9C98E"], kid: "",
    ingredients: [
      ["Sushireis", 250, "g", "dry"], ["Reisessig", 3, "EL", "pantry"], ["Zucker", 1, "TL", "pantry"], ["Lachsfilet ohne Haut", 350, "g", "meat"], ["Sojasauce (salzreduziert)", 3, "EL", "pantry"], ["Gurke", 1, "Stk", "veg"], ["Avocado", 1, "Stk", "veg"], ["Karotten", 2, "Stk", "veg"], ["Edamame (TK)", 150, "g", "frozen"], ["Sesam", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Wasch {Sushireis} in einem Sieb, bis das Wasser klar ist. Koch ihn mit 330 ml Wasser auf und lass ihn mit Deckel auf kleinster Flamme 15 Minuten quellen.", timer: 900 },
      { icon: "mix", text: "Verrühre {Reisessig} mit {Zucker} und einer Prise Salz und misch es unter den warmen Reis." },
      { icon: "pan", text: "Schneide {Lachsfilet ohne Haut} in 2 cm große Würfel und brate ihn in einer Pfanne mit 1 EL von {Sojasauce (salzreduziert)} auf mittlerer Hitze 4 Minuten, bis er innen nicht mehr glasig ist.", timer: 240 },
      { icon: "boil", text: "Koche {Edamame (TK)} 4 Minuten in Salzwasser und gieß sie ab.", timer: 240 },
      { icon: "chop", text: "Schneide {Gurke} in Würfel, {Avocado} in Spalten und reibe geschälte {Karotten} grob." },
      { icon: "serve", text: "Verteile den Reis auf Schüsseln, leg Lachs, Gemüse und Edamame darauf, träufle die restliche Sojasauce darüber und streu {Sesam} darauf." }
    ]
  },
  {
    id: "ratatouillecouscous", name: "Ratatouille mit Zucchini und Melanzani auf Couscous", origin: "Frankreich", flag: "FR", time: 30,
    colors: ["#C9503A", "#F4ECDF", "#7F9E5E", "#5E3A5A"], kid: "",
    ingredients: [
      ["Zucchini", 2, "Stk", "veg"], ["Melanzani", 1, "Stk", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 2, "Zehe", "veg"], ["Gehackte Paradeiser (Dose)", 1, "Dose", "dry"], ["Olivenöl", 3, "EL", "pantry"], ["Kräuter der Provence", 1, "TL", "pantry"], ["Couscous", 200, "g", "dry"], ["Feta", 100, "g", "fresh"]
    ],
    steps: [
      { icon: "chop", text: "Schneide {Zucchini} und {Melanzani} in 2 cm große Würfel. Schäle {Zwiebel} und schneide sie in Würfel. Presse {Knoblauch}." },
      { icon: "pan", text: "Erhitze {Olivenöl} in einem breiten Topf auf mittlerer bis starker Hitze. Brate die Melanzani 5 Minuten, bis sie Farbe bekommen. Gib Zwiebel und Zucchini dazu und brate weitere 4 Minuten.", timer: 540 },
      { icon: "boil", text: "Gib Knoblauch, {Kräuter der Provence} und {Gehackte Paradeiser (Dose)} dazu, salze und lass alles mit halb geschlossenem Deckel 12 Minuten schmoren, bis das Gemüse weich ist.", timer: 720 },
      { icon: "boil", text: "Bring 250 ml Wasser mit einer Prise Salz zum Kochen, gieß es über {Couscous}, deck ab und lass ihn 5 Minuten quellen. Dann mit einer Gabel auflockern.", timer: 300 },
      { icon: "serve", text: "Couscous auf Teller geben, Ratatouille darüber und zerbröselten {Feta} darüber streuen." }
    ]
  },
  {
    id: "paellahuhn", name: "Paella mit Huhn und Erbsen", origin: "Spanien", flag: "ES", time: 30,
    colors: ["#E9B44C", "#F4ECDF", "#7F9E5E", "#C9503A"], kid: "",
    ingredients: [
      ["Hühneroberkeulen ohne Haut", 400, "g", "meat"], ["Paella- oder Risottoreis", 250, "g", "dry"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 2, "Zehe", "veg"], ["Paprikapulver edelsüß", 1, "TL", "pantry"], ["Kurkuma", 0.5, "TL", "pantry"], ["Gehackte Paradeiser (Dose)", 0.5, "Dose", "dry"], ["Hühnersuppe oder Gemüsebrühe", 750, "ml", "pantry"], ["Erbsen", 150, "g", "frozen"], ["Olivenöl", 3, "EL", "pantry"], ["Zitrone", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "chop", text: "Schneide {Hühneroberkeulen ohne Haut} in 3 cm große Stücke und salze sie. Schäle {Zwiebel} und hacke sie fein. Presse {Knoblauch}." },
      { icon: "pan", text: "Erhitze {Olivenöl} in einer großen, breiten Pfanne auf starker Hitze. Brate das Huhn 5 Minuten rundum goldbraun.", timer: 300 },
      { icon: "pan", text: "Gib Zwiebel und Knoblauch dazu und brate sie 2 Minuten. Rühr {Paprikapulver edelsüß}, {Kurkuma} und {Paella- oder Risottoreis} ein, bis die Körner glänzen.", timer: 180 },
      { icon: "boil", text: "Gieß {Gehackte Paradeiser (Dose)} und {Hühnersuppe oder Gemüsebrühe} dazu, salze und verteil den Reis gleichmäßig. Ab jetzt nicht mehr umrühren. 18 Minuten auf mittlerer bis kleiner Hitze köcheln lassen, bis der Reis die Flüssigkeit fast aufgenommen hat.", timer: 1080 },
      { icon: "boil", text: "Streu {Erbsen} darüber, deck die Pfanne mit Deckel oder Alufolie ab und lass sie noch 5 Minuten ziehen, bis der Reis weich ist.", timer: 300 },
      { icon: "serve", text: "Mit Spalten von {Zitrone} direkt aus der Pfanne servieren." }
    ]
  },
  {
    id: "saltimbocca", name: "Saltimbocca vom Huhn mit Rosmarinerdäpfeln", origin: "Italien", flag: "IT", time: 30,
    colors: ["#C69A6A", "#F4ECDF", "#7F9E5E", "#E9C98E"], kid: "",
    ingredients: [
      ["Hühnerschnitzel", 450, "g", "meat"], ["Rohschinken", 6, "Scheibe", "meat"], ["Salbeiblätter", 6, "Stk", "veg"], ["Kleine Erdäpfel (Drillinge)", 700, "g", "veg"], ["Rosmarin", 2, "Zweig", "veg"], ["Olivenöl", 3, "EL", "pantry"], ["Butter", 20, "g", "fresh"], ["Hühnersuppe oder Gemüsebrühe", 100, "ml", "pantry"], ["Glattes Mehl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Koche {Kleine Erdäpfel (Drillinge)} mit Schale in Salzwasser 15 Minuten, bis sie fast weich sind. Abgießen und halbieren.", timer: 900 },
      { icon: "pan", text: "Brate die Erdäpfel in einer Pfanne mit 2 EL von {Olivenöl} und den Nadeln von {Rosmarin} auf mittlerer Hitze 10 Minuten goldbraun. Salzen.", timer: 600 },
      { icon: "chop", text: "Klopf {Hühnerschnitzel} zwischen Folie 5 mm dünn. Leg auf jedes ein Blatt von {Salbeiblätter} und eine Scheibe {Rohschinken} und steck sie mit einem Zahnstocher fest. Bestäube die Unterseite dünn mit {Glattes Mehl}." },
      { icon: "pan", text: "Erhitze das restliche Öl in einer zweiten Pfanne auf mittlerer bis starker Hitze. Brate die Schnitzel zuerst mit der Schinkenseite 2 Minuten, dann umdrehen und noch 2 Minuten, bis sie durch sind. Herausnehmen.", timer: 240 },
      { icon: "boil", text: "Gieß {Hühnersuppe oder Gemüsebrühe} in die Pfanne, lass sie 1 Minute einkochen und rühr {Butter} ein.", timer: 60 },
      { icon: "serve", text: "Zahnstocher entfernen. Saltimbocca mit der Sauce und den Rosmarinerdäpfeln servieren." }
    ]
  },
  {
    id: "flammkuchen", name: "Flammkuchen mit Speck und Zwiebeln", origin: "Österreich", flag: "AT", time: 15, wait: 15,
    colors: ["#E9C98E", "#F4ECDF", "#C8743F", "#8FAE7F"], kid: "",
    ingredients: [
      ["Flammkuchenteig (Kühlregal)", 2, "Packung", "fresh"], ["Sauerrahm", 250, "g", "fresh"], ["Speckwürfel", 120, "g", "meat"], ["Zwiebeln", 2, "Stk", "veg"], ["Schnittlauch", 0.5, "Bund", "veg"], ["Muskatnuss", 0, "", "pantry"], ["Gemischter Salat", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 230 Grad Ober-/Unterhitze vor, so heiß wie es geht." },
      { icon: "chop", text: "Schäle {Zwiebeln}, halbiere sie und schneide sie in hauchdünne Halbringe." },
      { icon: "mix", text: "Verrühre {Sauerrahm} mit einer Prise Salz, Pfeffer und etwas {Muskatnuss}." },
      { icon: "mix", text: "Roll {Flammkuchenteig (Kühlregal)} samt Backpapier auf zwei Bleche aus. Streich den Rahm dünn darauf, lass rundum 1 cm frei, und verteil Zwiebeln und {Speckwürfel} darüber." },
      { icon: "oven", text: "Backe die Flammkuchen nacheinander auf der untersten Schiene je 12 bis 15 Minuten, bis die Ränder knusprig braun sind.", timer: 900 },
      { icon: "serve", text: "Schneide {Schnittlauch} in Röllchen und streu ihn darüber. In Stücke schneiden und mit {Gemischter Salat} servieren." }
    ]
  },
  {
    id: "krautroulandenauflauf", name: "Krautrouladen-Auflauf mit Faschiertem und Reis", origin: "Österreich", flag: "AT", time: 30, wait: 35,
    colors: ["#9FB07E", "#F4ECDF", "#B5482F", "#E9C98E"], kid: "",
    ingredients: [
      ["Weißkraut", 600, "g", "veg"], ["Gemischtes Faschiertes", 400, "g", "meat"], ["Langkornreis", 100, "g", "dry"], ["Zwiebel", 1, "Stk", "veg"], ["Passierte Paradeiser", 500, "g", "dry"], ["Paprikapulver edelsüß", 1, "TL", "pantry"], ["Kümmel", 0.5, "TL", "pantry"], ["Sauerrahm", 125, "g", "fresh"], ["Öl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Koche {Langkornreis} 10 Minuten in Salzwasser vor, er soll noch Biss haben. Abgießen. Heize den Ofen auf 190 Grad Ober-/Unterhitze vor.", timer: 600 },
      { icon: "chop", text: "Entferne den Strunk von {Weißkraut} und schneide es in 1 cm breite Streifen. Schäle {Zwiebel} und hacke sie fein." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf starker Hitze. Brate {Gemischtes Faschiertes} mit der Zwiebel 6 Minuten krümelig. Würze mit {Paprikapulver edelsüß}, Salz und Pfeffer und misch den Reis unter.", timer: 360 },
      { icon: "pan", text: "Brate das Kraut mit {Kümmel} in derselben Pfanne oder einem Topf 6 Minuten an, bis es zusammenfällt. Salzen.", timer: 360 },
      { icon: "oven", text: "Schichte in einer Auflaufform die Hälfte des Krauts, das Faschierte und das restliche Kraut. Gieß {Passierte Paradeiser} darüber und deck die Form mit Alufolie ab. 30 Minuten backen, dann ohne Folie noch 5 Minuten.", timer: 2100 },
      { icon: "serve", text: "Mit je einem Klecks {Sauerrahm} servieren." }
    ]
  },
  {
    id: "topfengriessauflauf", name: "Topfen-Grieß-Auflauf mit Beeren", origin: "Österreich", flag: "AT", time: 15, wait: 35,
    colors: ["#F4ECDF", "#E9C98E", "#8C3A5B", "#D99C8A"], kid: "",
    ingredients: [
      ["Topfen (20 %)", 500, "g", "fresh"], ["Weizengrieß", 80, "g", "dry"], ["Eier", 3, "Stk", "fresh"], ["Zucker", 60, "g", "pantry"], ["Vanillezucker", 1, "Packung", "pantry"], ["Milch", 100, "ml", "fresh"], ["Beeren (frisch oder TK)", 250, "g", "frozen"], ["Butter", 1, "EL", "fresh"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 180 Grad Ober-/Unterhitze vor. Fette eine Auflaufform mit {Butter} ein." },
      { icon: "mix", text: "Trenne {Eier}. Verrühre die Dotter mit {Topfen (20 %)}, {Weizengrieß}, {Milch}, {Vanillezucker} und der Hälfte von {Zucker} zu einer glatten Masse. 10 Minuten quellen lassen.", timer: 600 },
      { icon: "mix", text: "Schlag das Eiweiß mit dem restlichen Zucker und einer Prise Salz steif. Heb es vorsichtig in zwei Portionen unter die Topfenmasse." },
      { icon: "mix", text: "Verteil {Beeren (frisch oder TK)} in der Form und streich die Masse darüber. TK-Beeren musst du nicht auftauen." },
      { icon: "oven", text: "Backe den Auflauf 30 bis 35 Minuten, bis er aufgegangen und oben goldbraun ist. Ein Holzspieß in der Mitte bleibt sauber.", timer: 2100 },
      { icon: "serve", text: "Kurz abkühlen lassen und lauwarm servieren." }
    ]
  },
  {
    id: "bauernomelett", name: "Bauernomelett mit Erdäpfeln, Speck und Schnittlauch", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#E9C98E", "#F4ECDF", "#C8743F", "#8FAE7F"], kid: "",
    ingredients: [
      ["Gekochte Erdäpfel vom Vortag", 500, "g", "veg"], ["Speckwürfel", 100, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Eier", 6, "Stk", "fresh"], ["Milch", 4, "EL", "fresh"], ["Geriebener Käse", 60, "g", "fresh"], ["Schnittlauch", 0.5, "Bund", "veg"], ["Butterschmalz", 1, "EL", "pantry"], ["Paradeiser", 3, "Stk", "veg"]
    ],
    steps: [
      { icon: "chop", text: "Schäle {Gekochte Erdäpfel vom Vortag} und schneide sie in dünne Scheiben. Schäle {Zwiebel} und schneide sie in feine Streifen. Schneide {Schnittlauch} in Röllchen." },
      { icon: "pan", text: "Erhitze {Butterschmalz} in einer großen beschichteten Pfanne auf mittlerer Hitze. Brate {Speckwürfel} und Zwiebel 3 Minuten, gib die Erdäpfel dazu und brate sie 8 Minuten unter Wenden goldbraun.", timer: 660 },
      { icon: "mix", text: "Verquirle {Eier} mit {Milch}, der Hälfte des Schnittlauchs und einer Prise Salz." },
      { icon: "pan", text: "Gieß die Eier über die Erdäpfel, streu {Geriebener Käse} darüber und lass alles mit Deckel auf kleiner Hitze 6 bis 8 Minuten stocken, bis die Oberfläche fest ist.", timer: 480 },
      { icon: "chop", text: "Schneide {Paradeiser} in Scheiben, salze sie leicht." },
      { icon: "serve", text: "Omelett in Stücke schneiden, mit dem restlichen Schnittlauch bestreuen und mit den Paradeisern servieren." }
    ]
  },
  {
    id: "mohnnudeln", name: "Mohnnudeln mit Apfelmus", origin: "Österreich", flag: "AT", time: 20,
    colors: ["#5E564B", "#F4ECDF", "#E9C98E", "#D99C8A"], kid: "",
    ingredients: [
      ["Bandnudeln oder Erdäpfelnudeln", 300, "g", "dry"], ["Gemahlener Mohn", 80, "g", "dry"], ["Butter", 60, "g", "fresh"], ["Staubzucker", 3, "EL", "pantry"], ["Apfelmus", 300, "g", "dry"], ["Zimt", 0.5, "TL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Koche {Bandnudeln oder Erdäpfelnudeln} in Salzwasser nach Packung, etwa 8 Minuten, bis sie weich sind. Abgießen.", timer: 480 },
      { icon: "pan", text: "Lass {Butter} in einer großen Pfanne auf mittlerer Hitze schmelzen, bis sie leicht schäumt.", timer: 120 },
      { icon: "mix", text: "Rühr {Gemahlener Mohn} und die Hälfte von {Staubzucker} in die Butter und röste alles 1 Minute, bis es duftet. Nicht braun werden lassen.", timer: 60 },
      { icon: "mix", text: "Gib die Nudeln dazu und schwenk sie, bis sie rundum mit Mohnbutter überzogen sind." },
      { icon: "mix", text: "Erwärme {Apfelmus} kurz mit {Zimt} in einem kleinen Topf." },
      { icon: "serve", text: "Nudeln auf Teller geben, mit dem restlichen Staubzucker bestreuen und das warme Apfelmus dazu servieren." }
    ]
  },
  {
    id: "kaeferbohnensalat", name: "Warmer Käferbohnensalat mit Kernöl, Ei und Erdäpfeln", origin: "Österreich", flag: "AT", time: 20,
    colors: ["#5E3A2A", "#F4ECDF", "#7F9E5E", "#E9C98E"], kid: "",
    ingredients: [
      ["Käferbohnen (Dose)", 2, "Dose", "dry"], ["Kleine Erdäpfel (Drillinge)", 500, "g", "veg"], ["Eier", 4, "Stk", "fresh"], ["Rote Zwiebel", 1, "Stk", "veg"], ["Kürbiskernöl", 4, "EL", "pantry"], ["Apfelessig", 3, "EL", "pantry"], ["Vogerlsalat", 80, "g", "veg"], ["Bauernbrot", 3, "Scheibe", "bread"]
    ],
    steps: [
      { icon: "boil", text: "Koche {Kleine Erdäpfel (Drillinge)} mit Schale in Salzwasser 15 Minuten weich. Koche {Eier} in einem zweiten Topf 9 Minuten hart und schreck sie kalt ab.", timer: 900 },
      { icon: "chop", text: "Schäle {Rote Zwiebel} und schneide sie in sehr feine Ringe. Gieß {Käferbohnen (Dose)} in ein Sieb und spül sie ab." },
      { icon: "mix", text: "Verrühre {Apfelessig}, 3 EL warmes Wasser, 1 TL Salz und Pfeffer. Misch Bohnen, Zwiebel und die halbierten warmen Erdäpfel damit." },
      { icon: "mix", text: "Wasche {Vogerlsalat} und heb ihn unter. Träufle {Kürbiskernöl} darüber." },
      { icon: "serve", text: "Schäl die Eier, viertle sie und leg sie auf den Salat. Mit {Bauernbrot} servieren." }
    ]
  },
  {
    id: "pitapizza", name: "Pita-Pizzen mit Schinken, Mais und Mozzarella", origin: "Italien", flag: "IT", time: 15, wait: 10,
    colors: ["#C9503A", "#F4ECDF", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Pita- oder Fladenbrote", 4, "Stk", "bread"], ["Passierte Paradeiser", 200, "g", "dry"], ["Oregano", 1, "TL", "pantry"], ["Kochschinken", 150, "g", "meat"], ["Mais (Dose)", 150, "g", "dry"], ["Mozzarella", 2, "Stk", "fresh"], ["Rucola oder Basilikum", 1, "Handvoll", "veg"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 220 Grad Ober-/Unterhitze vor und lege ein Blech mit Backpapier aus." },
      { icon: "mix", text: "Würze {Passierte Paradeiser} mit {Oregano} und einer Prise Salz." },
      { icon: "chop", text: "Schneide {Kochschinken} in Streifen. Lass {Mais (Dose)} abtropfen. Zupf {Mozzarella} in kleine Stücke." },
      { icon: "mix", text: "Leg {Pita- oder Fladenbrote} aufs Blech, bestreich sie mit der Sauce und belege sie mit Schinken, Mais und Mozzarella." },
      { icon: "oven", text: "Backe die Pita-Pizzen 8 bis 10 Minuten, bis der Käse geschmolzen ist und die Ränder knusprig sind.", timer: 600 },
      { icon: "serve", text: "Mit {Rucola oder Basilikum} belegen und in Stücke schneiden." }
    ]
  },
  {
    id: "piroggen", name: "Piroggen mit Röstzwiebeln und Sauerrahm", origin: "Polen", flag: "PL", time: 20,
    colors: ["#E9C98E", "#F4ECDF", "#C69A6A", "#8FAE7F"], kid: "",
    ingredients: [
      ["Piroggen mit Erdäpfel-Topfen-Fülle (TK)", 800, "g", "frozen"], ["Zwiebeln", 2, "Stk", "veg"], ["Butter", 40, "g", "fresh"], ["Sauerrahm", 200, "g", "fresh"], ["Dille", 0.5, "Bund", "veg"], ["Gurke", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Bring in einem großen Topf Salzwasser zum Kochen. Gib {Piroggen mit Erdäpfel-Topfen-Fülle (TK)} hinein und koche sie nach Packung, meist 4 bis 5 Minuten, bis sie oben schwimmen. Mit einem Schaumlöffel herausheben.", timer: 300 },
      { icon: "chop", text: "Schäle {Zwiebeln} und schneide sie in feine Halbringe." },
      { icon: "pan", text: "Lass {Butter} in einer großen Pfanne auf mittlerer Hitze schmelzen und brate die Zwiebeln 8 Minuten, bis sie goldbraun sind.", timer: 480 },
      { icon: "pan", text: "Gib die Piroggen in die Pfanne und brate sie 2 Minuten pro Seite, bis sie leicht knusprig sind.", timer: 240 },
      { icon: "chop", text: "Hacke {Dille} fein und rühr sie unter {Sauerrahm}. Schneide {Gurke} in dünne Scheiben und salze sie leicht." },
      { icon: "serve", text: "Piroggen mit den Röstzwiebeln, dem Dillrahm und dem Gurkensalat servieren." }
    ]
  },
  {
    id: "okonomiyaki", name: "Okonomiyaki – japanische Krautpfannkuchen", origin: "Japan", flag: "JP", time: 30,
    colors: ["#C8743F", "#F5F1E8", "#9FB07E", "#E9C98E"], kid: "",
    ingredients: [
      ["Weißkraut", 300, "g", "veg"], ["Glattes Mehl", 150, "g", "pantry"], ["Eier", 3, "Stk", "fresh"], ["Gemüsebrühe", 150, "ml", "pantry"], ["Frühlingszwiebeln", 3, "Stk", "veg"], ["Frühstücksspeck", 6, "Scheibe", "meat"], ["Öl", 2, "EL", "pantry"], ["Ketchup", 3, "EL", "pantry"], ["Worcestersauce", 1, "EL", "pantry"], ["Mayonnaise", 3, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Schneide {Weißkraut} in sehr feine Streifen und dann quer in 2 cm Stücke. Schneide {Frühlingszwiebeln} in feine Ringe." },
      { icon: "mix", text: "Verrühre {Glattes Mehl}, {Eier}, {Gemüsebrühe} und eine Prise Salz zu einem glatten Teig. Heb Kraut und zwei Drittel der Frühlingszwiebeln unter." },
      { icon: "pan", text: "Erhitze die Hälfte von {Öl} in einer beschichteten Pfanne auf mittlerer Hitze. Gib die Hälfte des Teigs hinein, streich ihn 2 cm dick rund und leg 3 Scheiben von {Frühstücksspeck} darauf.", timer: 60 },
      { icon: "pan", text: "Brate den Pfannkuchen mit Deckel 5 Minuten, bis die Unterseite goldbraun ist. Wende ihn mithilfe eines Tellers und brate ihn noch 5 Minuten, bis er innen gar ist. Den zweiten genauso backen.", timer: 600 },
      { icon: "mix", text: "Verrühre {Ketchup} und {Worcestersauce} zu einer Sauce." },
      { icon: "serve", text: "Bestreiche die Pfannkuchen mit der Sauce, zieh Streifen von {Mayonnaise} darüber, streu die restlichen Frühlingszwiebeln darauf und schneide sie in Stücke." }
    ]
  },
  {
    id: "cashewhuhn", name: "Huhn mit Cashews und Brokkoli", origin: "China", flag: "CN", time: 25,
    colors: ["#E9C98E", "#F5F1E8", "#7F9E5E", "#C8743F"], kid: "",
    ingredients: [
      ["Jasminreis", 250, "g", "dry"], ["Hühnerbrust", 450, "g", "meat"], ["Brokkoli", 1, "Stk", "veg"], ["Cashewkerne (ungesalzen)", 60, "g", "dry"], ["Knoblauch", 2, "Zehe", "veg"], ["Ingwer", 2, "cm", "veg"], ["Sojasauce (salzreduziert)", 3, "EL", "pantry"], ["Honig", 1, "EL", "pantry"], ["Speisestärke", 1, "TL", "pantry"], ["Öl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Wasch {Jasminreis}, koche ihn mit der eineinhalbfachen Menge Wasser auf und lass ihn mit Deckel auf kleinster Flamme 15 Minuten quellen.", timer: 900 },
      { icon: "chop", text: "Schneide {Hühnerbrust} in 2 cm Würfel. Teile {Brokkoli} in kleine Röschen. Hacke {Knoblauch} fein und reibe geschälten {Ingwer}. Hacke {Cashewkerne (ungesalzen)} grob." },
      { icon: "mix", text: "Verrühre {Sojasauce (salzreduziert)}, {Honig}, {Speisestärke} und 80 ml Wasser in einer Tasse." },
      { icon: "pan", text: "Röste die Cashews in einer trockenen Pfanne 2 Minuten goldbraun und nimm sie heraus. Erhitze {Öl} in der Pfanne auf starker Hitze und brate das Huhn 5 Minuten, bis es nicht mehr rosa ist.", timer: 420 },
      { icon: "pan", text: "Gib Brokkoli, Knoblauch, Ingwer und 3 EL Wasser dazu und brate alles mit Deckel 4 Minuten, bis der Brokkoli bissfest ist. Gieß die Sauce dazu und lass sie 1 Minute andicken.", timer: 300 },
      { icon: "serve", text: "Cashews darüberstreuen und mit Reis servieren." }
    ]
  },
  {
    id: "putenpreiselbeer", name: "Putenbrust in Preiselbeer-Rahm mit Erdäpfelpüree", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#8C3A5B", "#F4ECDF", "#E9C98E", "#9FB07E"], kid: "",
    ingredients: [
      ["Putenbrust", 450, "g", "meat"], ["Mehlige Erdäpfel", 700, "g", "veg"], ["Milch", 150, "ml", "fresh"], ["Butter", 30, "g", "fresh"], ["Zwiebel", 1, "Stk", "veg"], ["Preiselbeeren (Glas)", 3, "EL", "dry"], ["Schlagobers", 150, "ml", "fresh"], ["Hühnersuppe oder Gemüsebrühe", 100, "ml", "pantry"], ["Öl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Mehlige Erdäpfel}, schneide sie in grobe Stücke und koche sie in Salzwasser 15 bis 18 Minuten, bis sie ganz weich sind.", timer: 1020 },
      { icon: "chop", text: "Schneide {Putenbrust} in 1,5 cm dicke Medaillons und salze und pfeffere sie. Schäle {Zwiebel} und hacke sie fein." },
      { icon: "pan", text: "Erhitze {Öl} in einer Pfanne auf mittlerer bis starker Hitze. Brate die Medaillons pro Seite 3 Minuten, bis sie goldbraun und innen nicht mehr rosa sind. Herausnehmen und abdecken.", timer: 360 },
      { icon: "boil", text: "Dünste die Zwiebel in derselben Pfanne 2 Minuten. Gieß {Hühnersuppe oder Gemüsebrühe} und {Schlagobers} dazu, rühr {Preiselbeeren (Glas)} ein und lass die Sauce 4 Minuten einköcheln, bis sie leicht dick ist. Mit Salz abschmecken.", timer: 360 },
      { icon: "pan", text: "Leg die Pute mit dem ausgetretenen Saft zurück in die Sauce und lass sie 1 Minute ziehen.", timer: 60 },
      { icon: "mix", text: "Gieß die Erdäpfel ab und stampfe sie mit warmer {Milch} und {Butter} zu einem cremigen Püree. Salzen." },
      { icon: "serve", text: "Putenmedaillons mit dem Preiselbeer-Rahm und dem Püree servieren." }
    ]
  },
  {
    id: "sauerkrautauflauf", name: "Sauerkraut-Erdäpfel-Auflauf mit Selchfleisch", origin: "Österreich", flag: "AT", time: 25, wait: 25,
    colors: ["#E8D2B0", "#F4ECDF", "#C69A6A", "#9FB07E"], kid: "",
    ingredients: [
      ["Mehlige Erdäpfel", 800, "g", "veg"], ["Sauerkraut", 400, "g", "fresh"], ["Selchfleisch oder Kochschinken", 200, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Milch", 150, "ml", "fresh"], ["Butter", 30, "g", "fresh"], ["Kümmel", 0.5, "TL", "pantry"], ["Geriebener Käse", 80, "g", "fresh"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Mehlige Erdäpfel}, schneide sie in Stücke und koche sie in Salzwasser 15 Minuten weich. Heize den Ofen auf 200 Grad Ober-/Unterhitze vor.", timer: 900 },
      { icon: "chop", text: "Schäle {Zwiebel} und hacke sie fein. Schneide {Selchfleisch oder Kochschinken} in kleine Würfel. Lass {Sauerkraut} abtropfen und drück es leicht aus." },
      { icon: "pan", text: "Brate Zwiebel und Fleisch in einem Topf mit der Hälfte von {Butter} 4 Minuten an. Gib Sauerkraut und {Kümmel} dazu und dünste es 5 Minuten mit.", timer: 540 },
      { icon: "mix", text: "Gieß die Erdäpfel ab und stampfe sie mit warmer {Milch} und der restlichen Butter zu einem Püree. Salzen." },
      { icon: "oven", text: "Streich die Hälfte des Pürees in eine Auflaufform, verteil das Sauerkraut darauf und deck es mit dem restlichen Püree ab. Streu {Geriebener Käse} darüber und backe alles 20 bis 25 Minuten, bis die Oberfläche goldbraun ist.", timer: 1500 },
      { icon: "serve", text: "Kurz ruhen lassen und mit einem großen Löffel portionieren." }
    ]
  },
  {
    id: "zandersauerkraut", name: "Zander auf Rahmsauerkraut mit Petersilerdäpfeln", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#F4ECDF", "#E9C98E", "#9FB07E", "#C69A6A"], kid: "",
    ingredients: [
      ["Zanderfilets mit Haut", 4, "Stk", "meat"], ["Sauerkraut", 400, "g", "fresh"], ["Schlagobers", 100, "ml", "fresh"], ["Speckige Erdäpfel", 600, "g", "veg"], ["Petersilie", 0.5, "Bund", "veg"], ["Butter", 30, "g", "fresh"], ["Glattes Mehl", 2, "EL", "pantry"], ["Öl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Speckige Erdäpfel}, halbiere große und koche sie in Salzwasser 18 Minuten weich.", timer: 1080 },
      { icon: "boil", text: "Gib {Sauerkraut} mit 50 ml Wasser in einen Topf und lass es mit Deckel 10 Minuten leise dünsten. Rühr {Schlagobers} ein und lass es 3 Minuten weiter köcheln, bis es cremig ist.", timer: 780 },
      { icon: "mix", text: "Tupfe {Zanderfilets mit Haut} trocken, prüfe sie mit den Fingern auf Gräten und zieh sie mit einer Pinzette heraus. Salze die Filets und bestäube die Hautseite mit {Glattes Mehl}." },
      { icon: "pan", text: "Erhitze {Öl} in einer Pfanne auf mittlerer bis starker Hitze. Brate die Filets mit der Hautseite nach unten 4 Minuten, bis die Haut knusprig ist. Wenden und noch 1 Minute braten.", timer: 300 },
      { icon: "mix", text: "Hacke {Petersilie} fein. Gieß die Erdäpfel ab und schwenk sie mit {Butter} und Petersilie." },
      { icon: "serve", text: "Rahmsauerkraut auf die Teller geben, den Zander mit der Haut nach oben darauflegen und die Erdäpfel daneben." }
    ]
  },
  {
    id: "scheiterhaufen", name: "Scheiterhaufen mit Äpfeln und Vanillesauce", origin: "Österreich", flag: "AT", time: 20, wait: 35,
    colors: ["#E9C98E", "#F4ECDF", "#C69A6A", "#D99C8A"], kid: "",
    ingredients: [
      ["Semmeln oder Briochestriezel vom Vortag", 250, "g", "bread"], ["Milch", 400, "ml", "fresh"], ["Eier", 3, "Stk", "fresh"], ["Zucker", 50, "g", "pantry"], ["Äpfel", 3, "Stk", "veg"], ["Zimt", 1, "TL", "pantry"], ["Rosinen (optional)", 30, "g", "dry"], ["Butter", 30, "g", "fresh"], ["Vanillesauce (fertig)", 500, "ml", "fresh"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 180 Grad Ober-/Unterhitze vor. Fette eine Auflaufform mit etwas von {Butter} ein." },
      { icon: "chop", text: "Schneide {Semmeln oder Briochestriezel vom Vortag} in 1 cm dicke Scheiben. Schäle {Äpfel}, entferne das Kerngehäuse und schneide sie in dünne Spalten." },
      { icon: "mix", text: "Verquirle {Milch}, {Eier}, {Zucker} und eine Prise Salz in einer Schüssel." },
      { icon: "mix", text: "Schichte Brot und Äpfel abwechselnd in die Form. Streu {Zimt} und {Rosinen (optional)} zwischen die Schichten. Gieß die Eiermilch gleichmäßig darüber und drück das Brot leicht an. 10 Minuten ziehen lassen.", timer: 600 },
      { icon: "oven", text: "Leg die restliche Butter in Flöckchen darauf und backe den Scheiterhaufen 30 bis 35 Minuten, bis er goldbraun und die Eiermilch gestockt ist.", timer: 2100 },
      { icon: "serve", text: "Erwärme {Vanillesauce (fertig)} kurz und serviere sie zum warmen Scheiterhaufen." }
    ]
  },
  {
    id: "weihnachtsblech", name: "Weihnachtliches Huhn-Blech mit Kohlsprossen und Maroni", origin: "Österreich", flag: "AT", time: 20, wait: 40,
    colors: ["#7F9E5E", "#F4ECDF", "#7A4E33", "#E9C98E"], kid: "",
    ingredients: [
      ["Hühnerunterkeulen", 8, "Stk", "meat"], ["Kohlsprossen", 400, "g", "veg"], ["Speckige Erdäpfel", 600, "g", "veg"], ["Maroni (gekocht, vakuumiert)", 200, "g", "dry"], ["Rote Zwiebel", 1, "Stk", "veg"], ["Olivenöl", 3, "EL", "pantry"], ["Honig", 2, "EL", "pantry"], ["Senf", 1, "EL", "pantry"], ["Thymian", 3, "Zweig", "veg"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Umluft vor und lege ein großes Blech mit Backpapier aus." },
      { icon: "chop", text: "Putze {Kohlsprossen} und halbiere sie. Wasche {Speckige Erdäpfel} und schneide sie in 3 cm große Stücke. Schäle {Rote Zwiebel} und schneide sie in Spalten." },
      { icon: "mix", text: "Verrühre {Olivenöl}, {Honig}, {Senf}, 1 TL Salz und die Blätter von {Thymian}. Wende {Hühnerunterkeulen} darin und leg sie auf das Blech." },
      { icon: "mix", text: "Mische Gemüse und Erdäpfel mit dem restlichen Honig-Senf-Öl und verteil alles rund um das Huhn." },
      { icon: "oven", text: "Backe alles 30 Minuten. Gib dann {Maroni (gekocht, vakuumiert)} dazu und backe weitere 10 Minuten, bis das Huhn goldbraun ist und beim Einstechen klarer Saft austritt.", timer: 2400 },
      { icon: "serve", text: "Direkt vom Blech servieren." }
    ]
  },
  {
    id: "kuerbisrisotto", name: "Kürbis-Risotto mit Parmesan", origin: "Italien", flag: "IT", time: 30,
    colors: ["#E39B4F", "#F4ECDF", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Risottoreis", 250, "g", "dry"], ["Hokkaido-Kürbis", 400, "g", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Gemüsebrühe", 900, "ml", "pantry"], ["Butter", 30, "g", "fresh"], ["Parmesan", 50, "g", "fresh"], ["Olivenöl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "chop", text: "Wasche {Hokkaido-Kürbis}, entkerne ihn und schneide ihn mit Schale in 1 cm kleine Würfel. Schäle {Zwiebel} und hacke sie fein. Erhitze {Gemüsebrühe} in einem kleinen Topf." },
      { icon: "pan", text: "Erhitze {Olivenöl} und die Hälfte von {Butter} in einem breiten Topf auf mittlerer Hitze. Dünste Zwiebel und Kürbis 4 Minuten, gib {Risottoreis} dazu und rühr 1 Minute, bis die Körner glänzen.", timer: 300 },
      { icon: "boil", text: "Gieß einen Schöpfer heiße Brühe dazu und rühr, bis sie fast aufgesogen ist. Mach so weiter, etwa 18 Minuten, bis der Reis cremig und gerade weich ist. Der Kürbis zerfällt dabei teilweise und macht das Risotto orange.", timer: 1080 },
      { icon: "mix", text: "Nimm den Topf vom Herd. Reibe {Parmesan} dazu, rühr die restliche Butter unter und schmeck mit Salz und Pfeffer ab." },
      { icon: "serve", text: "Mit Deckel 2 Minuten ruhen lassen und in tiefen Tellern servieren." }
    ]
  },
  {
    id: "raclettekartoffeln", name: "Raclette-Erdäpfel aus dem Ofen mit Gurkerl", origin: "Schweiz", flag: "CH", time: 15, wait: 35,
    colors: ["#E9C98E", "#F4ECDF", "#7F9E5E", "#C69A6A"], kid: "",
    ingredients: [
      ["Kleine Erdäpfel (Drillinge)", 800, "g", "veg"], ["Raclettekäse in Scheiben", 250, "g", "fresh"], ["Olivenöl", 2, "EL", "pantry"], ["Essiggurkerl", 6, "Stk", "dry"], ["Silberzwiebeln (Glas)", 80, "g", "dry"], ["Kochschinken (optional)", 100, "g", "meat"], ["Gemischter Salat", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor. Halbiere {Kleine Erdäpfel (Drillinge)}, misch sie mit {Olivenöl} und Salz und leg sie mit der Schnittfläche nach unten auf ein Blech mit Backpapier." },
      { icon: "oven", text: "Backe die Erdäpfel 25 Minuten, bis sie weich und unten goldbraun sind.", timer: 1500 },
      { icon: "chop", text: "Schneide {Raclettekäse in Scheiben} in Stücke, die etwas größer sind als die Erdäpfelhälften." },
      { icon: "oven", text: "Dreh die Erdäpfel um, leg auf jede Hälfte ein Stück Käse und backe sie noch 5 bis 8 Minuten, bis der Käse geschmolzen ist und Blasen wirft.", timer: 480 },
      { icon: "serve", text: "Mit {Essiggurkerl}, {Silberzwiebeln (Glas)}, {Kochschinken (optional)} und {Gemischter Salat} servieren." }
    ]
  },
  {
    id: "chickenpotpie", name: "Huhn-Pie mit Gemüse unter Blätterteig", origin: "USA", flag: "US", time: 25, wait: 25,
    colors: ["#E9C98E", "#F4ECDF", "#8FAE7F", "#C8743F"], kid: "",
    ingredients: [
      ["Hühnerbrust", 400, "g", "meat"], ["Karotten", 2, "Stk", "veg"], ["Erbsen", 150, "g", "frozen"], ["Champignons", 150, "g", "veg"], ["Zwiebel", 1, "Stk", "veg"], ["Butter", 30, "g", "fresh"], ["Glattes Mehl", 2, "EL", "pantry"], ["Hühnersuppe oder Gemüsebrühe", 250, "ml", "pantry"], ["Schlagobers", 100, "ml", "fresh"], ["Blätterteig (Kühlregal)", 1, "Packung", "fresh"], ["Eier", 1, "Stk", "fresh"]
    ],
    steps: [
      { icon: "chop", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor. Schneide {Hühnerbrust} in 2 cm Würfel. Schäle {Karotten} und schneide sie in Scheiben. Schneide {Champignons} in Viertel und schäle und hacke {Zwiebel}." },
      { icon: "pan", text: "Lass {Butter} in einem großen Topf auf mittlerer Hitze schmelzen. Brate Huhn, Zwiebel, Karotten und Pilze 6 Minuten, bis das Huhn nicht mehr rosa ist.", timer: 360 },
      { icon: "boil", text: "Streu {Glattes Mehl} darüber und rühr 1 Minute. Gieß {Hühnersuppe oder Gemüsebrühe} und {Schlagobers} unter Rühren dazu und lass alles 3 Minuten köcheln, bis es dick ist. Rühr {Erbsen} unter und salze und pfeffere.", timer: 240 },
      { icon: "mix", text: "Fülle die Masse in eine Auflaufform. Leg {Blätterteig (Kühlregal)} darüber, drück den Rand an und schneide zwei kleine Schlitze in die Mitte. Bestreich den Teig mit verquirltem {Eier}." },
      { icon: "oven", text: "Backe den Pie 20 bis 25 Minuten, bis der Teig aufgegangen und goldbraun ist.", timer: 1500 },
      { icon: "serve", text: "5 Minuten ruhen lassen, dann mit einem großen Löffel portionieren." }
    ]
  },
  {
    id: "gyudon", name: "Gyudon – Rindfleisch mit Zwiebeln auf Reis", origin: "Japan", flag: "JP", time: 25,
    colors: ["#7A4E33", "#F5F1E8", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Sushi- oder Jasminreis", 250, "g", "dry"], ["Rindfleisch hauchdünn geschnitten", 350, "g", "meat"], ["Zwiebeln", 2, "Stk", "veg"], ["Sojasauce (salzreduziert)", 3, "EL", "pantry"], ["Honig", 1, "EL", "pantry"], ["Gemüsebrühe", 200, "ml", "pantry"], ["Frühlingszwiebel", 1, "Stk", "veg"], ["Gurke", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "rice", text: "Wasch {Sushi- oder Jasminreis}, koch ihn mit der eineinhalbfachen Menge Wasser auf und lass ihn mit Deckel auf kleinster Flamme 15 Minuten quellen.", timer: 900 },
      { icon: "chop", text: "Schäle {Zwiebeln} und schneide sie in dünne Streifen. Schneide {Rindfleisch hauchdünn geschnitten} in mundgerechte Stücke, falls nötig." },
      { icon: "boil", text: "Gib {Gemüsebrühe}, {Sojasauce (salzreduziert)} und {Honig} in eine breite Pfanne und bring alles zum Köcheln. Lass die Zwiebeln darin 5 Minuten weich köcheln.", timer: 300 },
      { icon: "boil", text: "Leg das Rindfleisch hinein und lass es 2 bis 3 Minuten mitköcheln, bis es nicht mehr rosa ist. Nicht länger, sonst wird es zäh.", timer: 180 },
      { icon: "chop", text: "Schneide {Frühlingszwiebel} in feine Ringe und {Gurke} in dünne Scheiben." },
      { icon: "serve", text: "Reis in Schüsseln füllen, Fleisch, Zwiebeln und etwas Sud darübergeben und mit Frühlingszwiebel bestreuen. Gurke dazu servieren." }
    ]
  },
  {
    id: "croquemonsieur", name: "Croque Monsieur aus dem Ofen mit Salat", origin: "Frankreich", flag: "FR", time: 20, wait: 12,
    colors: ["#E9C98E", "#F4ECDF", "#D99C8A", "#8FAE7F"], kid: "",
    ingredients: [
      ["Toastbrot", 8, "Scheibe", "bread"], ["Kochschinken", 6, "Scheibe", "meat"], ["Geriebener Käse", 150, "g", "fresh"], ["Butter", 20, "g", "fresh"], ["Glattes Mehl", 1, "EL", "pantry"], ["Milch", 200, "ml", "fresh"], ["Muskatnuss", 0, "", "pantry"], ["Gemischter Salat", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 220 Grad Ober-/Unterhitze vor und lege ein Blech mit Backpapier aus." },
      { icon: "boil", text: "Lass {Butter} in einem kleinen Topf schmelzen, rühr {Glattes Mehl} ein und gieß nach 1 Minute {Milch} unter ständigem Rühren dazu. 3 Minuten köcheln lassen, bis eine dicke Sauce entsteht. Mit Salz und {Muskatnuss} würzen und die Hälfte von {Geriebener Käse} einrühren.", timer: 240 },
      { icon: "mix", text: "Leg 4 Scheiben {Toastbrot} aufs Blech, bestreich sie dünn mit Sauce, leg {Kochschinken} darauf und deck sie mit den übrigen Toastscheiben ab." },
      { icon: "oven", text: "Streich die restliche Sauce oben drauf, streu den restlichen Käse darüber und backe die Toasts 10 bis 12 Minuten, bis sie goldbraun und knusprig sind.", timer: 720 },
      { icon: "serve", text: "Diagonal halbieren und mit {Gemischter Salat} servieren." }
    ]
  },
  {
    id: "speckknoedel", name: "Speckknödel in Butter mit Vogerlsalat", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#E9C98E", "#F4ECDF", "#C69A6A", "#8FAE7F"], kid: "",
    ingredients: [
      ["Knödelbrot", 250, "g", "bread"], ["Milch", 250, "ml", "fresh"], ["Eier", 2, "Stk", "fresh"], ["Speckwürfel", 120, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Petersilie", 0.5, "Bund", "veg"], ["Glattes Mehl", 2, "EL", "pantry"], ["Butter", 40, "g", "fresh"], ["Vogerlsalat", 100, "g", "veg"], ["Apfelessig", 2, "EL", "pantry"], ["Öl", 2, "EL", "pantry"]
    ],
    steps: [
      { icon: "pan", text: "Schäle {Zwiebel} und hacke sie fein. Brate {Speckwürfel} und Zwiebel in einer Pfanne auf mittlerer Hitze 4 Minuten, bis die Zwiebel glasig ist.", timer: 240 },
      { icon: "mix", text: "Erwärme {Milch} kurz und gieß sie über {Knödelbrot} in einer großen Schüssel. Gib Speck, Zwiebel, {Eier}, {Glattes Mehl}, gehackte {Petersilie} und 1 TL Salz dazu und knete alles gut durch. 10 Minuten rasten lassen.", timer: 600 },
      { icon: "boil", text: "Bring in einem großen Topf reichlich Salzwasser zum Kochen." },
      { icon: "chop", text: "Forme mit nassen Händen 8 Knödel, etwa so groß wie ein Tennisball, und drück sie fest zusammen, damit sie nicht zerfallen." },
      { icon: "boil", text: "Leg die Knödel ins Wasser, schalte auf kleine Flamme und lass sie 15 Minuten leicht ziehen, nicht sprudelnd kochen. Sie sind fertig, wenn sie oben schwimmen.", timer: 900 },
      { icon: "mix", text: "Wasche {Vogerlsalat} und mach ihn mit {Apfelessig}, {Öl} und einer Prise Salz an." },
      { icon: "serve", text: "Lass {Butter} schmelzen, bis sie leicht nussig riecht. Knödel mit Schaumlöffel herausheben, mit der Butter beträufeln und mit dem Salat servieren." }
    ]
  },
  {
    id: "gefuelltechampignons", name: "Gefüllte Champignons mit Faschiertem und Käse", origin: "Österreich", flag: "AT", time: 25, wait: 20,
    colors: ["#C69A6A", "#F4ECDF", "#E9C98E", "#7F9E5E"], kid: "",
    ingredients: [
      ["Große Champignons", 12, "Stk", "veg"], ["Gemischtes Faschiertes", 300, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 1, "Zehe", "veg"], ["Frischkäse", 100, "g", "fresh"], ["Geriebener Käse", 80, "g", "fresh"], ["Petersilie", 0.5, "Bund", "veg"], ["Baguette", 1, "Stk", "bread"], ["Olivenöl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 200 Grad Ober-/Unterhitze vor und lege ein Blech mit Backpapier aus." },
      { icon: "chop", text: "Putze {Große Champignons} mit Küchenpapier, dreh die Stiele heraus und hacke sie fein. Schäle {Zwiebel} und hacke sie fein, presse {Knoblauch}. Hacke {Petersilie}." },
      { icon: "pan", text: "Erhitze {Olivenöl} in einer Pfanne auf starker Hitze und brate {Gemischtes Faschiertes} 5 Minuten krümelig. Gib Zwiebel, Knoblauch und die gehackten Stiele dazu und brate 3 Minuten weiter. Salzen und pfeffern.", timer: 480 },
      { icon: "mix", text: "Nimm die Pfanne vom Herd und rühr {Frischkäse} und die Petersilie unter." },
      { icon: "oven", text: "Leg die Pilzköpfe mit der Öffnung nach oben aufs Blech, füll sie mit der Masse und streu {Geriebener Käse} darauf. 18 bis 20 Minuten backen, bis die Pilze weich und der Käse goldbraun ist.", timer: 1200 },
      { icon: "serve", text: "Mit aufgeschnittenem {Baguette} servieren." }
    ]
  },
  {
    id: "hirsepfanne", name: "Hirse-Gemüse-Pfanne mit Feta", origin: "Österreich", flag: "AT", time: 25,
    colors: ["#E9C98E", "#F4ECDF", "#7F9E5E", "#E39B4F"], kid: "",
    ingredients: [
      ["Hirse", 200, "g", "dry"], ["Gemüsebrühe", 450, "ml", "pantry"], ["Zucchini", 1, "Stk", "veg"], ["Karotten", 2, "Stk", "veg"], ["Erbsen", 150, "g", "frozen"], ["Frühlingszwiebeln", 2, "Stk", "veg"], ["Feta", 150, "g", "fresh"], ["Olivenöl", 2, "EL", "pantry"], ["Zitrone", 0.5, "Stk", "veg"]
    ],
    steps: [
      { icon: "boil", text: "Spül {Hirse} in einem Sieb heiß ab, damit sie nicht bitter schmeckt. Koch sie mit {Gemüsebrühe} auf und lass sie mit Deckel auf kleiner Flamme 15 Minuten quellen, bis die Flüssigkeit aufgesogen ist.", timer: 900 },
      { icon: "chop", text: "Schäle {Karotten} und schneide sie in kleine Würfel. Schneide {Zucchini} in Würfel von etwa 1 cm und {Frühlingszwiebeln} in Ringe." },
      { icon: "pan", text: "Erhitze {Olivenöl} in einer großen Pfanne auf mittlerer Hitze. Brate die Karotten 4 Minuten, dann Zucchini und {Erbsen} weitere 4 Minuten, bis alles bissfest ist.", timer: 480 },
      { icon: "mix", text: "Gib die Hirse und die Frühlingszwiebeln dazu und vermisch alles. Mit Salz und dem Saft von {Zitrone} abschmecken." },
      { icon: "serve", text: "Auf Teller verteilen und {Feta} darüber bröseln." }
    ]
  },
  {
    id: "huhnreisfleisch", name: "Huhn-Reisfleisch mit Erbsen", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#E9B44C", "#F4ECDF", "#7F9E5E", "#C8743F"], kid: "",
    ingredients: [
      ["Hühneroberkeulen ohne Haut", 450, "g", "meat"], ["Langkornreis", 250, "g", "dry"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 1, "Zehe", "veg"], ["Paprikapulver edelsüß", 2, "TL", "pantry"], ["Tomatenmark", 1, "EL", "pantry"], ["Hühnersuppe oder Gemüsebrühe", 600, "ml", "pantry"], ["Erbsen", 150, "g", "frozen"], ["Öl", 2, "EL", "pantry"], ["Geriebener Parmesan", 30, "g", "fresh"]
    ],
    steps: [
      { icon: "chop", text: "Schneide {Hühneroberkeulen ohne Haut} in 2 cm Würfel. Schäle {Zwiebel} und hacke sie fein, presse {Knoblauch}." },
      { icon: "pan", text: "Erhitze {Öl} in einem breiten Topf auf mittlerer bis starker Hitze. Brate das Huhn 5 Minuten rundum an, gib Zwiebel und Knoblauch dazu und brate 2 Minuten weiter.", timer: 420 },
      { icon: "mix", text: "Rühr {Tomatenmark}, {Paprikapulver edelsüß} und {Langkornreis} ein und brate alles 1 Minute unter Rühren." },
      { icon: "boil", text: "Gieß {Hühnersuppe oder Gemüsebrühe} dazu, salze und lass alles mit Deckel auf kleiner Flamme 18 Minuten garen, bis der Reis weich ist. Zwischendurch einmal umrühren.", timer: 1080 },
      { icon: "boil", text: "Rühr {Erbsen} unter und lass sie mit Deckel 3 Minuten heiß werden.", timer: 180 },
      { icon: "serve", text: "Mit {Geriebener Parmesan} bestreuen und servieren." }
    ]
  },
  {
    id: "lachsroesti", name: "Lachsfilet mit Senf-Dillsauce und Erdäpfelrösti", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#E39B4F", "#F4ECDF", "#E9C98E", "#8FAE7F"], kid: "",
    ingredients: [
      ["Lachsfilet mit Haut", 450, "g", "meat"], ["Festkochende Erdäpfel", 600, "g", "veg"], ["Eier", 1, "Stk", "fresh"], ["Öl", 4, "EL", "pantry"], ["Sauerrahm", 150, "g", "fresh"], ["Senf", 1, "EL", "pantry"], ["Honig", 1, "TL", "pantry"], ["Dille", 0.5, "Bund", "veg"], ["Gurke", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "chop", text: "Schäle {Festkochende Erdäpfel} und reibe sie grob. Drück sie in einem sauberen Küchentuch kräftig aus. Mische sie mit {Eier} und 1 TL Salz." },
      { icon: "pan", text: "Erhitze 3 EL von {Öl} in einer großen Pfanne auf mittlerer Hitze. Setz 6 flache Häufchen hinein, drück sie flach und brate sie pro Seite 5 Minuten, bis sie goldbraun und knusprig sind. Auf Küchenpapier legen.", timer: 600 },
      { icon: "mix", text: "Hacke {Dille} fein und verrühre sie mit {Sauerrahm}, {Senf}, {Honig} und einer Prise Salz." },
      { icon: "pan", text: "Teile {Lachsfilet mit Haut} in Portionen und salze sie. Brate sie im restlichen Öl mit der Hautseite nach unten 4 Minuten, wenden und noch 2 Minuten braten, bis der Fisch innen gerade nicht mehr glasig ist.", timer: 360 },
      { icon: "chop", text: "Schneide {Gurke} in dünne Scheiben." },
      { icon: "serve", text: "Lachs mit Rösti, Senf-Dillsauce und Gurke servieren." }
    ]
  },
  {
    id: "topfenerdaepfelnockerl", name: "Topfen-Erdäpfel-Nockerl mit Salbeibutter", origin: "Österreich", flag: "AT", time: 30,
    colors: ["#F4ECDF", "#E9C98E", "#7F9E5E", "#C69A6A"], kid: "",
    ingredients: [
      ["Mehlige Erdäpfel", 500, "g", "veg"], ["Topfen (20 %)", 200, "g", "fresh"], ["Eier", 1, "Stk", "fresh"], ["Glattes Mehl", 120, "g", "pantry"], ["Butter", 50, "g", "fresh"], ["Salbeiblätter", 10, "Stk", "veg"], ["Parmesan", 40, "g", "fresh"]
    ],
    steps: [
      { icon: "boil", text: "Schäle {Mehlige Erdäpfel}, schneide sie in Stücke und koche sie in Salzwasser 15 Minuten weich. Gut abdampfen lassen und mit der Presse oder dem Stampfer fein zerdrücken.", timer: 900 },
      { icon: "mix", text: "Knete die warmen Erdäpfel mit {Topfen (20 %)}, {Eier}, {Glattes Mehl} und 1 TL Salz rasch zu einem weichen Teig. Klebt er stark, etwas mehr Mehl dazu." },
      { icon: "chop", text: "Roll den Teig auf einer bemehlten Fläche zu fingerdicken Strängen und schneide sie in 2 cm lange Stücke." },
      { icon: "boil", text: "Koche die Nockerl portionsweise in leicht siedendem Salzwasser, bis sie an die Oberfläche steigen, etwa 2 bis 3 Minuten. Mit dem Schaumlöffel herausheben.", timer: 180 },
      { icon: "pan", text: "Lass {Butter} in einer großen Pfanne auf mittlerer Hitze aufschäumen, gib {Salbeiblätter} dazu und brate sie 1 Minute knusprig. Schwenk die Nockerl darin.", timer: 60 },
      { icon: "serve", text: "Mit gehobeltem {Parmesan} servieren." }
    ]
  },
  {
    id: "keema", name: "Mildes Keema – Faschiertes-Curry mit Erbsen", origin: "Indien", flag: "IN", time: 25,
    colors: ["#B5482F", "#F5F1E8", "#7F9E5E", "#E9C98E"], kid: "",
    ingredients: [
      ["Basmatireis", 250, "g", "dry"], ["Rinderfaschiertes", 400, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 2, "Zehe", "veg"], ["Ingwer", 2, "cm", "veg"], ["Milde Currypaste oder Currypulver", 2, "TL", "pantry"], ["Gehackte Paradeiser (Dose)", 1, "Dose", "dry"], ["Erbsen", 200, "g", "frozen"], ["Naturjoghurt", 150, "g", "fresh"], ["Öl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Koche {Basmatireis} nach Packung, etwa 12 Minuten.", timer: 720 },
      { icon: "chop", text: "Schäle {Zwiebel} und hacke sie fein. Presse {Knoblauch}. Schäle {Ingwer} mit einem Teelöffel und reibe ihn fein." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf mittlerer Hitze. Brate die Zwiebel 4 Minuten weich, dann Knoblauch, Ingwer und {Milde Currypaste oder Currypulver} 1 Minute.", timer: 300 },
      { icon: "pan", text: "Gib {Rinderfaschiertes} dazu und brate es auf starker Hitze 5 Minuten krümelig, bis es nicht mehr rosa ist.", timer: 300 },
      { icon: "boil", text: "Gieß {Gehackte Paradeiser (Dose)} dazu, salze und lass alles 8 Minuten köcheln. Rühr {Erbsen} für die letzten 3 Minuten ein.", timer: 480 },
      { icon: "serve", text: "Mit Reis und je einem Klecks {Naturjoghurt} servieren." }
    ]
  },
  {
    id: "salsicciabohnen", name: "Toskanische Salsiccia-Bohnen-Pfanne mit Brot", origin: "Italien", flag: "IT", time: 25,
    colors: ["#C9503A", "#F4ECDF", "#E9C98E", "#7F9E5E"], kid: "",
    ingredients: [
      ["Salsiccia oder grobe Bratwurst", 400, "g", "meat"], ["Weiße Bohnen (Dose)", 2, "Dose", "dry"], ["Gehackte Paradeiser (Dose)", 1, "Dose", "dry"], ["Zwiebel", 1, "Stk", "veg"], ["Knoblauch", 2, "Zehe", "veg"], ["Rosmarin", 1, "Zweig", "veg"], ["Babyspinat", 100, "g", "veg"], ["Olivenöl", 1, "EL", "pantry"], ["Ciabatta", 1, "Stk", "bread"], ["Parmesan", 30, "g", "fresh"]
    ],
    steps: [
      { icon: "chop", text: "Drück das Brät aus der Haut von {Salsiccia oder grobe Bratwurst} und forme kleine Bällchen. Schäle {Zwiebel} und hacke sie fein, presse {Knoblauch}." },
      { icon: "pan", text: "Erhitze {Olivenöl} in einer großen Pfanne auf mittlerer bis starker Hitze. Brate die Wurstbällchen 5 Minuten rundum braun.", timer: 300 },
      { icon: "pan", text: "Gib Zwiebel, Knoblauch und die Nadeln von {Rosmarin} dazu und brate sie 2 Minuten mit.", timer: 120 },
      { icon: "boil", text: "Gieß {Weiße Bohnen (Dose)} ab, spül sie und gib sie mit {Gehackte Paradeiser (Dose)} in die Pfanne. 10 Minuten köcheln lassen, bis die Sauce etwas eindickt. Salzen.", timer: 600 },
      { icon: "mix", text: "Rühr {Babyspinat} unter, bis er zusammenfällt." },
      { icon: "serve", text: "Mit geriebenem {Parmesan} bestreuen und mit {Ciabatta} zum Tunken servieren." }
    ]
  },
  {
    id: "mapotofu", name: "Milder Mapo-Tofu mit Faschiertem und Reis", origin: "China", flag: "CN", time: 25,
    colors: ["#B5482F", "#F5F1E8", "#F4ECDF", "#8FAE7F"], kid: "",
    ingredients: [
      ["Jasminreis", 250, "g", "dry"], ["Tofu natur (fest)", 400, "g", "fresh"], ["Schweinefaschiertes", 200, "g", "meat"], ["Knoblauch", 2, "Zehe", "veg"], ["Ingwer", 2, "cm", "veg"], ["Frühlingszwiebeln", 2, "Stk", "veg"], ["Sojasauce (salzreduziert)", 3, "EL", "pantry"], ["Hoisinsauce", 2, "EL", "pantry"], ["Speisestärke", 1, "TL", "pantry"], ["Öl", 1, "EL", "pantry"]
    ],
    steps: [
      { icon: "rice", text: "Wasch {Jasminreis}, koch ihn mit der eineinhalbfachen Menge Wasser auf und lass ihn mit Deckel auf kleinster Flamme 15 Minuten quellen.", timer: 900 },
      { icon: "chop", text: "Schneide {Tofu natur (fest)} in 2 cm Würfel. Hacke {Knoblauch} fein und reibe geschälten {Ingwer}. Schneide {Frühlingszwiebeln} in Ringe." },
      { icon: "mix", text: "Verrühre {Sojasauce (salzreduziert)}, {Hoisinsauce}, {Speisestärke} und 150 ml Wasser in einer Tasse." },
      { icon: "pan", text: "Erhitze {Öl} in einer großen Pfanne auf starker Hitze. Brate {Schweinefaschiertes} 4 Minuten krümelig, gib Knoblauch und Ingwer dazu und brate 1 Minute weiter.", timer: 300 },
      { icon: "boil", text: "Gieß die Sauce dazu, leg die Tofuwürfel hinein und lass alles 4 Minuten sanft köcheln, bis die Sauce glänzt und dick ist. Den Tofu nur vorsichtig wenden, damit er ganz bleibt.", timer: 240 },
      { icon: "serve", text: "Mit Frühlingszwiebeln bestreuen und mit Reis servieren. Wer es scharf mag, gibt bei sich Chiliöl dazu." }
    ]
  },
  {
    id: "lahmacun", name: "Türkische Fladen mit Faschiertem (Lahmacun-Art)", origin: "Türkei", flag: "TR", time: 25, wait: 12,
    colors: ["#B5482F", "#F4ECDF", "#7F9E5E", "#E9C98E"], kid: "",
    ingredients: [
      ["Pizzateig (Kühlregal)", 1, "Packung", "fresh"], ["Lammfaschiertes oder Rinderfaschiertes", 300, "g", "meat"], ["Zwiebel", 1, "Stk", "veg"], ["Tomatenmark", 2, "EL", "pantry"], ["Paprikapulver edelsüß", 1, "TL", "pantry"], ["Kreuzkümmel", 0.5, "TL", "pantry"], ["Petersilie", 0.5, "Bund", "veg"], ["Naturjoghurt", 200, "g", "fresh"], ["Zitrone", 1, "Stk", "veg"], ["Gurke", 1, "Stk", "veg"]
    ],
    steps: [
      { icon: "oven", text: "Heize den Ofen auf 240 Grad Ober-/Unterhitze vor, so heiß wie möglich." },
      { icon: "chop", text: "Schäle {Zwiebel} und reibe sie fein. Hacke die Hälfte von {Petersilie} fein." },
      { icon: "mix", text: "Knete {Lammfaschiertes oder Rinderfaschiertes} mit Zwiebel, gehackter Petersilie, {Tomatenmark}, {Paprikapulver edelsüß}, {Kreuzkümmel} und 1 TL Salz zu einer glatten Paste." },
      { icon: "mix", text: "Roll {Pizzateig (Kühlregal)} samt Backpapier aufs Blech und schneide ihn in 4 längliche Fladen. Streich die Fleischpaste hauchdünn bis an den Rand darauf." },
      { icon: "oven", text: "Backe die Fladen 10 bis 12 Minuten auf der untersten Schiene, bis der Rand knusprig und das Fleisch durch ist.", timer: 720 },
      { icon: "serve", text: "Schneide {Gurke} in Stifte und {Zitrone} in Spalten. Fladen mit Zitronensaft beträufeln, mit restlicher Petersilie und Gurke belegen und mit {Naturjoghurt} servieren. Zum Essen einrollen." }
    ]
  }
];

// Merkmale für "Passt zu euch": je mehr Merkmale ein Gericht mit euren Herz-Gerichten teilt, desto öfter wird es vorgeschlagen.
const TAGS = {
  lachs: ["fisch", "ofen", "nordisch"], teriyaki: ["huhn", "reis", "asiatisch", "bowl"],
  dal: ["vegetarisch", "topf", "indisch", "reis"], orzo: ["fleisch", "pfanne", "mediterran", "pasta"],
  shakshuka: ["vegetarisch", "ei", "pfanne", "orientalisch"], quesadilla: ["vegetarisch", "fingerfood", "pfanne", "lateinamerika"],
  gnocchi: ["vegetarisch", "ofen", "mediterran"], smorrebrod: ["fisch", "ei", "fingerfood", "nordisch", "kalt"],
  thai: ["huhn", "reis", "asiatisch", "pfanne"], pajeon: ["vegetarisch", "pfanne", "asiatisch", "fingerfood"],
  couscous: ["vegetarisch", "orientalisch", "pfanne"], lohikeitto: ["fisch", "suppe", "nordisch", "topf"],
  erbsenpasta: ["vegetarisch", "pasta", "mediterran"], tortilla: ["vegetarisch", "ei", "pfanne", "mediterran"],
  cremespinat: ["vegetarisch", "pfanne", "österreichisch", "ei"], ofenbackhuhn: ["huhn", "ofen", "österreichisch", "fingerfood"], lauchnudelauflauf: ["fleisch", "ofen", "auflauf", "österreichisch", "pasta", "rahm"], schupfnudeln: ["fleisch", "pfanne", "österreichisch"], forellemuellerin: ["fisch", "pfanne", "österreichisch"], wuerstelschlafrock: ["fleisch", "ofen", "österreichisch", "fingerfood"], thaibasilhuhn: ["huhn", "pfanne", "asiatisch", "reis"], sorrentina: ["vegetarisch", "ofen", "auflauf", "mediterran"], kofta: ["faschiert", "pfanne", "orientalisch", "fingerfood"], tomatenei: ["vegetarisch", "pfanne", "asiatisch", "reis", "ei"],
  leberkaese: ["fleisch", "pfanne", "österreichisch", "ei"], krautstrudel: ["fleisch", "ofen", "österreichisch"], knoedelmitei: ["vegetarisch", "pfanne", "österreichisch", "ei"], reisauflauf: ["vegetarisch", "ofen", "auflauf", "süß", "österreichisch"], kohlsprossengnocchi: ["fleisch", "pfanne", "österreichisch", "rahm"], ofensaibling: ["fisch", "ofen", "österreichisch"], fischcurry: ["fisch", "topf", "orientalisch", "reis"], gyozapfanne: ["fleisch", "pfanne", "asiatisch"], enchiladas: ["huhn", "ofen", "auflauf", "fingerfood"], moussaka: ["faschiert", "ofen", "auflauf", "mediterran"],
  cevapcici: ["faschiert", "pfanne", "österreichisch", "fingerfood"], kohlrabigratin: ["fleisch", "ofen", "auflauf", "österreichisch", "rahm"], gebackenerkarfiol: ["vegetarisch", "pfanne", "österreichisch", "fingerfood"], wienerschnitzel: ["fleisch", "pfanne", "österreichisch"], spaetzleauflauf: ["vegetarisch", "ofen", "auflauf", "österreichisch", "rahm"], putenspiesse: ["fleisch", "pfanne", "reis", "fingerfood"], bamigoreng: ["huhn", "pfanne", "asiatisch", "pasta"], pide: ["vegetarisch", "ofen", "orientalisch", "fingerfood"], fiskgratang: ["fisch", "ofen", "auflauf", "nordisch"], japchae: ["fleisch", "pfanne", "asiatisch", "pasta"],
  rahmwirsing: ["vegetarisch", "topf", "österreichisch", "rahm", "ei"], schweinsfiletmaroni: ["fleisch", "pfanne", "österreichisch"], roteruebenlaibchen: ["vegetarisch", "pfanne", "österreichisch", "fingerfood"], risipisi: ["fleisch", "topf", "österreichisch", "reis", "onepot"], topfennudeln: ["fleisch", "pasta", "österreichisch", "pfanne"], schwammerlgulasch: ["vegetarisch", "topf", "österreichisch", "rahm"], pastanorma: ["vegetarisch", "pasta", "mediterran"], saagpaneer: ["vegetarisch", "topf", "orientalisch", "reis"], yakisoba: ["huhn", "pfanne", "asiatisch", "pasta"], mujaddara: ["vegetarisch", "topf", "orientalisch", "reis"],
  cordonbleuhuhn: ["huhn", "ofen", "österreichisch"], tortelliniauflauf: ["fleisch", "ofen", "auflauf", "pasta", "rahm"], gefuellteofenerdaepfel: ["fleisch", "ofen", "österreichisch"], wuerstelblech: ["fleisch", "ofen", "österreichisch", "onepot"], polentaschnitten: ["vegetarisch", "pfanne", "mediterran"], lachslaibchen: ["fisch", "pfanne", "fingerfood"], sushibowl: ["fisch", "asiatisch", "reis", "bowl"], ratatouillecouscous: ["vegetarisch", "topf", "mediterran"], paellahuhn: ["huhn", "pfanne", "reis", "mediterran", "onepot"], saltimbocca: ["huhn", "pfanne", "mediterran"],
  flammkuchen: ["fleisch", "ofen", "fingerfood"], krautroulandenauflauf: ["faschiert", "ofen", "auflauf", "österreichisch"], topfengriessauflauf: ["vegetarisch", "ofen", "auflauf", "süß", "österreichisch"], bauernomelett: ["fleisch", "pfanne", "österreichisch", "ei"], mohnnudeln: ["vegetarisch", "süß", "österreichisch", "pasta"], kaeferbohnensalat: ["vegetarisch", "österreichisch", "ei"], pitapizza: ["fleisch", "ofen", "fingerfood", "mediterran"], piroggen: ["vegetarisch", "pfanne"], okonomiyaki: ["fleisch", "pfanne", "asiatisch", "ei"], cashewhuhn: ["huhn", "pfanne", "asiatisch", "reis"],
  putenpreiselbeer: ["fleisch", "pfanne", "österreichisch", "rahm"], sauerkrautauflauf: ["fleisch", "ofen", "auflauf", "österreichisch"], zandersauerkraut: ["fisch", "pfanne", "österreichisch", "rahm"], scheiterhaufen: ["vegetarisch", "ofen", "auflauf", "süß", "österreichisch"], weihnachtsblech: ["huhn", "ofen", "onepot"], kuerbisrisotto: ["vegetarisch", "topf", "reis", "mediterran", "onepot"], raclettekartoffeln: ["vegetarisch", "ofen", "fingerfood"], chickenpotpie: ["huhn", "ofen", "auflauf", "rahm"], gyudon: ["fleisch", "asiatisch", "reis", "bowl"], croquemonsieur: ["fleisch", "ofen", "fingerfood"],
  speckknoedel: ["fleisch", "topf", "österreichisch"], gefuelltechampignons: ["faschiert", "ofen", "österreichisch"], hirsepfanne: ["vegetarisch", "pfanne", "onepot"], huhnreisfleisch: ["huhn", "topf", "österreichisch", "reis", "onepot"], lachsroesti: ["fisch", "pfanne"], topfenerdaepfelnockerl: ["vegetarisch", "topf", "österreichisch"], keema: ["faschiert", "pfanne", "orientalisch", "reis"], salsicciabohnen: ["fleisch", "pfanne", "mediterran"], mapotofu: ["faschiert", "pfanne", "asiatisch", "reis"], lahmacun: ["faschiert", "ofen", "orientalisch", "fingerfood"],
  frittata: ["vegetarisch", "ei", "ofen", "fingerfood"], fischstaebchen: ["fisch", "pfanne", "fingerfood"],
  friedrice: ["huhn", "reis", "asiatisch", "pfanne"], kuerbissuppe: ["vegetarisch", "suppe", "asiatisch", "topf"],
  falafel: ["vegetarisch", "ofen", "orientalisch", "fingerfood"], koettbullar: ["fleisch", "pfanne", "nordisch"],
  sommerrolle: ["huhn", "asiatisch", "bowl", "kalt"], gemuesepasta: ["vegetarisch", "pasta", "mediterran", "topf"],
  souvlaki: ["huhn", "pfanne", "mediterran"], laibchen: ["vegetarisch", "pfanne", "fingerfood", "österreichisch"],
  kaiserschmarrn: ["vegetarisch", "süß", "pfanne", "österreichisch", "ei"],
  blechhuhn: ["huhn", "ofen", "fingerfood"], eiernockerl: ["vegetarisch", "ei", "pfanne", "österreichisch"],
  macncheese: ["vegetarisch", "pasta", "topf"], kokoscurry: ["huhn", "reis", "indisch", "topf"],
  udon: ["vegetarisch", "ei", "suppe", "asiatisch"], burritobowl: ["vegetarisch", "reis", "lateinamerika", "bowl"],
  polenta: ["vegetarisch", "topf", "mediterran"], pitapizza: ["fleisch", "ofen", "fingerfood", "mediterran"],
  hummus: ["vegetarisch", "ofen", "orientalisch", "fingerfood"], bacalhau: ["fisch", "ofen", "mediterran"],
  erbsensuppe: ["vegetarisch", "suppe", "topf"], padthai: ["vegetarisch", "asiatisch", "pfanne", "ei"],
  pyttipanna: ["fleisch", "ei", "pfanne", "nordisch"], palatschinken: ["vegetarisch", "süß", "pfanne", "österreichisch"],
  bulgur: ["fleisch", "pfanne", "orientalisch"],
  paprikahendl: ["huhn", "pfanne", "österreichisch", "rahm"], faschiertelaibchen: ["faschiert", "pfanne", "österreichisch", "fingerfood"],
  faschiertebaellchen: ["faschiert", "topf", "österreichisch", "pasta"], faschierterbraten: ["faschiert", "ofen", "österreichisch"],
  onepotbolo: ["faschiert", "onepot", "pasta", "mediterran"], onepotpesto: ["vegetarisch", "onepot", "pasta", "mediterran"],
  onepotrahm: ["fleisch", "onepot", "pasta", "rahm", "österreichisch"], onepotlachs: ["fisch", "onepot", "pasta", "rahm"],
  kartoffelauflauf: ["fleisch", "ofen", "auflauf", "österreichisch", "rahm"], zucchiniquiche: ["faschiert", "ofen", "auflauf"],
  pikantepalatschinken: ["fleisch", "ofen", "auflauf", "österreichisch", "rahm"], wuerstel: ["fleisch", "rahm", "österreichisch", "topf"],
  kartoffelgulasch: ["fleisch", "topf", "österreichisch"], tantanmen: ["faschiert", "asiatisch", "pasta"],
  kasnocken: ["vegetarisch", "pfanne", "österreichisch"], grenadiermarsch: ["fleisch", "pfanne", "österreichisch", "ei"],
  schinkenfleckerl: ["fleisch", "ofen", "auflauf", "österreichisch", "pasta"], hendlstreifen: ["huhn", "pfanne", "österreichisch", "fingerfood"],
  griessschmarrn: ["vegetarisch", "süß", "pfanne", "österreichisch"], spinatknoedel: ["vegetarisch", "topf", "österreichisch"],
  erdaepfelpuffer: ["vegetarisch", "pfanne", "österreichisch", "fingerfood"], hendlrahm: ["huhn", "pfanne", "österreichisch", "rahm", "pasta"],
  krautfleckerl: ["fleisch", "pfanne", "österreichisch", "pasta"], reisfleisch: ["faschiert", "topf", "onepot", "österreichisch"],
  putenschnitzel: ["fleisch", "ofen", "österreichisch", "fingerfood"], zucchinipesto: ["vegetarisch", "pasta", "mediterran"],
  bulgogi: ["faschiert", "pfanne", "asiatisch"], gnocchipfanne: ["vegetarisch", "pfanne", "mediterran"],
  minitacos: ["huhn", "pfanne", "fingerfood"], butterchicken: ["huhn", "topf", "orientalisch", "rahm"],
  misoahornhendl: ["huhn", "ofen", "asiatisch", "onepot"],
  groestl: ["fleisch", "pfanne", "österreichisch", "ei"], faschiertesauflauf: ["faschiert", "ofen", "auflauf", "österreichisch"], champignonhuhn: ["huhn", "pfanne", "österreichisch", "rahm"], topfenknoedel: ["vegetarisch", "süß", "topf", "österreichisch"], gefuelltezucchini: ["faschiert", "ofen", "österreichisch"], bratwuerstel: ["fleisch", "pfanne", "österreichisch"], kuerbislasagne: ["vegetarisch", "ofen", "auflauf", "mediterran", "pasta"], oyakodon: ["huhn", "asiatisch", "reis", "ei", "bowl"], shepherdspie: ["faschiert", "ofen", "auflauf"], tajine: ["huhn", "topf", "orientalisch"],
  rahmschnitzel: ["fleisch", "pfanne", "österreichisch", "rahm", "reis"], linsenwuerstel: ["fleisch", "topf", "österreichisch", "onepot"], ofenchampignons: ["vegetarisch", "ofen", "österreichisch", "fingerfood"], zwiebelrostbraten: ["fleisch", "pfanne", "österreichisch"], topfenspinatstrudel: ["vegetarisch", "ofen", "österreichisch"], kaspressknoedel: ["vegetarisch", "pfanne", "österreichisch", "fingerfood"], kuerbiscurry: ["vegetarisch", "topf", "orientalisch", "reis", "onepot"], carbonara: ["fleisch", "pasta", "mediterran", "ei"], katsuhuhn: ["huhn", "pfanne", "asiatisch", "reis"], tortilla: ["vegetarisch", "pfanne", "ei", "mediterran"]
};
RECIPES.forEach(r => { r.tags = TAGS[r.id] || []; });

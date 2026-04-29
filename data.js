/* ======================================================================
   KEUFTÉ — menu data (inline, no fetch required)
   Mirrors data/menu.json. Single source: keep in sync when the client
   sends updates; the JSON file stays as a reference artifact.
   ====================================================================== */

window.KEUFTE_MENU = {
  categories: [
    {
      id: "sandwiches",
      name: { en: "Sandwiches", fr: "Sandwichs" },
      note: {
        en: "Normal or géant. All halal.",
        fr: "Normal ou géant. Tous halal."
      },
      items: [
        { id: "sandwich-keufte", name: { en: "Keufté", fr: "Keufté" }, description: { en: "Salad, tomato, onion, sumac.", fr: "Salade, tomates, oignons, sumak." }, price: 9, vegan: false, hero: true },
        { id: "sandwich-poulet", name: { en: "Poulet", fr: "Poulet" }, description: { en: "Salad, tomato, onion, sumac.", fr: "Salade, tomates, oignons, sumak." }, price: 9, vegan: false },
        { id: "sandwich-mixte", name: { en: "Mixte", fr: "Mixte" }, description: { en: "Kefta + chicken, salad, tomato, onion.", fr: "Kefta + poulet, salade, tomates, oignons." }, price: 11, vegan: false },
        { id: "sandwich-vege", name: { en: "Végé", fr: "Végé" }, description: { en: "Grilled eggplant, zucchini, peppers, sumac.", fr: "Aubergines, courgettes, poivrons grillés, sumak." }, price: 9, vegan: true },
        { id: "sandwich-falafel", name: { en: "Falafel", fr: "Falafel" }, description: { en: "Salad, tomato, parsley, mint, sumac.", fr: "Salade, tomates, persil, menthe, sumak." }, price: 9, vegan: true }
      ]
    },
    {
      id: "assiettes",
      name: { en: "Plates", fr: "Assiettes" },
      note: {
        en: "Salad, tomato, onion, grilled veg, sumac, sauces.",
        fr: "Salade, tomates, oignons, légumes grillés, sumak, sauces."
      },
      items: [
        { id: "assiette-keufte", name: { en: "Keufté", fr: "Keufté" }, description: { en: "Boulghour, batata hara.", fr: "Boulghour, batata hara." }, price: 15, vegan: false, hero: true },
        { id: "assiette-poulet", name: { en: "Poulet", fr: "Poulet" }, description: { en: "Boulghour, batata hara.", fr: "Boulghour, batata hara." }, price: 15, vegan: false },
        { id: "assiette-mixte", name: { en: "Mixte", fr: "Mixte" }, description: { en: "Chicken & kefta, boulghour, batata hara.", fr: "Poulet & keufté, boulghour, batata hara." }, price: 17, vegan: false },
        { id: "assiette-vege", name: { en: "Végé", fr: "Végé" }, description: { en: "Grilled eggplant, zucchini & peppers, sumac.", fr: "Aubergines, courgettes & poivrons grillés, sumak." }, price: 15, vegan: true },
        { id: "assiette-falafel", name: { en: "Falafel", fr: "Falafel" }, description: { en: "Salad, tomato, parsley, mint, sumac.", fr: "Salade, tomates, persil, menthe, sumak." }, price: 15, vegan: true }
      ]
    },
    {
      id: "accompagnements",
      name: { en: "Sides", fr: "Accompagnements" },
      items: [
        { id: "hummus", name: { en: "Hummus", fr: "Hummus" }, description: { en: "Chickpeas, olive oil, sesame, lemon.", fr: "Pois chiches, huile d'olive, sésame, citron." }, price: 6, vegan: true },
        { id: "taboule", name: { en: "Taboulé", fr: "Taboulé" }, description: { en: "Onion, mint, parsley, lemon, tomato, boulghour.", fr: "Oignons, menthe, persil, citron, tomates, boulghour." }, price: 6, vegan: true },
        { id: "batata-hara", name: { en: "Batata Hara", fr: "Batata Hara" }, description: { en: "Fried potatoes, parsley, garlic, spicy sauce.", fr: "Pommes de terre frites, persil, ail, sauce piquante." }, price: 7, vegan: false },
        { id: "falafel-side", name: { en: "Falafel", fr: "Falafel" }, description: { en: "4 falafels, parsley, mint, sesame sauce.", fr: "4 pièces de falafels, persil, menthe, sauce sésame." }, price: 6, vegan: true },
        { id: "portion-boulghour", name: { en: "Portion of boulghour", fr: "Portion de boulghour" }, description: { en: "+/- 200g.", fr: "+/- 200g." }, price: 6, vegan: true },
        { id: "portion-keufte", name: { en: "Portion of kefta", fr: "Portion de keufté" }, description: { en: "3 pieces (+/- 150g).", fr: "3 pièces (+/- 150g)." }, price: 7, vegan: false },
        { id: "portion-poulet", name: { en: "Portion of chicken", fr: "Portion de poulet" }, description: { en: "+/- 150g.", fr: "+/- 150g." }, price: 7, vegan: false }
      ]
    },
    {
      id: "soupes",
      name: { en: "Soups", fr: "Soupes" },
      items: [
        { id: "soupe-lentilles", name: { en: "Lentil soup", fr: "Soupe aux lentilles" }, description: { en: "Served with grilled bread & lemon.", fr: "Servie avec pain grillé & citron." }, price: 6, vegan: true }
      ]
    },
    {
      id: "desserts",
      name: { en: "Desserts", fr: "Desserts" },
      items: [
        { id: "tiramisu", name: { en: "Tiramisu", fr: "Tiramisu" }, description: { en: null, fr: null }, price: 5, vegan: false },
        { id: "baklava", name: { en: "Baklava", fr: "Baklava" }, description: { en: "Walnut and/or pistachio.", fr: "Noix et/ou pistaches." }, price: 6, vegan: false },
        { id: "trilece", name: { en: "Trilece", fr: "Trilece" }, description: { en: "Milk-based cake.", fr: "Gâteau à base de lait." }, price: 6, vegan: false }
      ]
    },
    {
      id: "boissons",
      name: { en: "Drinks", fr: "Boissons" },
      items: [
        { id: "coca", name: { en: "Coca-Cola", fr: "Coca-Cola" }, description: { en: null, fr: null }, price: 2 },
        { id: "coca-zero", name: { en: "Coca-Cola Zero", fr: "Coca-Cola Zero" }, description: { en: null, fr: null }, price: 2 },
        { id: "fanta", name: { en: "Fanta", fr: "Fanta" }, description: { en: null, fr: null }, price: 2 },
        { id: "sprite", name: { en: "Sprite", fr: "Sprite" }, description: { en: null, fr: null }, price: 2 },
        { id: "ice-tea", name: { en: "Ice Tea", fr: "Ice Tea" }, description: { en: null, fr: null }, price: 2 },
        { id: "ayran", name: { en: "Ayran", fr: "Ayran" }, description: { en: "Turkish yogurt drink.", fr: "Boisson au yaourt turque." }, price: 2 },
        { id: "water-still", name: { en: "Still water", fr: "Eau plate" }, description: { en: null, fr: null }, price: null, tbc: true },
        { id: "water-sparkling", name: { en: "Sparkling water", fr: "Eau pétillante" }, description: { en: null, fr: null }, price: null, tbc: true }
      ]
    }
  ],
  supplements: {
    name: { en: "Extras", fr: "Suppléments" },
    note: {
      en: "Add on any sandwich or plate.",
      fr: "À ajouter sur sandwich ou assiette."
    },
    items: [
      { name: { en: "Kefta", fr: "Keufté" }, price: 2 },
      { name: { en: "Chicken", fr: "Poulet" }, price: 2 },
      { name: { en: "Batata Hara", fr: "Batata Hara" }, price: 2 },
      { name: { en: "Falafels", fr: "Falafels" }, price: 3 },
      { name: { en: "Eggplant", fr: "Aubergines" }, price: 1 },
      { name: { en: "Zucchini", fr: "Courgettes" }, price: 1 },
      { name: { en: "Peppers", fr: "Poivrons" }, price: 1 },
      { name: { en: "Cooked onion & tomato", fr: "Tomates & oignons cuits" }, price: 1 },
      { name: { en: "Cooked onion", fr: "Oignons cuits" }, price: 1 },
      { name: { en: "Chilli", fr: "Piment" }, price: 0 }
    ]
  }
};

/* Tokyo Restaurant — Speisekarte / Menu (DE/EN)
   Quelle: data/menu-front.md, data/menu-back.md, data/restaurant-info.md
   Preise in Euro. Allergencodes laut Karte. */
window.TOKYO_MENU = {
  allergens: [
    { code: "A", de: "glutenhaltiges Getreide", en: "cereals containing gluten" },
    { code: "B", de: "Krebstiere", en: "crustaceans" },
    { code: "C", de: "Eier", en: "eggs" },
    { code: "D", de: "Fisch", en: "fish" },
    { code: "E", de: "Erdnüsse", en: "peanuts" },
    { code: "F", de: "Soja", en: "soy" },
    { code: "G", de: "Milch oder Laktose", en: "milk or lactose" },
    { code: "H", de: "Schalenfrüchte", en: "tree nuts" },
    { code: "L", de: "Sellerie", en: "celery" },
    { code: "M", de: "Senf", en: "mustard" },
    { code: "N", de: "Sesam", en: "sesame" },
    { code: "O", de: "Sulfite", en: "sulphites" },
    { code: "P", de: "Lupinen", en: "lupins" },
    { code: "R", de: "Weichtiere", en: "molluscs" }
  ],
  groups: [
    { id: "reis", de: "Reis & Nudeln", en: "Rice & noodles", categories: ["eierreis", "bratnudel", "ramen"] },
    { id: "sushi", de: "Sushi", en: "Sushi", categories: ["sushi", "platte", "rolle", "bowl"] },
    { id: "wok", de: "Wok & Fleisch", en: "Wok & meat", categories: ["vorspeise", "spezialitaeten", "schwein", "rind", "huhn", "ente", "tofu"] },
    { id: "dazu", de: "Beilagen & Dessert", en: "Sides & dessert", categories: ["beilagen", "nachtisch"] }
  ],
  categories: {
    eierreis: {
      de: "Eierreis", en: "Fried rice", items: [
        { no: "91", de: "Eierreis Chop Suey", en: "Egg fried rice Chop Suey", allergens: ["C", "F"], price: 9.90 },
        { no: "92", de: "mit Hühnerfleisch", en: "with chicken", allergens: ["C", "F"], price: 10.90 },
        { no: "93", de: "mit 3 Sorten Fleisch", en: "with three kinds of meat", allergens: ["C", "F"], price: 12.50 },
        { no: "94", de: "mit Shrimps", en: "with shrimp", allergens: ["C", "B", "F"], price: 15.50 },
        { no: "95", de: "mit knuspriger Ente", en: "with crispy duck", allergens: ["A", "C", "F"], price: 14.50 }
      ]
    },
    bratnudel: {
      de: "Bratnudel", en: "Fried noodles",
      noteDe: "Udon-Nudeln + € 2,00", noteEn: "Udon noodles + € 2.00",
      items: [
        { no: "100", de: "Bratnudel Chop Suey", en: "Fried noodles Chop Suey", allergens: ["A", "C", "F"], price: 10.50 },
        { no: "101", de: "mit Hühnerfleisch", en: "with chicken", allergens: ["A", "C", "F"], price: 11.50 },
        { no: "102", de: "mit 3 Sorten Fleisch", en: "with three kinds of meat", allergens: ["A", "C", "F"], price: 12.50 },
        { no: "103", de: "mit Shrimps", en: "with shrimp", allergens: ["A", "B", "C", "F"], price: 15.50 },
        { no: "104", de: "mit knuspriger Ente", en: "with crispy duck", allergens: ["A", "C", "F"], price: 14.50 }
      ]
    },
    sushi: {
      de: "Sushi & Maki", en: "Sushi & maki", items: [
        { no: "S1", de: "Sake Sushi klein", en: "Salmon sushi small", descDe: "6 Stk. Sushi + 3 Stk. Maki", descEn: "6 pcs sushi + 3 pcs maki", allergens: ["D"], price: 12.90 },
        { no: "S2", de: "Sake Sushi groß", en: "Salmon sushi large", descDe: "10 Stk. Sushi + 3 Stk. Maki", descEn: "10 pcs sushi + 3 pcs maki", allergens: ["D"], price: 16.90 },
        { no: "S3", de: "Ebi Sushi", en: "Shrimp sushi", descDe: "10 Stk. Sushi + 3 Stk. Maki", descEn: "10 pcs sushi + 3 pcs maki", allergens: ["B"], price: 16.90 },
        { no: "S4", de: "Lachs Sashimi", en: "Salmon sashimi", descDe: "10 Stk. Sushi + 3 Stk. Maki", descEn: "10 pcs sushi + 3 pcs maki", allergens: ["D"], price: 16.90 },
        { no: "S5", de: "Aal Sushi", en: "Eel sushi", descDe: "10 Stk. Sushi + 3 Stk. Maki", descEn: "10 pcs sushi + 3 pcs maki", allergens: ["D"], price: 15.90 },
        { no: "S6", de: "Lachs Maki", en: "Salmon maki", descDe: "12 Stk.", descEn: "12 pcs", allergens: ["D"], price: 9.50 },
        { no: "S7", de: "Gurken Maki", en: "Cucumber maki", descDe: "12 Stk.", descEn: "12 pcs", allergens: ["N"], price: 8.50, veg: true },
        { no: "S8", de: "Avocado Maki", en: "Avocado maki", descDe: "12 Stk.", descEn: "12 pcs", allergens: ["N"], price: 9.50, veg: true },
        { no: "S9", de: "Sakura Maki", en: "Sakura maki", descDe: "8 Stk. Lachs, Avocado, Bonsai", descEn: "8 pcs salmon, avocado, bonsai", allergens: ["D", "N"], price: 10.90 },
        { no: "S10", de: "Chicken Maki", en: "Chicken maki", descDe: "8 Stk.", descEn: "8 pcs", allergens: ["A", "N"], price: 8.90 },
        { no: "S11", de: "Avocado Sake Maki", en: "Avocado salmon maki", descDe: "8 Stk.", descEn: "8 pcs", allergens: ["D", "N"], price: 10.50 },
        { no: "S12", de: "Mango Maki", en: "Mango maki", descDe: "8 Stk.", descEn: "8 pcs", allergens: ["N"], price: 8.50, veg: true }
      ]
    },
    platte: {
      de: "Sushi Platte", en: "Sushi platter", items: [
        { no: "—", de: "Sushi Platte", en: "Sushi platter", descDe: "12 Stk. Maki, 5 Stk. California Roll, 5 Stk. Ebi Tempura Roll, 10 Stk. Lachs Sushi, 6 Stk. Sashimi, 8 Stk. Philadelphia Maki", descEn: "12 pcs maki, 5 pcs California roll, 5 pcs ebi tempura roll, 10 pcs salmon sushi, 6 pcs sashimi, 8 pcs Philadelphia maki", allergens: ["B", "C", "D", "G", "N"], price: 49.90 }
      ]
    },
    rolle: {
      de: "Rolle", en: "Rolls", items: [
        { no: "S13", de: "Ebi Tempura Roll", en: "Ebi tempura roll", descDe: "Frittierte Shrimps, Salat", descEn: "Fried shrimp, salad", allergens: ["A", "B", "N"], price: 13.90 },
        { no: "S14", de: "Lachs Tempura Roll", en: "Salmon tempura roll", descDe: "Gebackener Lachs, Salat", descEn: "Baked salmon, salad", allergens: ["A", "B", "N"], price: 14.90 },
        { no: "S15", de: "Dragon Roll", en: "Dragon roll", descDe: "Shrimps, Avocado, Aal", descEn: "Shrimp, avocado, eel", allergens: ["A", "B", "D", "N"], price: 15.90 },
        { no: "S16", de: "Philadelphia Roll", en: "Philadelphia roll", descDe: "Avocado, Lachs, Philadelphia Käse", descEn: "Avocado, salmon, cream cheese", allergens: ["D", "C", "G", "N"], price: 13.90 },
        { no: "S17", de: "California Roll", en: "California roll", descDe: "Avocado, Shrimps, Surimi", descEn: "Avocado, shrimp, surimi", allergens: ["A", "B", "N"], price: 13.90 },
        { no: "S18", de: "Agamo Roll", en: "Agamo roll", descDe: "Ente, Urgewurzel", descEn: "Duck, root vegetables", allergens: ["A", "N"], price: 12.90 },
        { no: "S19", de: "Mikado Roll", en: "Mikado roll", descDe: "Haselnuss, Avocado", descEn: "Hazelnut, avocado", allergens: ["F", "N"], price: 10.90 }
      ]
    },
    bowl: {
      de: "Bowl", en: "Bowl", items: [
        { no: "", de: "Lachs Bowl", en: "Salmon bowl", descDe: "Lachs, Avocado, Gurken, Mais, Cherrytomaten, Sushireis", descEn: "Salmon, avocado, cucumber, corn, cherry tomatoes, sushi rice", allergens: ["D", "N"], price: 13.90 },
        { no: "", de: "Chicken Bowl", en: "Chicken bowl", descDe: "Hühnerfleisch, Avocado, Gurken, Mais, Cherrytomaten, Sushireis", descEn: "Chicken, avocado, cucumber, corn, cherry tomatoes, sushi rice", allergens: ["N"], price: 12.90 },
        { no: "", de: "Ebi Bowl", en: "Ebi bowl", descDe: "Frittierte Shrimps, Avocado, Gurken, Mais, Cherrytomaten, Sushireis", descEn: "Fried shrimp, avocado, cucumber, corn, cherry tomatoes, sushi rice", allergens: ["A", "B", "N"], price: 12.90 },
        { no: "", de: "Beef Bowl", en: "Beef bowl", descDe: "Rindfleisch, Avocado, Gurke, Mais, Cherrytomaten, Sushireis", descEn: "Beef, avocado, cucumber, corn, cherry tomatoes, sushi rice", allergens: ["N"], price: 13.90 },
        { no: "", de: "Veggie Bowl", en: "Veggie bowl", descDe: "Avocado, Gurke, Tofu, Mais, Cherrytomaten, Sushireis", descEn: "Avocado, cucumber, tofu, corn, cherry tomatoes, sushi rice", allergens: ["N"], price: 10.90, veg: true }
      ]
    },
    beilagen: {
      de: "Beilagen", en: "Sides", items: [
        { no: "", de: "Reis", en: "Steamed rice", allergens: [], price: 2.20 },
        { no: "", de: "Eierreis", en: "Egg fried rice", allergens: ["C", "F"], price: 5.90 },
        { no: "", de: "Gebratene Nudel", en: "Fried noodles", allergens: ["A", "C", "F"], price: 5.90 },
        { no: "", de: "Pommes Frites", en: "French fries", allergens: [], price: 4.90 }
      ]
    },
    nachtisch: {
      de: "Nachtisch", en: "Desserts", items: [
        { no: "", de: "Gebackene Bananen", en: "Fried bananas", allergens: ["A"], price: 4.90 },
        { no: "", de: "Gebackene Schokostangen", en: "Fried chocolate bars", allergens: ["A", "C"], price: 4.50 },
        { no: "", de: "Flambiertes Eis", en: "Flambéed ice cream", allergens: ["A", "C", "G"], price: 4.50 }
      ]
    },
    vorspeise: {
      de: "Vorspeise", en: "Starters", items: [
        { no: "1", de: "Frühlingsrolle", en: "Spring roll", allergens: ["A", "C", "F"], price: 4.50 },
        { no: "2", de: "Mini Frühlingsrolle", en: "Mini spring rolls", allergens: ["A", "F"], price: 3.90 },
        { no: "3", de: "Hummerchips", en: "Prawn crackers", allergens: ["B"], price: 3.20 },
        { no: "4", de: "Pikante Salat", en: "Spicy salad", allergens: [], price: 3.90 },
        { no: "5", de: "Gebackene Garnelen", en: "Fried prawns", allergens: ["B", "F"], price: 5.90 },
        { no: "6", de: "Gemüsesuppe", en: "Vegetable soup", allergens: ["F"], price: 3.60 },
        { no: "7", de: "Pikante Suppe", en: "Hot and sour soup", allergens: ["C", "F"], price: 3.90 },
        { no: "8", de: "Maiskörnersuppe mit Ei", en: "Sweetcorn soup with egg", allergens: ["F"], price: 4.30 },
        { no: "9", de: "Hühnersuppe", en: "Chicken soup", descDe: "mit Bambus & Pilzen", descEn: "with bamboo shoots and mushrooms", allergens: ["F"], price: 4.50 },
        { no: "10", de: "Chicken Gyoza", en: "Chicken gyoza", descDe: "Teigtaschen gefüllt mit Hühnerfleisch", descEn: "Dumplings filled with chicken", allergens: ["A", "F"], price: 5.50 },
        { no: "11", de: "Veggie Gyoza", en: "Veggie gyoza", descDe: "Teigtaschen gefüllt mit Gemüse", descEn: "Dumplings filled with vegetables", allergens: ["A", "F"], price: 5.50, veg: true },
        { no: "12", de: "Tom Yam Gung", en: "Tom yam gung", descDe: "Lachs Tatar, Mango, Avocado, Salat", descEn: "Salmon tartare, mango, avocado, salad", allergens: ["B"], price: 5.90 },
        { no: "13", de: "Tom Ka Gai", en: "Tom ka gai", allergens: [], price: 5.50 },
        { no: "14", de: "Wantan Suppe", en: "Wonton soup", allergens: ["A", "B", "C"], price: 4.90 }
      ]
    },
    spezialitaeten: {
      de: "Spezialitäten", en: "Specialties", items: [
        { no: "20", de: "Acht Schätze", en: "Eight treasures", descDe: "3 Sorten Fleisch mit Gemüse", descEn: "Three kinds of meat with vegetables", allergens: ["E", "F"], price: 14.50 },
        { no: "21", de: "Duftende Ente", en: "Fragrant duck", descDe: "Knusprige Ente mit Zwiebeln auf heißer Platte", descEn: "Crispy duck with onions on a hot plate", allergens: ["A"], price: 14.90 },
        { no: "22", de: "Sonnenaufgang", en: "Sunrise", descDe: "Gebratenes Hühnerfleisch mit süß-saurer Sauce auf heißer Platte", descEn: "Fried chicken with sweet and sour sauce on a hot plate", allergens: ["A"], price: 13.90 },
        { no: "23", de: "Früchte der Liebe", en: "Fruits of love", descDe: "Hühnerfleisch mit Ananas, Pilzen, Paprika auf heißer Platte", descEn: "Chicken with pineapple, mushrooms and peppers on a hot plate", allergens: [], price: 13.90 },
        { no: "24", de: "Ente 5 Kostbarkeiten", en: "Duck five treasures", descDe: "Gebratene Ente mit Paprika, Zwiebeln, Bambus, Karotten auf heißer Platte", descEn: "Fried duck with peppers, onions, bamboo shoots and carrots on a hot plate", allergens: ["A", "F"], price: 14.50 },
        { no: "25", de: "Lachs Teriyaki", en: "Salmon teriyaki", descDe: "Lachs mit Gemüse angebraten in Teriyaki Sauce", descEn: "Salmon with vegetables pan-fried in teriyaki sauce", allergens: ["A", "D", "F", "G", "O"], price: 14.50 },
        { no: "25A", de: "Lachs nach Szechuan Art", en: "Salmon Sichuan style", allergens: ["D", "F"], price: 14.30 },
        { no: "26", de: "Tick Tack", en: "Tick tack", descDe: "Gebratener Tofu mit Gemüse auf heißer Platte", descEn: "Fried tofu with vegetables on a hot plate", allergens: ["F"], price: 11.90 },
        { no: "27", de: "Fastenspeise der Buddhisten", en: "Buddhist vegetarian dish", descDe: "Verschiedenes Gemüse angebraten", descEn: "Mixed vegetables, stir-fried", allergens: ["F"], price: 10.90, veg: true },
        { no: "27", de: "Garnelen nach Käser Art", en: "Prawns Käser style", descDe: "Riesengarnelen scharf angebraten mit Gemüse", descEn: "King prawns, spicy, pan-fried with vegetables", allergens: ["B", "F"], price: 16.90 }
      ]
    },
    ramen: {
      de: "Ramen", en: "Ramen",
      noteDe: "Udon-Nudeln + € 2,00", noteEn: "Udon noodles + € 2.00",
      items: [
        { no: "30", de: "Gemüse mit Ei", en: "Vegetables with egg", allergens: ["A", "C", "F"], price: 10.50, veg: true },
        { no: "31", de: "Hühnerfleisch", en: "Chicken", allergens: ["A", "F"], price: 11.50 },
        { no: "32", de: "Rindfleisch", en: "Beef", allergens: ["A", "F"], price: 11.90 },
        { no: "33", de: "Knusprige Ente", en: "Crispy duck", allergens: ["A", "C", "F"], price: 12.90 },
        { no: "34", de: "Shrimps", en: "Shrimp", allergens: ["A", "B", "C", "F"], price: 13.90 }
      ]
    },
    schwein: {
      de: "Schweinefleisch", en: "Pork", items: [
        { no: "41", de: "Chop Suey", en: "Chop Suey", allergens: ["F"], price: 12.50 },
        { no: "42", de: "Szechuan", en: "Sichuan style", allergens: ["F"], price: 12.90 },
        { no: "43", de: "Sambal Schweinefleisch", en: "Sambal pork", allergens: ["F"], price: 12.90 }
      ]
    },
    rind: {
      de: "Rindfleisch", en: "Beef", items: [
        { no: "51", de: "Chop Suey", en: "Chop Suey", allergens: ["F"], price: 13.50 },
        { no: "52", de: "mit Paprika & Champignons", en: "with peppers and mushrooms", allergens: ["F"], price: 13.90 },
        { no: "53", de: "mit Zwiebeln", en: "with onions", allergens: ["F"], price: 13.90 },
        { no: "54", de: "Gambian Rindfleisch", en: "Gambian beef", allergens: ["F"], price: 15.90 },
        { no: "55", de: "nach Szechuan Art", en: "Sichuan style", allergens: ["F"], price: 13.90 },
        { no: "56", de: "mit Bambus & Pilzen", en: "with bamboo shoots and mushrooms", allergens: ["F"], price: 13.90 },
        { no: "57", de: "Sambal Rindfleisch", en: "Sambal beef", allergens: ["F"], price: 13.90 },
        { no: "58", de: "mit rotem Curry", en: "with red curry", allergens: ["F"], price: 13.90 },
        { no: "59", de: "Bulgogi mit Gemüse nach koreanischer Art", en: "Bulgogi with vegetables, Korean style", allergens: ["F"], price: 14.90 }
      ]
    },
    huhn: {
      de: "Hühnerfleisch", en: "Chicken", items: [
        { no: "61", de: "Chop Suey", en: "Chop Suey", allergens: ["F"], price: 11.90 },
        { no: "62", de: "Thai Curry Chicken", en: "Thai curry chicken", descDe: "mit gelbem oder rotem Curry", descEn: "with yellow or red curry", allergens: ["F"], price: 12.50 },
        { no: "63", de: "Süßsauer", en: "Sweet and sour", allergens: ["F"], price: 12.50 },
        { no: "64", de: "nach Szechuan Art", en: "Sichuan style", allergens: ["F"], price: 12.50 },
        { no: "65", de: "mit Bambus und Pilzen", en: "with bamboo shoots and mushrooms", allergens: ["F"], price: 12.50 },
        { no: "66", de: "Knuspriges Huhn mit gebratenen Sojabohnen", en: "Crispy chicken with fried soybeans", allergens: ["A", "F"], price: 14.50 },
        { no: "67", de: "Gambian Chicken", en: "Gambian chicken", allergens: ["F"], price: 13.90 },
        { no: "68", de: "Spezial gebackenes Huhn", en: "Special crispy chicken", allergens: ["A"], price: 13.50 },
        { no: "69", de: "Sesam Chicken", en: "Sesame chicken", allergens: ["A", "F", "N"], price: 13.50 },
        { no: "69A", de: "Bombay Chicken", en: "Bombay chicken", allergens: ["F"], price: 13.90 }
      ]
    },
    ente: {
      de: "Ente", en: "Duck", items: [
        { no: "71", de: "Chop Suey", en: "Chop Suey", allergens: ["A", "F"], price: 14.50 },
        { no: "72", de: "Süßsauer", en: "Sweet and sour", allergens: ["A", "F"], price: 14.50 },
        { no: "73", de: "mit Acht Schätzen", en: "with eight treasures", allergens: ["A", "F"], price: 15.50 },
        { no: "74", de: "mit gebratenen Sojabohnen", en: "with fried soybeans", allergens: ["A", "F"], price: 15.50 },
        { no: "75", de: "Sambal Ente", en: "Sambal duck", allergens: ["A", "F"], price: 14.50 }
      ]
    },
    tofu: {
      de: "Tofu", en: "Tofu", items: [
        { no: "81", de: "Chop Suey", en: "Chop Suey", allergens: ["F"], price: 10.90, veg: true },
        { no: "82", de: "nach Szechuan Art", en: "Sichuan style", allergens: ["F"], price: 10.90, veg: true },
        { no: "83", de: "mit Bambus & Pilzen", en: "with bamboo shoots and mushrooms", allergens: ["F"], price: 11.90, veg: true },
        { no: "84", de: "Mapo Tofu", en: "Mapo tofu", allergens: ["F"], price: 11.90, veg: true },
        { no: "85", de: "mit rotem Curry", en: "with red curry", allergens: ["F"], price: 11.90, veg: true }
      ]
    }
  },
  lunch: {
    de: "Mittagsmenü", en: "Lunch menu",
    noteDe: "Mo.–Fr. 11:00–14:30, außer Wochenende und Feiertage. Alle Menüs inklusive pikante Suppe, Frühlingsrolle oder Mini-Frühlingsrolle und Reis.",
    noteEn: "Mon–Fri 11:00–14:30, excluding weekends and public holidays. All lunches include hot and sour soup, spring roll or mini spring roll, and rice.",
    items: [
      { no: "M1", de: "Eierreis mit Hühnerfleisch", en: "Egg fried rice with chicken", allergens: ["C", "F"], price: 10.90 },
      { no: "M2", de: "Bratnudel mit Hühnerfleisch", en: "Fried noodles with chicken", allergens: ["A", "C", "F"], price: 10.90 },
      { no: "M3", de: "Curry Huhn", en: "Chicken curry", allergens: ["F"], price: 11.90 },
      { no: "M4", de: "Hühnerfleisch Chop Suey", en: "Chicken Chop Suey", allergens: ["F"], price: 11.90 },
      { no: "M5", de: "Huhn süß sauer", en: "Sweet and sour chicken", allergens: ["A"], price: 11.90 },
      { no: "M6", de: "Huhn nach Szechuan Art", en: "Chicken Sichuan style", allergens: ["F"], price: 11.90 },
      { no: "M7", de: "Huhn mit Bambus und Pilzen", en: "Chicken with bamboo shoots and mushrooms", allergens: ["F"], price: 11.90 },
      { no: "M8", de: "Spezial gebackenes Huhn", en: "Special crispy chicken", allergens: ["A"], price: 11.90 },
      { no: "M9", de: "Rindfleisch nach Szechuan Art", en: "Beef Sichuan style", allergens: ["F"], price: 11.90 },
      { no: "M10", de: "Schweinefleisch nach Szechuan Art", en: "Pork Sichuan style", allergens: ["F"], price: 11.90 },
      { no: "M11", de: "Acht Schätze", en: "Eight treasures", allergens: ["E", "F"], price: 13.50 },
      { no: "M12", de: "Ente nach Art des Hauses", en: "Duck, house style", allergens: ["A", "F"], price: 13.90 },
      { no: "M13", de: "Knusprige Ente", en: "Crispy duck", allergens: ["A", "F"], price: 13.90 },
      { no: "M14", de: "Fastenspeise der Buddhisten", en: "Buddhist vegetarian dish", allergens: ["F"], price: 10.90 }
    ]
  },
  lunchNoteDe: "Die gedruckte Karte führt zwei Gerichte als Nr. 27; die Nummerierung bleibt hier wie gedruckt.",
  lunchNoteEn: "The printed menu lists two dishes as no. 27; the numbering stays as printed here."
};

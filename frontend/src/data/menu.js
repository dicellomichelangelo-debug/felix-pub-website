export const menu = [
  {
    slug: 'panini',
    category: 'Panini',
    note: 'In aggiunta: ketchup, maionese, salsa barbeque',
    items: [
      { name: 'Panino Simpatico', description: 'hamburger, sottiletta, pomodori, lattuga, bacon', price: 5.0 },
      { name: 'Panino Petrania', description: 'porchetta, provola affumicata, cipolla caramellata', price: 6.0 },
      { name: 'Panino Rustico', description: 'salsiccia, piccantino, pecorino, funghetti', price: 6.0 },
      { name: 'Panino Mediterraneo', description: 'tonno, giardiniera, pomodori secchi', price: 5.0 },
      { name: 'Panino Baita', description: 'cotoletta, lattuga, pomodoro, sottiletta', price: 6.0 },
    ],
  },
  {
    slug: 'fritti',
    category: 'Fritti',
    items: [
      { name: 'Patatine fritte', price: 3.5 },
      { name: 'Patatine con bacon', price: 4.5 },
      { name: 'Patatine con wurstel', price: 4.5 },
      { name: 'Crocchette patate', price: 4.0 },
      { name: 'Nuggets di pollo', description: '4 pz', price: 4.0 },
      { name: 'Alette di pollo', description: '4 pz', price: 4.0 },
    ],
  },
  {
    slug: 'taglieri-aperitivi',
    category: 'Taglieri & Aperitivi',
    items: [
      { name: 'Tagliere salumi e formaggi', description: 'per 2 persone', price: 9.0 },
      { name: 'Aperitivo', price: 5.0 },
      { name: 'Aperitivo completo', price: 9.0 },
    ],
  },
  {
    slug: 'birre',
    category: 'Birre',
    items: [
      { name: 'Nastro Azzurro', price: 2.0 },
      { name: "Beck's", price: 2.0 },
      { name: 'Heineken', price: 2.0 },
      { name: 'Ceres', price: 3.0 },
      { name: 'Bjorne', price: 3.0 },
      { name: 'Guinness', price: 3.0 },
      { name: 'Riegele spina', price: 2.5, onTap: true },
      { name: 'Speciali Riegele', price: 4.0 },
    ],
  },
  {
    slug: 'bibite',
    category: 'Bibite',
    items: [
      { name: 'Coca Cola', price: 2.0 },
      { name: 'Fanta', price: 2.0 },
      { name: 'Brasilena', price: 1.5 },
      { name: 'Schweppes', description: 'arancia, limone, pompelmo', price: 2.0 },
      { name: 'Tonica', price: 2.0 },
      { name: 'Acqua', price: 1.0 },
      { name: 'Gassosa limone', price: 1.5 },
    ],
  },
]
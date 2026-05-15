// ===== LUMINA PRODUCT DATA =====
const PRODUCTS = [
  { 
    id:'wagyu', 
    name:'A5 Wagyu Fillet', 
    category:'MAIN COURSE', 
    price:245, 
    desc:'Grade A5 Miyazaki beef, oak-wood smoked, served with a reduction of vintage Porto and bone marrow.', 
    image:'https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80',
    prep:'45 MIN',
    serves:'1 PERSON',
    chefRec: true,
    allergens: ['Dairy'],
    pairings: ['Nocturne Chocolate Sphere', 'The Alchemist\'s Amber', 'Truffle Gold Risotto']
  },
  { 
    id:'risotto', 
    name:'Truffle Gold Risotto', 
    category:'FIRST COURSE', 
    price:165, 
    desc:'Aged Acquerello rice prepared with black winter truffles, 24k gold leaf, and 36-month aged Parmigiano.', 
    image:'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80',
    prep:'30 MIN',
    serves:'1 PERSON',
    chefRec: false,
    allergens: ['Dairy', 'Gluten'],
    pairings: ['Bluefin Otoroni', 'Citrus Foam', 'Black Truffle Shavings']
  },
  { 
    id:'sphere', 
    name:'Lumina Sphere', 
    category:'DESSERT', 
    price:125, 
    desc:'Single-origin 85% cacao sphere, salted caramel pearls, and a tableside pour of molten gold leaf.', 
    image:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80',
    prep:'20 MIN',
    serves:'1 PERSON',
    chefRec: true,
    allergens: ['Dairy', 'Soy'],
    pairings: ['Gold Leaf Garnish', 'Caramel Pearls', 'Espresso Reduction']
  },
  { 
    id:'seabass', 
    name:'Citrus Sea Bass', 
    category:'MAIN COURSE', 
    price:195, 
    desc:'Wild-caught line-and-pole sea bass, yuzu emulsion, and shaved fennel from our private garden.', 
    image:'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=600&q=80',
    prep:'35 MIN',
    serves:'1 PERSON',
    chefRec: false,
    allergens: ['Fish'],
    pairings: ['Yuzu Gel', 'Fennel Pollen', 'Citrus Beurre Blanc']
  },
  { 
    id:'heirloom', 
    name:'Garden Heirloom', 
    category:'STARTER', 
    price:95, 
    desc:'Hand-picked tomatoes, 25-year aged Modena balsamic, and basil-infused oil sphere.', 
    image:'https://images.unsplash.com/photo-1607532941433-304659e8198a?w=600&q=80',
    prep:'15 MIN',
    serves:'1 PERSON',
    chefRec: false,
    allergens: [],
    pairings: ['Burrata Foam', 'Basil Oil Sphere', 'Aged Balsamic Pearls']
  },
  { 
    id:'tuna', 
    name:'Bluefin Otoroni', 
    category:'STARTER', 
    price:115, 
    desc:'Fatty bluefin tuna belly, soy pearls, and fresh wasabi root from Shizuoka.', 
    image:'https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?w=600&q=80',
    prep:'10 MIN',
    serves:'1 PERSON',
    chefRec: true,
    allergens: ['Fish'],
    pairings: ['Citrus Sea Bass', 'Yuzu Gel', 'Sake Reduction']
  },
  { 
    id:'duck', 
    name:'Smoked Magret Duck', 
    category:'MAIN COURSE', 
    price:185, 
    desc:'Aged duck breast, cherry reduction, and parsnip silk.', 
    image:'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=600&q=80',
    prep:'40 MIN',
    serves:'1 PERSON',
    chefRec: false,
    allergens: [],
    pairings: ['A5 Wagyu Fillet', 'Cherry Jus', 'Red Wine']
  }
];

function getProduct(id) { 
  if (!id) return null;
  return PRODUCTS.find(p => p.id.toLowerCase() === id.trim().toLowerCase()); 
}

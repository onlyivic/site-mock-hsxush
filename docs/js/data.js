// The menu, from their eped page. One place for names, prices and photos.
window.MENU = {
  order: "https://eped.delivery/thecleaver/pedido/FrmPrincipalCardapio.aspx",
  categories: [
    { id: "combos", name: "Combos", note: "Preços a partir de.", items: [
      { name: "Combo Cleaver", price: 34.90 },
      { name: "Combo Kids", price: 49.00 },
      { name: "Combo Smash", price: 49.00 }
    ]},
    { id: "burgers", name: "Burgers", note: "Não acompanha batata frita.", grid: true, items: [
      { slug: "irish-burger", name: "Irish Burger", price: 55.90, photo: "irish-burger",
        desc: "O gigante irlandês! Pão brioche, blend de costela bovina Angus 200g, cebola Stout, cheddar inglês maturado, bacon, rúcula e molho Irish." },
      { slug: "blue-cheese", name: "Blue Cheese", price: 55.90, photo: "blue-cheese",
        desc: "Pão brioche, blend bovino Angus 160g, generosas fatias de gorgonzola, geleia de cebola roxa com vinho tinto, rúcula e maionese." },
      { slug: "house-melt-cheddar", name: "House Melt Cheddar", price: 52.90, photo: "house-melt-cheddar",
        desc: "Pão australiano, blend bovino Angus 160g, cebola stout e uma camada monstra de cheddar inglês e cheddar cremoso. Experimente com adicional de bacon!" },
      { slug: "cbo", name: "CBO", price: 53.90, photo: "cbo",
        desc: "Pão australiano, blend bovino Angus 160g, queijo prato, onion rings, catupiry original e molho barbecue de cachaça da casa." },
      { slug: "original-burger", name: "Original Burger", price: 45.90, photo: "original-burger",
        desc: "Pão brioche, blend bovino Angus 160g, queijo prato e bacon. Prove nossa versão prensada!" },
      { slug: "salad-burger", name: "Salad Burger", price: 39.90, photo: "salad-burger",
        desc: "Pão brioche, blend bovino Angus 160g, alface frisée, tomate, cebola roxa, queijo artesanal e maionese da casa." },
      { slug: "american-bacon-patty", name: "American Bacon Patty", price: 49.90, photo: "american-bacon-patty",
        desc: "Double Smash Burger com 2 carnes de 110g cada, American Cheese, picles, ketchup, mostarda, cebola roxa e bacon, servido no pão brioche. Não é possível escolher o ponto da carne." },
      { slug: "chicken-sour", name: "Chicken Sour", price: 39.90,
        desc: "Blend de frango 140g, sour cream, alface e picles. Servido no pão brioche." }
    ]},
    { id: "smash", name: "Smash", items: [
      { name: "Smash Bacon Patty", price: 36.90 },
      { name: "Smash Salada", price: 34.90 },
      { name: "Smash X-Burguer", price: 29.90 },
      { name: "Smash X-Egg", price: 34.90 }
    ]},
    { id: "veg", name: "Veg", items: [
      { name: "Oat Mush Veg", price: 59.90,
        desc: "Pão brioche, blend de aveia, ovos e cogumelos, cebola roxa, alface e sour cream." }
    ]},
    { id: "entradas", name: "Entradas", items: [
      { name: "Chicken Sticks", price: 44.90, desc: "Frango empanado no panko, com molho de queijo." },
      { name: "Special Fries", price: 49.90, desc: "Bacon artesanal, cheddar cremoso, alho frito e sour cream." },
      { name: "Rustic Fries", price: 39.90, desc: "Com páprica defumada." },
      { name: "Traditional Fries", price: 39.90, desc: "Cerca de 400g, com maionese da casa." }
    ]},
    { id: "bebidas", name: "Bebidas", items: [
      { name: "Blue Moon LN", price: 19.90 },
      { name: "Citrus", price: 9.00 },
      { name: "Coca lata 310ml", price: 9.00 },
      { name: "Coca Zero lata", price: 9.00 },
      { name: "Corona LN", price: 14.00 },
      { name: "Guaraná", price: 9.00 },
      { name: "H2OH!", price: 10.00 }
    ]}
  ]
};

window.brl = function (n) {
  return "R$ " + n.toFixed(2).replace(".", ",");
};

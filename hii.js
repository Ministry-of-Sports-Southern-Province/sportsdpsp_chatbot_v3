const books = [
  { title: "Dune", price: 10, pages: 600 },
  { title: "Emma", price: 6, pages: 300 },
  { title: "Holes", price: 8, pages: 200 }
];
console.log(books.map(n=>n.title));
console.log(books.filter(n=>n.pages>250).map(n=>n.title));
console.log(books.filter(n=>n.price<=8).map(n=>n.title));
console.log(books.reduce((sum,n)=>n.pages+sum),0);

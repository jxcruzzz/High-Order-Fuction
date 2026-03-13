// INVESTIGACION HIGH ORDER FUCTIONS

// Las High-Order Functions, son funciones que pueden recibir otras funciones como argumento 
// o devolver funciones como resultado

// Arreglo con objetos
const productos = [
    {nombre: "Laptop", precio: 15000, categoria: "Tecnologia"},
    {nombre: "Mouse", precio: 300, categoria: "Tecnologia"},
    {nombre: "Silla", precio: 1200, categoria: "Muebles"},
    {nombre: "Teclado", precio: 800, categoria: "Tecnologia"},
    {nombre: "Mesa", precio: 2500, categoria: "Muebles"},
];

console.log("Arreglo principal");
console.log(productos)

// forEach
// Recorre cada elemento del arreglo
console.log("\n ---- forEach ----");

productos.forEach(function(producto) {
    console.log("Producto:", producto.nombre, "| Precio:", producto.precio);
});

// map
// Crea un nuevo arreglo transformado los elementos
console.log("\n ---- map ----");

const nombreProductos = productos.map(function(producto) {
    return producto.nombre;
});

console.log("Nombres de los productos:");
console.log(nombreProductos);

// filter
// Filtra elementos que cumplan una condicion
console.log("\n ---- filter ----");

const productosCaros = productos.filter(function(producto) {
    return producto.precio > 1000;
});

console.log("Productos con precio mayor a 1000:");
console.log(productosCaros);

// some
// Verfica si al menos un elemento cumple la condicion
console.log("\n ---- some ----");

const existeBarato = productos.some(function(producto) {
    return producto.precio < 500;
});

console.log("¿Existe un producto menor a 500?");
console.log(existeBarato);

// sort 
// Ordena los elementos
console.log("\n ---- sort ----");

const productosOrdenados = productos.sort(function(a,b) {
    return a.precio - b.precio;
});

console.log("Productos ordenados por precio:");
console.log(productosOrdenados);





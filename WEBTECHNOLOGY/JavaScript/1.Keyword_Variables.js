document.write("JavaScript")

//!Keywords and variables
//todo: var keyword
console.warn('var keyword');
var a;//declaration
a=10//initialization
console.log(a);

a='hello' //re-initialization
console.log(a);

var a; //re-declaration
a=true
console.log(a)


//todo: let keyword
console.warn('let keyword');
let b;//declaration
b=10//initialization
console.log(b);

b='hellohuma' //re-initialization
console.log(b);

// let b; //? re-declaration not possible  syntax error
// b=true
// console.log(b)

//todo: const keyword
console.warn('const keyword');

const c=100;//declaration and initialization must be in same line
console.log(c);

// const g;  //? not possible error    syntax error
// g=20
// console.log(g);

//redeclaration and re-initialization is not possible
// c='bye'
// console.log(c); //? type error
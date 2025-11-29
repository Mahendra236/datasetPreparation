// Type/datatype
//Annotations
//Type inferences

let a:number= 10; 
// number -> datatype //:number is annotation 
//Type inference means TS can infer type based on assigned value
//infer meaning TS automatically understands the type without explicit annotation
let b=20; 
// here TS infers b as number based on assigned value 20
let c:string="Hello TS";
// c is inferred as string
let d=true; 
// d is inferred as boolean
console.log(`a: ${a}, b: ${b}, c: ${c}, d: ${d}`);


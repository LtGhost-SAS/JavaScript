var a = {
    firstname : "Sadman",
    lastname : "Sakib",
    nickname : "Nissan",
    age : 22
};

console.log(a.firstname);
console.log(a.lastname);
console.log(a.nickname);
console.log(a.age);

let t = "";
for(let x in a){
 t += a[x];
}
console.log(t);

//foreach
 const x = [12,56,43,67,42,89,61]
 let s =0;

 x.forEach(sum);
 
function sum(element,index,x){
     s += element;
}
console.log(s);

const numbers = [45, 4, 9, 16, 25];

let txt = "";
numbers.forEach(myFunction);

function myFunction(value, index, array) {
  txt += value;
}
console.log(txt)
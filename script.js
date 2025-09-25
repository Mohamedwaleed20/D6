console.log("hi");
// var user_name = "rwan"; //  snack
// var userName = "hi"; // camel
// var x = 5; // number
// var y = 5.5; //number
// var name = "ahmed"; // string
// var isStudent = true; // boolean
// var age; // undefind
// var salary = null; // null   datatype => object

// console.log(typeof salary);
// console.log(age);

// console.log("hello", name);

// // 1)- arthmitic
// var a = 1;

// var b = 2;
// var name = "hamada";

// console.log("res", a + b);
// console.log(5 + 6);
// //concatenation
// console.log(b + name); // 2hamada
// console.log(b - name); //NaN
// console.log("kkk");
// console.log(++a); // a=a+1
// console.log(a++);

// var n1 = "rwan";
// var n2 = "adel";
// console.log(n1, n2);
// console.log(n1 + " " + n2);

// // 2)- assignmemnt
// var x = 5;
// var y = 6;
// console.log((x += 1)); // x=x+1
// console.log((x += y)); // x=x+y

// // 3)- comparison

// console.log(5 == 5);
// console.log(5 === 5);

// console.log(5 == "5"); //true  => value
// console.log(5 === "5"); //false  => value and type

// console.log(6 > 5);
// console.log(5 != 6);
// console.log(5 !== "6");

// // interview question
// console.log("rwan" === "adel"); //false
// console.log(typeof "rwan" === typeof "adel"); //true

// // 4)- logical
// // and &&

// console.log(5 > 2 && 3 < 6);
// // true , true =>true
// //true , false => false
// // false , false =>false

// var age = 8;
// var hasId = true;

// if (age >= 18 && hasId) {
//   console.log("done");
// }

// // or ||
// console.log(5 > 2 || 10 < 2);
// // true , true =>true
// //true , false => true
// // false , false =>false

// var isAdmin = false;
// var isOwner = false;
// if (isAdmin || isOwner) {
//   console.log("access");
// }

// // not !
// var isRaining = false;

// console.log(!isRaining);

//opertor precedence

// var res = (2 + 3) * 4;
// console.log(res);

// var res2 = 5 + 3 > 6 && 4 < 10;
// console.log(res2);

// coercion
// // auto
// //true => 1 , false =>0
// console.log("5" + 2); // "52"
// console.log("5" - 1); // 4
// console.log("rwan" - 1); //NaN
// console.log(true + 1); //2
// console.log(false + 10); //10
// console.log(true + true); // 2
// console.log(true * false); // 0
// console.log(null + 1); // 1   , null = 0
// console.log(null + true); // 1
// console.log(undefined + 1); // Nan

// // number()
// console.log(Number("123")); //123
// console.log(Number(true)); // 1
// console.log(Number("rwan")); //NaN
// var x = 5;
// var y = "6";
// console.log(Number(x) + Number(y));

// // string()
// console.log(String(123)); //'123'
// console.log(String(true)); // 'true'
// console.log(String(null)); // 'null'

// // boolean()
// console.log(Boolean(0)); //false
// console.log(Boolean("")); // false
// console.log(Boolean(null)); //false
// console.log(Boolean(undefined)); //false
// console.log(Boolean(NaN)); //false
// console.log(Boolean("hello")); //true
// console.log(Boolean(55)); //true

// var x = "100";
// var y = Number(x); // 100 , number
// console.log(typeof x);
// console.log(typeof y);

// prompet
var name = prompt("enter your name ");
console.log(name);

var num1 = prompt("enter number 1");
var num2 = prompt("enter number 2");
var sum = Number(num1) + Number(num2); // 7
console.log(sum);

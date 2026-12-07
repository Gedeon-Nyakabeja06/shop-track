var shopName ="shop-track";
var openingYear = 2020;
var isOpen = true;
var manager = null;
var nextPromo ;
var categoriesCount =3;


console.log("shopName:",shopName ,"typeof :" ,typeof shopName);
console.log("openingYear:", openingYear, "typeof :", typeof openingYear);
console.log("isOpen:",isOpen, "typeof: ",typeof isOpen);
console.log("manager:",manager, "typeof: ", typeof manager);
console.log("categoriesCount:",categoriesCount, "typeof :", typeof categoriesCount);
console.log("nextPromo:",nextPromo,"typeof :",typeof nextPromo);


function toNumber(value){
    var converted = Number(value);
    if(Number.isNaN(converted)){
        return 0;
    }
    return converted;
}

console.log(toNumber("15000"));
console.log(toNumber("15,000"));
console.log(toNumber(""));
console.log(toNumber(null));
console.log(toNumber("abc"));
console.log(toNumber(true));

// A function that checks if an array is empty,
function isEmpty(value){
   return(value === "" ||
      value === null ||
      value === undefined ||
      value === 0 ||
      Number.isNaN(value) ||
      (Array.isArray(value)&& value.length===0)

   )
}

// explain comparisons 
function explainComparisons(){
    console.log(0 == "");            // ? returns true because the double equals triggers type coercion , converting the empty string into a number
    console.log(0 === "");           // ? returns false because of dtrict equality  which checks both value and type
    console.log(null == undefined);  // ? returns true because of loose equality (==) stating that null and undefined are equal
    console.log(null === undefined); // ? returns false because of strict equality , they have different types 
    console.log("5" * "2");          // ? return 10  , javascript converts both "5" and "2" into numbers
    console.log("5" + 2);            // ? returns "52" in this case "+" operator performs concatenation because atleast one side is a string
    console.log(typeof null);        // ? null is an object which is a legacy bug of javascript 
    console.log(NaN == NaN);         // ? returns false because under the IEEE 754 floating-point standard, NaN is defined as never equal to anything including itself.
    console.log(1 < 2 < 3);          // ? returns true because comparison operators evaluate from left to right and convert the first boolean result ( true or false ) into a number (1 or 0) for the second comparison
    console.log(3 > 2 > 1);          // ? returns false because comparison operators evaluate from left to right and convert the first boolean result ( true or false ) into a number (1 or 0) for the second comparison
    }
    explainComparisons()

// Hoisting demo 
console.log(greet()) // returns Greetings because function declaration is fully hoisted
function greet(){
    return ("Greetings")
}
console.log(welcome()) // javascript throws a reference error : cannot access 'welcome' before initialization 
const welcome = function(){
    return ("Welcome!!")
}
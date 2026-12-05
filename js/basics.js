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


// function get discount rate 
function getDiscountRate(tier){
    switch(tier.toLowerCase()){
        case "gold":
            return 0.10           
        case "silver":
            return 0.05
        case "bronze":
            return 0
        default:
            return 0;

    }
}

// stock label function
function stockLabel(stock){
    if(typeof stock !== "number"|| !Number.isFinite(stock)){
        return "Invalid input: stock must be a number";
    }
    if (stock < 0){
        return "Invalid input:stock cannot be negative";
    }
    if(stock === 0){
     return "Out of stock";
    } else if(stock >= 1&& stock<=5){
        return "Low stock"
    }else if(stock >=6 && stock <=20){
        return "In stock"
    }else{
        return "plenty"
    }
}

// counting Instock
function countInStock(list){
    let count = 0;
    for(let i = 0;i<list.length;i++){
        if(list[i].stock>0){
            count++
        }
    }
    return count
}
// finding first out of stock

function findFirstOutOfStock(list){
    let product = null;
    for( let i = 0 ; i<list.length;i++){
        if(list[i].stock === 0 || list[i].stock === null){
            product = list[i]
            break;
        }        
    }
    return product;
}

// printing names
function printNamesExcept(list,category){
    let productName = []
    for(let i = 0;i<list.length;i++){
        if(list[i].category === category){
            continue
        }
        productName.push(list[i].name)
    }
    return productName;
}
// summing quantities in orders
function sumQuantities(order){
    let sum = 0;
    for(let i = 0;i<order.length;i++){
        for(let j = 0 ; j<orders[i].items.length;j++){
            sum +=orders[i].items[j].qty
        }
}
return sum;
}
// order total
function orderTotal(order,list){
    let total  = 0 
 for(let i = 0 ; i<order.length;i++){
    let orderAmount = 0

  for(let j = 0 ; j < order[i].items.length;j++){
    for(let k = 0 ; k<list.length;k++){
        if(order[i].items[j].productId === products[k].id){
            orderAmount += products[k].price * orders[i].items[j].qty;
            break
        }
    }

    }
    
    total += orderAmount;
  }
  return total;

 }
//functions and scope
// format price
function formatPrice(amount){
   let str = String(amount)
   let result = ""  
   for(let i = 0; i<str.length;i++){
    result +=str[i]
   if((str.length-i-1)% 3 === 0 && i !== str.length - 1){
       result+=","
  
    }
   }
   return ` RWF ${result}`
}

// format date 
const formatDate = (dateString) =>{
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
    const [year,month,day] = dateString.split("-")
    const monthName = months[Number(month-1)]
    return `${day} ${monthName} ${year}`
}
// slugify text
function slugify(text){
    var string = text.toLowerCase().trim().split(" ").join("-")
    return string
}
// summing using built-in arguments
function sumAll(){
   let sum = 0
   for(let i = 0 ; i< arguments.length;i++){
    sum +=arguments[i]
   }
   return sum

}
// higher order function that calls fn given the number of times
function repeat(fn,times){
    for(let i = 0 ; i<times;i++){
      fn(i)
    }
}
repeat(function(i) {
    console.log(i);
}, 6);
// return a new array where every element has been passed
function applyToEach(list,fn){
    let output = []
    for (let i = 0; i < list.length;i++){
       output.push(fn(list[i]))
    }
    return output

    
}

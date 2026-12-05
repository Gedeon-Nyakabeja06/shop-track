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

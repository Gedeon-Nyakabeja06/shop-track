
// Returns a new array containing only products with stock greater than 0.
function getInStock(list){
    const filteredStock = list.filter(product => product.stock > 0);
    return filteredStock;
}
console.log(getInStock(products));

// Returns a new array of products whose stock is between 1 and the given threshold (default 5).
function getLowStock(list, threshold=5){
    const stocksInBetween=list.filter(product=> product.stock < 0 && product.stock <= threshold);
    return stocksInBetween;
}
console.log(getLowStock(products, 10));

// Finds and returns the product matching the given ID, or null if no match exists.
function findById(list,id){
    const matchesId=list.filter(product=>product.id===id);
    return matchesId.length> 0 ? matchesId[0] : null;

}
// Returns a new array containing only the name string of each product.
function getNames(list){
    const names=list.map(product=>product.name);
    return names;
}
// Calculates and returns the total monetary value (price * stock) across all products.
function totalInventoryValue(list){
    const totalValue=list.reduce((acc,product)=>acc+product.price*product.stock, 0);
    return totalValue;
}
// Groups products into an object keyed by each product's category name.
function groupByCategory(list){
    const grouped={};
  list.forEach(function(product){
if(!grouped[product.category]){
    grouped[product.category]=[];
}
grouped[product.category].push(product);
  });
    return grouped;
}
// Collects all unique tags across every product and returns them sorted alphabetically.
function allTags(list) {
    const uniqueTags=[];
    for(let i=0;i<list.length;i++){
        const tags=list[i].tags;
        for(let j=0;j<tags.length;j++){
            if(uniqueTags.indexOf(tags[j])===-1){
                uniqueTags.push(tags[j]);
            }
        }
    }
    return uniqueTags.sort();
}
// Returns a new array sorted by price in ascending ("asc") or descending ("desc") order without mutating the original.
function sortByPrice(list,direction="asc"){
    const copy=list.slice();
    if(direction==="asc"){
        copy.sort((a,b)=>a.price-b.price);
        return copy;
    }
    return copy.sort((a,b)=>b.price-a.price);
}
// Returns a new array of products whose name or tags contain the query string (case-insensitive).
function search(list, query) {
  const normalizedQuery = query.toLowerCase();
  return list.filter(function (product) {
    const nameMatch = product.name.toLowerCase().indexOf(normalizedQuery) !== -1;
    const tags = product.tags || [];
    const tagMatch = tags.some(function (tag) {
      return tag.toLowerCase().indexOf(normalizedQuery) !== -1;
    });
    return nameMatch || tagMatch;
  });
}
// Checks whether at least one product in the list belongs to the specified category.
function hasCategory(list, category) {
  return list.some(function (product) {
    return product.category === category;
  });
}
// Checks whether every product in the list has a price less than or equal to maxPrice.
function allAffordable(list, maxPrice) {
  return list.every(function (product) {
    return product.price <= maxPrice;
  });
}
// Finds and returns the product with the lowest price, or null if the list is empty.
function cheapest(list) {
  if (list.length === 0) return null;
  let minProduct = list[0];
  for (let i = 1; i < list.length; i++) {
    if (list[i].price < minProduct.price) {
      minProduct = list[i];
    }
  }
  return minProduct;
}
// Finds and returns the product with the highest price, or null if the list is empty.
function mostExpensive(list) {
  if (list.length === 0) return null;
  let maxProduct = list[0];
  for (let i = 1; i < list.length; i++) {
    if (list[i].price > maxProduct.price) {
      maxProduct = list[i];
    }
  }
  return maxProduct;
}
// Returns a new array copy with the matching product's stock increased by qty, leaving the original unchanged.
function restock(list, id, qty) {
  return list.map(function (product) {
    if (product.id === id) {
      return Object.assign({}, product, { stock: product.stock + qty });
    }
    return Object.assign({}, product);
  });
}
// Returns a new array copy with the product matching the given ID removed via splice.
function removeProduct(list, id) {
  const copy = list.slice();
  let targetIndex = -1;
  for (let i = 0; i < copy.length; i++) {
    if (copy[i].id === id) {
      targetIndex = i;
      break;
    }
  }
  if (targetIndex !== -1) {
    copy.splice(targetIndex, 1);
  }
  return copy;
}
// Returns a new array with the given product appended to the end using concat.
function addProduct(list, product) {
  return list.concat(product);
}
// Returns a new array sorted from lowest to highest stock using a bubble sort algorithm.
function bubbleSortByStock(list) {
  const copy = list.slice();
  const n = copy.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      if (copy[j].stock > copy[j + 1].stock) {
        const temp = copy[j];
        copy[j] = copy[j + 1];
        copy[j + 1] = temp;
      }
    }
  }
  return copy;
}
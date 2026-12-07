const originalPrices = [450, 20, 45, 30, 65];

let updatedPrices = originalPrices.map((prices)=>{
    return prices+150;
})
console.log(updatedPrices);

let filterePrices = updatedPrices.filter((x)=>{
    return x>50 && x<450;
})
console.log(filterePrices);

let total = filterePrices.reduce((x,y)=>{
    return x+y;
})

console.log(total);


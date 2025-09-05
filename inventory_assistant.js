//Variable Defining
const itemName = "Biaqq"
let unitCost = 2.30
let currentStock = 100
let reorderLevel = 73
let targetStock = 173
let weeklyDemand = 90
let supplierLeadTimeWeeks = 0.5714285714

//Calculations
let weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity;
let stockDeficit = Math.max(0, targetStock - currentStock);
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0;
let estimatedReorderCost = reorderQuantity * unitCost;
let reorderNow = Boolean(currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks);

//Output
console.log(itemName);
console.log(weeksOfCover.toFixed(2));
console.log(reorderNow);
console.log(reorderQuantity);
console.log(estimatedReorderCost.toFixed(2));
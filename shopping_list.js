
// 1. Create an array `shoppingList` with at least 5 items 
 
let shoppingList = ["Milk", "Eggs", "Bread", "Bananas", "Tomatoes"];

// 2. Add a new item to the end of the list  
shoppingList.push("Chocolate");

// 3. Remove the first item from the list  
let removed = shoppingList.shift();
// (optional) you could log `removed` to see what got removed:
// console.log("Removed:", removed);

// 4. Display the total number of items  
console.log("Total items:", shoppingList.length);

// 5. Loop through the list and print each item with its position  
for (let i = 0; i < shoppingList.length; i++) {
  console.log((i + 1) + ". " + shoppingList[i]);
}

// === Challenge ===
// Create a function `formatList(list)` that returns the shopping list in a numbered format
function formatList(list) {
  let output = "";
  for (let i = 0; i < list.length; i++) {
    output += (i + 1) + ". " + list[i];
    if (i < list.length - 1) {
      output += "\n";
    }
  }
  return output;
}

// Example usage:
console.log("Formatted List:\n" + formatList(shoppingList));

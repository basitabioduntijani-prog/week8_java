
// 1. Store grades in an array
let grades = [72, 88, 45, 95, 60, 50, 33, 81];

// 2. Function to calculate average
function getAverage(grades) {
  if (grades.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];
  }
  return sum / grades.length;
}

// 3. Function to find the highest grade
function getHighest(grades) {
  if (grades.length === 0) return null;
  let highest = grades[0];
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] > highest) {
      highest = grades[i];
    }
  }
  return highest;
}

// 4. Function to find the lowest grade
function getLowest(grades) {
  if (grades.length === 0) return null;
  let lowest = grades[0];
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] < lowest) {
      lowest = grades[i];
    }
  }
  return lowest;
}

// 5. (Using loops is already shown above in those functions)

// === Challenge ===
// Function to compute pass rate (percent who scored ≥ 50)
function getPassRate(grades) {
  if (grades.length === 0) return 0;
  let countPass = 0;
  for (let i = 0; i < grades.length; i++) {
    if (grades[i] >= 50) {
      countPass++;
    }
  }
  let rate = (countPass / grades.length) * 100;
  return rate;
}

// --- Example usage and printing ---
console.log("Grades:", grades);
console.log("Average:", getAverage(grades));
console.log("Highest:", getHighest(grades));
console.log("Lowest:", getLowest(grades));
console.log("Pass rate (%):", getPassRate(grades).toFixed(2));  // toFixed to format nicely

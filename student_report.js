
// ========== Data stores ==========
// We will store student names and their numeric grades.
// We use parallel arrays so that `names[i]` corresponds to `grades[i]`.
let names = [];
let grades = [];

// ========== Helper / Utility Functions ==========
/**
 * Validates a grade number. Returns true if valid, false otherwise.
 * Valid grades: 0 ≤ grade ≤ 100 (inclusive)
 */
function isValidGrade(g) {
  return typeof g === "number" && !isNaN(g) && g >= 0 && g <= 100;
}

/**
 * Gets the class average (arithmetic mean) of all valid stored grades.
 * Returns 0 if there are no students.
 */
function getClassAverage() {
  if (grades.length === 0) {
    return 0;
  }
  let sum = 0;
  for (let g of grades) {
    sum += g;
  }
  return sum / grades.length;
}

/**
 * Finds the index of the student with the highest grade.
 * Returns the index, or -1 if none.
 */
function indexOfTopStudent() {
  if (grades.length === 0) {
    return -1;
  }
  let idx = 0;
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] > grades[idx]) {
      idx = i;
    }
  }
  return idx;
}

/**
 * Finds the index of the student with the lowest grade.
 * Returns the index, or -1 if none.
 */
function indexOfLowestStudent() {
  if (grades.length === 0) {
    return -1;
  }
  let idx = 0;
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] < grades[idx]) {
      idx = i;
    }
  }
  return idx;
}

/**
 * Converts a numeric grade into a letter grade (A, B, C, D, F).
 * You can customize the thresholds as needed.
 */
function getLetterGrade(grade) {
  if (grade >= 90) {
    return "A";
  } else if (grade >= 80) {
    return "B";
  } else if (grade >= 70) {
    return "C";
  } else if (grade >= 60) {
    return "D";
  } else {
    return "F";
  }
}

// ========== Main Functions ==========

/**
 * Adds a student with name and grade to the system.
 * Validates the grade; if invalid, logs an error and does not store.
 */
function addStudent(name, grade) {
  if (typeof name !== "string" || name.trim() === "") {
    console.error("Invalid name. It must be a non-empty string.");
    return;
  }
  if (!isValidGrade(grade)) {
    console.error("Invalid grade for " + name + ". Must be between 0 and 100.");
    return;
  }
  names.push(name.trim());
  grades.push(grade);
}

/**
 * Generates a formatted class report, optionally sorting by grade descending.
 * Returns the report as a string.
 */
function generateReport(sortDescending = false) {
  // If sorting is requested, we’ll create an array of objects, sort, then use that.
  let records = [];
  for (let i = 0; i < names.length; i++) {
    records.push({
      name: names[i],
      grade: grades[i],
      letter: getLetterGrade(grades[i])
    });
  }

  if (sortDescending) {
    records.sort((a, b) => b.grade - a.grade);
  }

  let lines = [];
  lines.push("=== Class Report ===");
  lines.push("Name\t|\tGrade\t|\tLetter");

  for (let rec of records) {
    lines.push(`${rec.name}\t|\t${rec.grade}\t|\t${rec.letter}`);
  }

  let avg = getClassAverage().toFixed(2);
  lines.push("");
  lines.push("Class average: " + avg);

  let topIdx = indexOfTopStudent();
  if (topIdx >= 0) {
    lines.push(
      "Top student: " + names[topIdx] + " with grade " + grades[topIdx]
    );
  }

  let lowIdx = indexOfLowestStudent();
  if (lowIdx >= 0) {
    lines.push(
      "Lowest student: " + names[lowIdx] + " with grade " + grades[lowIdx]
    );
  }

  return lines.join("\n");
}

// Add some sample students
addStudent("Qodir", 92);
addStudent("Mustofa", 78);
addStudent("wale", 85);
addStudent("Bisi", 60);
addStudent("lola", 45);

// You can test invalid ones
addStudent("Zero", -10);    // error
addStudent("", 50);         // error
addStudent("TooHigh", 150); // error

// Generate and print the report (sorted)
console.log(generateReport(true));

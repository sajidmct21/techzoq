// Variables
let name = "sajid";
let age = "30";
let city = "kasur";
let course = "Full Stack Web development";

// Array
let fruits = ["Banana", "Apple", "Watermelon", "Mango", "Melon"];
// Print all fruits
console.log(fruits);
// Print first fruit
console.log(fruits[0]);
// Print last fruit
console.log(fruits[fruits.length - 1]);
// Add one new fruit using push()
fruits.push("Peach");

// Object
// Create a student object.
let student = {
  name: "Sajid",
  age: 26,
  course: "MERN Stack",
  city: "Kasur",
};
// Tasks:
// Print student name
console.log(student.name);
// Print student city
console.log(student.city);
// Update age
student.course = "Full Stack Web Development";
// Add new property: email
student.email = "sajidmct21@gmail.com";

// Loops
// Use loops to print:
// Numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
i=i+1
// Even numbers from 1 to 20
for (let i = 1; i <= 20; i++) {
  if (i % 2 == 0) {
    console.log(i);
  }
}
// All fruits from your fruits array
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
fruits.forEach((f, i) => {
  console.log(f);
});

// Bonus Assignment
// Create an array of 3 student objects:
let students = [
  { name: "Ali", age: 18, marks: 80 },
  { name: "Sara", age: 19, marks: 90 },
  { name: "Ahmed", age: 17, marks: 70 },
];
// Tasks:
// Print each student name
students.forEach((s, i) => {
  console.log(s.name);
});
// Print students who have marks greater than 75
let stds = students.filter((s, i) => s.marks > 75);
console.log(stds);
// Calculate average marks
let sum = students.reduce((res, s, i) => {
  return (res = res + s.marks);
}, 0);

let avg = sum / Number(students.length);
console.log(avg);

// Part 1: Student Management System (Core)
// Create an array of student objects. Each student must have:
// - name
// - age
// - course
// - marks (array of numbers)
// - city

// Example structure:
let students2 = [
  {
    name: "Ali",
    age: 18,
    course: "MERN",
    marks: [80, 75, 90],
    city: "Kasur",
  },
  {
    name: "Ahmed",
    age: 20,
    course: "MEAN",
    marks: [70, 85, 78],
    city: "Lahore",
  },
  {
    name: "Usman",
    age: 19,
    course: "Full Stack",
    marks: [88, 92, 84],
    city: "Karachi",
  },
  {
    name: "Hassan",
    age: 21,
    course: "Angular",
    marks: [76, 81, 79],
    city: "Faisalabad",
  },
  {
    name: "Bilal",
    age: 22,
    course: "Node.js",
    marks: [90, 87, 93],
    city: "Islamabad",
  },
  {
    name: "Zain",
    age: 18,
    course: "React",
    marks: [85, 80, 82],
    city: "Kasur",
  },
  {
    name: "Saad",
    age: 20,
    course: "MERN",
    marks: [78, 74, 80],
    city: "Kasur",
  },
  {
    name: "Hamza",
    age: 19,
    course: "MEAN",
    marks: [12, 58, 36],
    city: "Gujranwala",
  },
  {
    name: "Tariq",
    age: 21,
    course: "Full Stack",
    marks: [91, 89, 94],
    city: "Rawalpindi",
  },
  {
    name: "Imran",
    age: 23,
    course: "Node.js",
    marks: [77, 83, 79],
    city: "Peshawar",
  },
];
// Tasks:
// 1. Add at least 5 students.
// 2. Print all student names using loop.
students2.forEach((s, i) => {
  console.log(s.name);
});
// 3. Calculate total marks of each student.
students2.forEach((s, i) => {
  let su = s.marks.reduce((res, m) => {
    return (res = res + m);
  }, 0);
  console.log(su);
});
// 4. Calculate average marks of each student.
students2.forEach((s, i) => {
  let su = s.marks.reduce((res, m) => {
    return (res = res + m);
  }, 0);
  console.log(su / Number(s.marks.length));
});
// 5. Find student with highest average marks.
// let topStd = students2.reduce((top, std) => {
//   let avg =
//     std.marks.reduce((sum, m) => sum + m, 0) / std.marks.length;

//   if (!top || avg > top.avg) {
//     return { ...std, avg };
//   }
//   return top;
// }, null);

// console.log(topStd);
// Part 2: Filtering & Logic
// Tasks:
// 1. Print students with average marks greater than 80.
let studentsGraterThanAverageMarks80 = students2.filter((s) => {
  let sum = s.marks.reduce((a, m) => a + m, 0);
  let avg = sum / s.marks.length;
  if (avg > 80) {
    console.log(avg);
    return s;
  }
  return null;
});
console.log(studentsGraterThanAverageMarks80);

// 2. Print students from a specific city (e.g., Kasur).
let stdFromKsr = students2.filter((s, i) => s.city === "Kasur");
console.log(stdFromKsr);

// 3. Count how many students passed (average > 50).
let stdGt50 = students2.filter((s) => {
  let sum = s.marks.reduce((a, m) => a + m, 0);
  let avg = sum / s.marks.length;
  if (avg > 50) {
    return s;
  }
  return null;
});

console.log(stdGt50.length);

// 4. Count how many students failed.
let failedStd = students2.filter((s) => {
  let sum = s.marks.reduce((a, m) => a + m, 0);
  let avg = sum / s.marks.length;
  if (avg < 50) {
    return s;
  }
  return null;
});
console.log(failedStd.length);

// Part 3: Array & Object Operations
// Tasks:
// 1. Add a new student using push().
students2.push({
  name: "Akram",
  age: 20,
  course: "MEAN",
  marks: [80, 75, 90],
  city: "Karachi",
});
// 2. Remove a student using pop() or splice().
let stdpop = students2.pop();
// 3. Update a student's course.
let updateStudentCourse = students2.find((s, i) => {
  return s.name === "Ali";
});
// console.log(updateStudentCourse);
updateStudentCourse.course = "Shopify";
// console.log(updateStudentCourse);

// 4. Add new property: email to all students.
let studEmail = students2.map((s, i) => {
  s.email = `example${i}@gmail.com`;
  return s;
});
// console.log(studEmail);

// Part 4: Loop Practice
// Tasks:
// 1. Use for loop to print all students.
for (let i = 0; i < students2.length; i++) {
  // console.log(students2[i]);
}

// 2. Use for...of loop for marks calculation.

for (let s of students2) {
  let totalMarks = s.marks.reduce((tm, m) => {
    return tm + m;
  }, 0);
  // console.log(totalMarks);
}

// 3. Use forEach to display formatted output:
students2.forEach((s) => {
  let sum = s.marks.reduce((a, m) => {
    return a + m;
  }, 0);
  let avg = sum / s.marks.length;
  // console.log(`"${s.name} (${s.course}) - avg: ${avg}"`);
});
//    Example: "Ali (MERN) - Avg: 82"

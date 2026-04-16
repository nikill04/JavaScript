// Question 1 - Return only name of students in Capital

let students = [
    {name: "Piyush", rollNumber: 31, marks: 85},
    {name: "Aman", rollNumber: 32, marks: 65},
    {name: "Suman", rollNumber: 33, marks: 55},
    {name: "Rahul", rollNumber: 34, marks: 45},
    {name: "Ankit", rollNumber: 35, marks: 25}
]

 

let names = [];
for(let i=0; i<students.length; i++){
    names.push(students[i].name.toUpperCase());
}
console.log(names); 

// OR
const names2 = students.map((stu) => stu.name.toUppserCase());
console.log(names2);



// Question 2 - Return only details of those who scored more than 60 marks
const details = students.filter((stu) => stu.marks > 60);
console.log(details);



// Question 3 - Return only details of those who scored more than 60 marks and rollNumber greater than 15
const details2 = students.filter((stu) => stu.marks > 60 && stu.rollNumber > 31);
console.log(details2);



// Question 4 - Return the sum of marks of all students
const sum = students.reduce((acc, curr) => acc + curr.marks, 0);
console.log(sum);



// Question 5 - Return only names of students who scored more than 60
const names3 = students.filter((stu) => stu.marks > 60).map((stu) => stu.name);
console.log(names3);



// Question 6 - Return total marks of students with marks greater than 60 after 20 marks have been added to those who scored less than 60
const totalMarks = students.map((stu) => {
    if(stu.marks < 60) {
        stu.marks += 20;
    }
    
    return stu;
})
.filter((stu) => stu.marks > 60)
.reduce((acc, curr) => acc + curr.marks, 0);

console.log(totalMarks);
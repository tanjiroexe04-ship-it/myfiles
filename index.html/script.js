
alert("hello,world!");
console.log("work properly");

// Variables
let studentname = "paras";
console.log(studentname);

studentname = "dmitri";
console.log(studentname);

// Function body
function showstudent() {
    console.log("student portal");
}

showstudent();

// Our assignment
function showportalmessage() {
    console.log("get ready");
}

// Our first function
function showportalready() {
    console.log("portal ready");
}

showportalmessage();
showportalready();
showportalready();

// Parameter and argument
function showstudentname(name) {
    console.log(name);
}

showstudentname("mary");

// Student information
function showstudentinfo(name) {
    console.log("student: " + name);
}

showstudentinfo("mary");

// Student course
function showstudentcourse(name, course) {
    console.log(name + "-" + course);
}

showstudentcourse("mary", "javascript");

// Return a value
function getstudentlabel(name, course) {
    return name + "-" + course;
}

const label = getstudentlabel("mary", "javascript");
console.log(label);

// Student portal: function + return
let coursename = "javascript";

console.log(getstudentlabel(studentname, coursename));

// If structure
let isregistered = true;

if (isregistered === true) {
    console.log("student is registered");
}

// If else
let registered = false;

if (registered === true) {
    console.log("student is registered");
} else {
    console.log("student is not registered");
}

// If else if
let studentscore = 75;

if (studentscore >= 80) {
    console.log("high score");
} else if (studentscore >= 60) {
    console.log("pass");
} else {
    console.log("needs improvement");
}

// Simple if
if (isregistered) {
    console.log("registered");
}

// Switch
switch (coursename) {
    case "javascript":
        console.log("previous course");
        break;

    default:
        console.log("unknown course");
        break;
}

// Registration message
function getRegistrationmessage(registered) {
    if (registered === true) {
        return "registered";
    } else {
        return "not registered";
    }
}

console.log(getRegistrationmessage(isregistered));

// For loop
for (let i = 0; i < 3; i++) {
    console.log("loop:", i);
}

// While loop
let count = 1;

while (count <= 3) {
    console.log("student number", count);
    count++;
}

// Array
const studentnames = ["anna", "ken", "mika"];

console.log(studentnames);
console.log(studentnames[0]);
console.log(studentnames[1]);
console.log(studentnames[2]);

// Change array value
studentnames[2] = "mika sato";
console.log(studentnames);

// Push - Add item at the end
studentnames.push("ivan");
console.log(studentnames);

// Pop - Remove last item
studentnames.pop();
console.log(studentnames);

// Unshift - Add item at the beginning
studentnames.unshift("ivan");
console.log(studentnames);

// Shift - Remove first item
studentnames.shift();
console.log(studentnames);

// Array length
console.log(studentnames.length);

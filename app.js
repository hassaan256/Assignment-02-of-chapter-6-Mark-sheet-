console.log("Javascript conneted!");



// Que:1... Ans:1
// var myNumber = 30;

// document.write("The value of a is "+myNumber);
// document.write("<br>--------------------------------");
// document.write("<br>The value of ++a is "+ ++myNumber);
// document.write("<br>Now the value of a is "+ myNumber);

// document.write("<br><br>The value of a++ is "+ myNumber++);
// document.write("<br>Now the value of a is "+ myNumber);

// document.write("<br><br>The value of --a is "+ --myNumber);
// document.write("<br>Now the value of a is "+ myNumber);

// document.write("<br><br>The value of a-- is "+ myNumber--);
// document.write("<br>Now the value of a is "+ myNumber);



// Que:2... Ans:2
// var a = 3, b = 5;
// var result = --a - --b + ++b + b--;


// document.write("Explanation of this: --a - --b + ++b + b--");

// var a = 3, b = 5;
// document.write("<br>--a = "+ --a);

// var a = 3, b = 5;
// document.write("<br>--a  - --b = "+ (--a  - --b));

// var a = 3, b = 5;
// document.write("<br>--a - --b + ++b = "+ (--a - --b + ++b));

// var a = 3, b = 5;
// document.write("<br>--a - --b + ++b + b-- = "+ (--a - --b + ++b + b--));

// document.write("<br>a is "+a);
// document.write("<br>b is "+b);
// document.write("<br>Result is "+result);


// Que:3... Ans:3
// var name = prompt("Enter your full name ", "Muhammad Anas");
// console.log("Hello "+name+"!"+" Wellcome to our website.");


// Que:4... Ans:4
// var userNum = +prompt("“Write a number for which you want the multiplication table.", "5");

// document.write(userNum + " x 1 = " + (userNum * 1) + "<br>");
// document.write(userNum + " x 2 = " + (userNum * 2) + "<br>");
// document.write(userNum + " x 3 = " + (userNum * 3) + "<br>");
// document.write(userNum + " x 4 = " + (userNum * 4) + "<br>");
// document.write(userNum + " x 5 = " + (userNum * 5) + "<br>");
// document.write(userNum + " x 6 = " + (userNum * 6) + "<br>");
// document.write(userNum + " x 7 = " + (userNum * 7) + "<br>");
// document.write(userNum + " x 8 = " + (userNum * 8) + "<br>");
// document.write(userNum + " x 9 = " + (userNum * 9) + "<br>");
// document.write(userNum + " x 10 = " + (userNum * 10) + "<br>");



// Que:5... Ans:5
var sub1 = prompt("Enter a first subject name : ", "Urdu");
var sub2 = prompt("Enter a second subject name : ", "Math");
var sub3 = prompt("Enter a third subject name : ", "English");
var total = 100;
var mark1 =  +prompt("Enter a marks of "+sub1, "In numbers");
var mark2=  +prompt("Enter a marks of "+sub2, "In numbers");
var mark3 =  +prompt("Enter a marks of "+sub3, "In numbers");

var totalIndividual = 300;

var totalMarks = mark1 + mark2 + mark3;
var percentage = (totalMarks/totalIndividual*100).toFixed(2);
var individualPercentage1 = (mark1/total*100).toFixed(2);
var individualPercentage2 = (mark2/total*100).toFixed(2);
var individualPercentage3 = (mark3/total*100).toFixed(2);

// document.write("<pre>Subjects   Total marks   Obtained marks   Percentage")
document.write("<pre><b>"+sub1 + "     " +total+"     " + mark1+"     " + "     "+individualPercentage1+"%");
document.write("<pre>"+sub2 + "     " +total+"     " + mark2+"     " + "     "+individualPercentage2+"%");
document.write("<pre>"+sub3 + "     " +total+"     " + mark3+"     " + "   "+individualPercentage3+"%");

document.write("<pre>"+"       " + "     " +totalIndividual+"     " + totalMarks+"     " + "     "+percentage+"%");






a = Number(prompt("enter number"));
if (a / 2 == 0) {
  console.log("even number");
} else {
  console.log("odd number");
}

//Q2
chem = Number(prompt("enter number of chem"));
maths = Number(prompt("enter number of maths"));
phy = Number(prompt("enter number of phys"));
totalp = ((chem + maths + phy) / 3) * 100;
if (totalp >= 75) {
  console.log("eligiable");
} else {
  console.log(" not eligiable");
}
//Q3
e = Number(prompt("enter car size"));
g = Number(prompt("enter car price "));
tax1 = (g * 30) / 100;
tax2 = (g * 18) / 100;

if (e >= 2) {
  console.log(g, tax1 + g);
} else {
  console.log(g, tax2 + g);
}
//Q4
temp = Number(prompt("enter temp"));
if (temp >= 30) {
  console.log("high temp.");
} else {
  console.log(" low temp.");
}

///back day 1
a = 10;
b = 2;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a ** b);
console.log(a / b);
console.log(typeof a);
alert("12345ytresw");
confirm("sdfggterg34");
a = Number(prompt("enter maths?"));
b = Number(prompt("enter english?"));
c = (a + b) / 2;
console.log("average:-", c);

e = Number(prompt("enter car size"));
g = Number(prompt("enter car price "));

if (e >= 2) {
  console.log((g * 30) / 100 + e);
} else if (condition) {
  effect;
} else {
  console.log((g * 18) / 100 + e);
}

user = Number(prompt("enter unit electricty consumed"));
if (user >= 100 && user < 200) {
  console.log(user * 7.5);
} else if (user > 0 && user < 100) {
  console.log(user * 5);
} else if (user > 200) {
  console.log(user * 10);
} else {
  console.log("enter correct");
}

///
user = confirm("are you a female");
if (user === true) {
  age = Number(prompt("enter your age "));
  if (age >= 25 && age <= 50) {
    console.log("you are able to get 5000 per month");
    console.log("total amount till 50s", (50 - age) * 12 * 5000);
  } else {
    console.log("sorry you or not eligable");
  }
} else {
  console.log("bhai ya website tera liya nahi");
}
////
age = Number(prompt("enter age"));
if (age < 18) {
  console.log("you will be able to vote after", 18 - age, "years");
} else if ((age = 18 && age < 60)) {
  console.log("you are eligiable");
} else {
  console.log("expire ho gaya tu lala!!");
}

///
user = Number(prompt("enter number"));
a = 0;
while (a <= user) {
  if (a % 3 == 0) {
    console.log("shizuka");
    a++;
  } else if (a % 5 == 0) {
    console.log("yumiko");
    a++;
  } else if (a % 3 && a % 5) {
    console.log("tun tun mausi");
    a++;
  } else {
    a++;
  }
}
console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa");

for (a; a <= user; a++) {
  if (a % 3 == 0) {
    console.log("shizuka");
  } else if (a % 5 == 0) {
    console.log("yumiko");
  } else if (a % 3 && a % 5) {
    console.log("tun tun mausi");
  }
}

//Q1
console.log("Q1");
num = 50;
a = 1;
for (a; a <= num; a++) {
  if (a % 5 == 0) {
    console.log("high five");
  } else {
    console.log(a);
  }
}
//Q2
console.log("Q2");
num = 30;
a = 1;
for (a; a <= num; a++) {
  if (a % 2 == 0) {
    console.log("Cool");
  } else {
    console.log("Not cool");
  }
}
//Q3
console.log("Q3");
table = Number(prompt("enter number for table"));
a = 1;
console.log("table of:", table);
for (a; a <= table; a++) {
  console.log(a, "x", table, "=", a * table);
}
//Q4
console.log("Q4");
numb = Number(prompt("enter number for sum "));
a = 0;
for (0; 0 < numb; numb--) {
  a = a + numb;
}
console.log(a);
//Q5
console.log("Q5");
n = Number(prompt("print number"));
for (a = 1; a <= n; a++) {
  if (a % 3 == 0 && a % 4 == 0) {
    console.log(a, "redblue");
  } else if (a % 3 == 0) {
    console.log(a, "red");
  } else if (a % 4 == 0) {
    console.log(a, "blue");
  }
}
//Q6
console.log("Q6");
student = Number(prompt("enter number of student"));
for (z = 1; z <= student; z++) {
  console.log("rollno:", "0111AL" + z);
}
//Q7
console.log("Q7");
a = 10;
for (a; a >= 0; a--) {
  console.log(a);
}
console.log("launch");
//Q8
console.log("Q8");
user1 = Number(prompt("enter number for factorial"));
c = 1;
for (user1; user1 >= 1; user1--) {
  c *= user1;
}
console.log(c);
//Q9
console.log("Q9");
b = 1;
while (b <= 10) {
  console.log(b ** 2);
  b++;
}
//Q10
console.log("Q10");
total = 0;
for (a = 1; a <= 12; a++) {
  money = Number(prompt("enter saving u have done this month:", a));
  total += money;
}
console.log("total saving:", total);

function printdets(name, city, age) {
  console.log("username is", name);
  console.log("age is ", age);
  console.log("he lives in", city);
}

printdets("akshay", "bhopal", 20);
// IIFE FUNCTION

// Array.length
// Array.push()
// Array.pop()
// Array.unshift()
// Array.shift()
// Array.reverse()

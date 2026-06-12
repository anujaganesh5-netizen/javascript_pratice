// Challenge: Write a program to determine a student's admission tier based on their GPA and TestScore. This requires a complex if-else if-else chain using && and ||.
// Rules:
// Tier 1 (Accepted): If GPA is 3.8 or higher AND the TestScore is 90 or higher.
// Tier 2 (Waitlist): If GPA is 3.5 or higher OR the TestScore is 80 or higher.
// Tier 3 (Rejected): Otherwise.
// 11:15
// let studentGPA = 3.6;
// let studentTestScore = 95;
// let admissionStatus = "";
// // YOUR IF-ELSE IF-ELSE BLOCK HERE
// console.log("Admission Status: " + admissionStatus);

// // Answer:
// let studentGPA = 3.6;
// let studentTestScore = 95;
// let admissionStatus = "";
// if (studentGPA ==3.8 ||studentGPA >= 3.8 && studentTestScore ==90 ||studentTestScore > 90 ){
//     admissionStatus="Accepted"
// }
// else if (studentGPA ==3.5 ||studentGPA > 3.5 && studentTestScore ==80 ||studentTestScore > 80 ){
//     admissionStatus="Waitlist"
// }
// else{
//     admissionStatus="Rejected"
// }
// console.log("Admission Status: " + admissionStatus);

// //  Using Function

// function admission(studentGPA,studentTestScore){
//     if (studentGPA ==3.8 ||studentGPA >= 3.8 && studentTestScore ==90 ||studentTestScore > 90 ){
//     admissionStatus="Accepted"
// }
// else if (studentGPA ==3.5 ||studentGPA > 3.5 && studentTestScore ==80 ||studentTestScore > 80 ){
//     admissionStatus="Waitlist"
// }
// else{
//     admissionStatus="Rejected"
// }
// console.log("Admission Status: " + admissionStatus);
// }
// admission(3.1,85)
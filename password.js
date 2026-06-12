let correctPassword = "javascript123";
let passwordGuess = "qwerty";
if (passwordGuess === correctPassword) {
  console.log("Access Granted.");
} else {
  console.log("Wrong password.");
}
let username = "";
if (username.length === 0) {
  console.log("Error: Username cannot be empty.");
} else {
  console.log("Username accepted.");
}
let isLoggedIn = false;
if (isLoggedIn) {
  console.log("Welcome back!");
} else {
  console.log("Please log in.");
}
let hasUsername = true;
let hasPassword = false;
if (hasUsername && hasPassword) {
  console.log("Login allowed.");
} else {
  console.log("Please provide both username and password.");
}
let isAdmin = false;
let isPremiumUser = false;
if (isAdmin || isPremiumUser) {
  console.log("You have access to special features.");
} else {
  console.log("Upgrade your account to see.");
}
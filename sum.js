                    //    Sum-1
let item1Price = 150;
let item2Price = 200;
let taxRate = 0.10; // This is 10%

// 1. Calculate the subTotal by adding the item prices
let subTotal = item1Price + item2Price;

// 2. Calculate the taxAmount by multiplying subTotal by taxRate
let taxAmount = subTotal * taxRate;

// 3. Calculate the finalTotal by adding subTotal and taxAmount
let finalTotal = subTotal + taxAmount;

console.log("Subtotal:", subTotal);
console.log("Tax Amount:", taxAmount);
console.log("Final Total:", finalTotal);

                        // Sum-2
let itemCount = 3;
let username = "Suresh";

// 1. Create a message: "Welcome, Suresh! You have 3 items in your cart."
let message = "Welcome, " + username + "! You have " + itemCount + " items in your cart.";

console.log(message);

                        //  Sum-3
let score = 100;
console.log("Starting score:", score);
// 1. The player finds a coin. Add 10 to their score.
score += 10;
console.log("Found coin! Score:", score);
// 2. The player finds a star. Add 25 to their score.
score += 25;
console.log("Found star! Score:", score);

                        //   Sum-4
let likeCount = 0;
console.log("Likes:", likeCount);
// 1. The user clicks 'like'. Increment the count using ++ operator
likeCount++;

console.log("Likes:", likeCount); // Should be 1
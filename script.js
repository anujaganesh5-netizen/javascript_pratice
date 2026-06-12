// alert("Hello from external JavaScript!");
// a=document.getElementById("heading").innerText
// console.log(a)
myForm.addEventListener('submit', function(event) {
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  console.log('Name:', nameInput.value);
  console.log('Email:', emailInput.value);
//   myForm.reset();
});
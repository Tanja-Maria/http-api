// TODO: Fetch an activity with the Bored API - Let's pseudocode!
const url = "https://bored.api.lewagon.com/api/activity/";
const button = document.querySelector(".btn-warning");
button.addEventListener("click", (event) => {
  const activities =["Going to the gym", "Reading a book", "Cooking a new recipe" ]
  const randomNumber = Math.floor(Math.random() * 3 );
  event.currentTarget.innerText = activities[randomNumber];
  event.currentTarget.setAttribute("disabled", "");
})

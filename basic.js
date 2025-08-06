/* const a = 19;

if (a > 18) {
  console.log("He/She is allowed to drink. Age: " + a);
} else {
  console.log("He/She is not allowed to drink.");
}*/
/* function weather(checkWeather) {
  switch (checkWeather) {
    case "sunny":
      console.log("it's sunny");
      break;
    case "rainy":
      console.log("its rainy");
      break;
    default:
      console.log("idk");
      break;
  }
}
weather("sunny");
weather("misty");
*/
/*function cal(a, b, c) {
  let sum = a + b + c;
  console.log("the sum of the numbers = " + sum);
}
cal(1, 2, 3);
*/

/*const sum = (a, b, c) => {
  let result = a + b + c;
  return result;
};
let ans = sum(1, 2, 3);
console.log(ans);
*/
//for loop

/*for (let i = 1; i <= 100; i++) {
  if (i % 2 != 0) {
    console.log(i);
  }
}
  */
//array
/*let names = ["Zoro", "luffy", "nami", "chopper"];
/*console.log(names[2]);
for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
} */
/* let i = 0;
while (i < names.length) {
  console.log(names[i]);
  i++;
}
  */
/*  for (let a of names) {
  console.log(a);
}   */
/*let person = {
  name: "shreyash",
  gender: "M",
  attendance: ["A", "P", "P", "L"],
  color: { sunday: "black", monday: "yellow" },
};
console.log(person.attendance[0]);
console.log(`${person.name} was wearing `, person.color.sunday, `on sunday`);
*/

const btn = document.getElementById("btn");
const apiKey = "b0fa10fc";
const container = document.querySelector(".container");
console.log("container");

async function getData(movieName) {
  const response = await fetch(
    `https://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`
  );
  const data = await response.json(); // it converts json format to js object
  console.log(data);
  const movies = data.Search;
  for (let i = 0; i < movies.length; i++) {
    const card = document.createElement("div");
    container.appendChild(card);

    const title = document.createElement("h1");

    title.textContent = movies[i].Title;
    card.appendChild(title);
    const year = document.createElement("p");
    year.textContent = movies[i].Year;
    card.appendChild(year);
    const poster = document.createElement("img");
    poster.src = movies[i].Poster;
    card.appendChild(poster);
  }
}

btn.addEventListener("click", () => {
  const movieName = document.getElementById("movieName").value;
  console.log(movieName);
  getData(movieName);
});

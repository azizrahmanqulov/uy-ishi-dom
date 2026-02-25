let car = document.createElement("div")
car.style.width = "300px";
car.style.height = "600px";
car.style.border ="1px solid black"
car.style.display = "flex";
car.style.flexDirection = "column";
car.style.alignItems = "center";
car.style.justifyContent = "center";
car.style.gap =" 5px";

let image = document.createElement("img")
image.style.width= "150px";
image.src =
"https://cdn-icons-png.flaticon.com/512/11789/11789135.png";


let ism =document.createElement("h1")
ism.textContent = "Actor, Film Director";


let hour = document.createElement("span")
hour.textContent ="$9/hour"

let locstion = document.createElement("h2")
locstion.textContent="baltasae kalmakur 52";

let city = document.createElement("p")
city.textContent ="iceland grees"

let title = document.createElement("p")
title.textContent="Iceland actor, theater and film director, and film producer"
title.style.width= "250px"

let cv = document.createElement("button")
cv.style.width="200px";
cv.style.height="50px";
cv.style.border="3px solid skyblue";
cv.style.borderRadius="5px";
cv.textContent="view cv"
cv.style.color="skyblue"


let offer = document.createElement("button")
offer.style.width="200px";
offer.style.height="50px";
offer.style.border="3px solid skyblue";
offer.style.borderRadius="5px";
offer.textContent="view cv"
offer.style.color="white"
offer.style.background="skyblue";


document.body.append(car);
car.appendChild(image);
car.appendChild(ism);
car.appendChild(hour);
car.appendChild(locstion)
car.appendChild(city);
car.appendChild(title);
car.appendChild(cv);
car.appendChild(offer);
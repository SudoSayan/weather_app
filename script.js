let city;
let url;
let link;
let link_2;
let humidity = document.querySelector(".humidity");
let temparature = document.querySelector(".temparature");
let wind = document.querySelector(".wind");
let hu;
let tem;
let wi;
let btn = document.querySelector(".botton");
let data = document.querySelector(".data");
let long;
let lat;
let rain_data = document.querySelector(".rain");
let today = document.querySelector(".date");
let time = document.querySelector(".time");
let date = new Date();

let year = date.getFullYear();
let month = date.getMonth();
let day = date.getDate();
console.log(date);
let hour = date.getHours();
let min = date.getMinutes();

btn.addEventListener("click", () => {
  city = document.querySelector(".input_text");
  // city.preventDefault();
  if (city.value == "") {
    alert("please enter the name of your city");
    return;
  } else {
    link = `https://nominatim.openstreetmap.org/search?format=json&q=${city.value}`;
    place();
  }
});

async function place() {
  let lock = await fetch(link);
  let response = await lock.json();
  if (Object.keys(response).length == 0) {
    alert("please enter a valid place name");
    return;
  } else {
    long = response[0].lon;
    lat = response[0].lat;
    url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`;
    weather();
    rain();
  }
  // console.log(typeof response);
  // long = response[0].lon;
  // lat = response[0].lat;
  // console.log(response[0].lon, response[0].lat);
}
async function weather() {
  let result = await fetch(url);
  let final_res = await result.json();
  // console.log(final_res);
  hu = final_res.current.relative_humidity_2m;
  tem = final_res.current.temperature_2m;
  wi = final_res.current.wind_speed_10m;
  output();
  // console.log(wind, temparature, humidity);?
}

const output = () => {
  humidity.innerText = `${hu} %`;
  temparature.innerText = `${tem} °C`;
  wind.innerText = `${wi} km/h`;
  today.innerText = `${day}/${month}/${year}`;
  time.innerText = `${hour}:${min}`;
  data.style.display = "block";
};

async function rain() {
  link_2 = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&hourly=precipitation_probability&timezone=auto`;
  let response_2 = await fetch(link_2);
  let result_2 = await response_2.json();
  // console.log(result_2.hourly.precipitation_probability);
  let rain_per = result_2.hourly.precipitation_probability;
  console.log(rain_per);
  let last = Object.values(rain_per).at(-1);
  rain_data.innerText = `${last} %`;
}

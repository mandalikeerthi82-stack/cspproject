const apiKey = "519fab91501081db05e388804d82193d";

let chart;

async function predictAir(){

const city = document.getElementById("location").value;

if(!city){
alert("Enter city");
return;
}

// GEO API
const geo = await fetch(
`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`
);
const geoData = await geo.json();

if(!geoData.length){
alert("City not found");
return;
}

const lat = geoData[0].lat;
const lon = geoData[0].lon;

// WEATHER
const weather = await fetch(
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
);
const w = await weather.json();

// AIR
const air = await fetch(
`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`
);
const a = await air.json();

const aqi = a.list[0].main.aqi;
const c = a.list[0].components;

// AQI LOGIC
let color="", health="", angle=0, label="";

switch(aqi){

case 1:
color="#2ecc71"; health="Safe to go outside"; angle=-90; label="GOOD";
break;

case 2:
color="#f1c40f"; health="Normal activity"; angle=-45; label="FAIR";
break;

case 3:
color="#f39c12"; health="Be careful"; angle=0; label="MODERATE";
break;

case 4:
color="#e74c3c"; health="Avoid outdoor activity"; angle=45; label="POOR";
break;

case 5:
color="#8e44ad"; health="Stay indoors"; angle=90; label="HAZARDOUS";
break;
}

// UI
document.getElementById("city").innerText = city;
document.getElementById("temp").innerText = w.main.temp;
document.getElementById("humidity").innerText = w.main.humidity;
document.getElementById("time").innerText = new Date().toLocaleString();

document.getElementById("aqi").innerText = aqi;
document.getElementById("aqi").style.color = color;

document.getElementById("category").innerText = label;
document.getElementById("category").style.color = color;

document.getElementById("health").innerText = health;

// ALERT
document.getElementById("alert").innerHTML =
`<div style="background:${color};color:white;padding:10px;border-radius:10px;">
${label} AIR QUALITY
</div>`;

// GAUGE
document.getElementById("needle").style.transform =
`rotate(${angle}deg)`;

document.getElementById("gaugeText").innerText = label;
document.getElementById("gaugeText").style.color = color;

// CHART
createChart(aqi, c);
}

function createChart(aqi,c){

const ctx = document.getElementById("chart").getContext("2d");

if(chart) chart.destroy();

chart = new Chart(ctx,{
type:"bar",
data:{
labels:["AQI","PM2.5","PM10","CO","NO2","SO2","O3"],
datasets:[{
data:[
aqi,
c.pm2_5,
c.pm10,
c.co,
c.no2,
c.so2,
c.o3
],
backgroundColor:[
"#2ecc71","#f1c40f","#e74c3c",
"#3498db","#9b59b6","#8e44ad","#1abc9c"
]
}]
},
options:{
responsive:true
}
});
}
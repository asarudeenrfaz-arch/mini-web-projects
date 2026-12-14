// Uses Open-Meteo (free, no API key needed)
const codes = {0:"Clear sky",1:"Mostly clear",2:"Partly cloudy",3:"Overcast",45:"Fog",48:"Fog",
  51:"Light drizzle",53:"Drizzle",55:"Heavy drizzle",61:"Light rain",63:"Rain",65:"Heavy rain",
  71:"Light snow",73:"Snow",75:"Heavy snow",80:"Rain showers",81:"Rain showers",82:"Violent showers",
  95:"Thunderstorm",96:"Thunderstorm with hail",99:"Thunderstorm with hail"};
const $ = id => document.getElementById(id);

$("form").onsubmit = async e => {
  e.preventDefault();
  $("msg").textContent = "Loading...";
  try {
    const g = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent($("city").value)}&count=1`).then(r => r.json());
    if (!g.results) throw new Error("City not found. Check the spelling and try again.");
    const { latitude, longitude, name, country } = g.results[0];
    const w = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
      `&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`).then(r => r.json());
    const c = w.current;
    $("place").textContent = `${name}, ${country}`;
    $("temp").textContent = `${Math.round(c.temperature_2m)}°C`;
    $("desc").textContent = codes[c.weather_code] || "Unknown";
    $("extra").textContent = `Humidity ${c.relative_humidity_2m}% · Wind ${c.wind_speed_10m} km/h`;
    $("now").hidden = false; $("msg").textContent = "";
    $("days").innerHTML = w.daily.time.slice(0, 5).map((d, i) => `
      <div class="day"><b>${new Date(d).toLocaleDateString("en", { weekday: "short" })}</b><br>
      ${codes[w.daily.weather_code[i]] || ""}<br>
      ${Math.round(w.daily.temperature_2m_max[i])}° / ${Math.round(w.daily.temperature_2m_min[i])}°</div>`).join("");
  } catch (err) {
    $("msg").textContent = err.message || "Something went wrong. Check your internet and try again.";
  }
};

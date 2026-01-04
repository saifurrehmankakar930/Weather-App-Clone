const apiKey = "489b9e13be654c8992b80415260301";

const form = document.querySelector("#form");
const input = document.querySelector("#input");
const result = document.querySelector("#result");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const city = input.value.trim();
  if (!city) return;

  result.innerHTML = "Loading...";

  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}`
    );

    const data = await response.json();

    if (data.error) {
      result.innerHTML = data.error.message;
      return;
    }

    result.innerHTML = `
      <h2>${data.location.name}, ${data.location.country}</h2>
      <img src="https:${data.current.condition.icon}">
      <p>Temp: ${data.current.temp_c} °C</p>
      <p>${data.current.condition.text}</p>
    `;
  } catch (err) {
    result.innerHTML = "Network error";
  }
});



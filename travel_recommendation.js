// travel_recommendation.js

const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const searchInput = document.getElementById('searchInput');
const resultContainer = document.getElementById('resultContainer'); // create a div with this ID in HTML

// Task 6: Fetch data from JSON file
async function fetchTravelData() {
  try {
    const response = await fetch('travel_recommendation_api.json');
    const data = await response.json();
    console.log("Fetched travel data:", data); // check in console
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

// Task 7: Handle search
async function handleSearch() {
  const keyword = searchInput.value.trim().toLowerCase();
  if (!keyword) {
    resultContainer.innerHTML = `<p>Please enter a search keyword.</p>`;
    return;
  }

  const data = await fetchTravelData();
  let results = [];

  // Search for beaches
  if (keyword.includes("beach") || keyword.includes("beaches")) {
    results = data.beaches;
  }
  // Search for temples
  else if (keyword.includes("temple") || keyword.includes("temples")) {
    results = data.temples;
  }
  // Search for countries
  else {
    // Try matching country name
    const country = data.countries.find(
      (c) => c.name.toLowerCase() === keyword
    );
    if (country) results = country.cities;
  }

  // Task 8: Display recommendations
  if (results.length > 0) {
    displayResults(results);
  } else {
    resultContainer.innerHTML = `<p>No matching results found for "${keyword}".</p>`;
  }
}

// Task 9: Clear button logic
function clearResults() {
  searchInput.value = "";
  resultContainer.innerHTML = "";
}

// Display results in HTML
function displayResults(places) {
  resultContainer.innerHTML = places
    .map(
      (place) => `
    <div class="result-card">
      <img src="${place.imageUrl}" alt="${place.name}" class="result-img">
      <h3>${place.name}</h3>
      <p>${place.description}</p>
      ${place.name.includes("Brazil") ? `<p><b>Current time:</b> ${getCountryTime('America/Sao_Paulo')}</p>` : ""}
      ${place.name.includes("Japan") ? `<p><b>Current time:</b> ${getCountryTime('Asia/Tokyo')}</p>` : ""}
      ${place.name.includes("Australia") ? `<p><b>Current time:</b> ${getCountryTime('Australia/Sydney')}</p>` : ""}
    </div>`
    )
    .join("");
}

// Task 10 (optional): Show time in that country
function getCountryTime(timeZone) {
  const options = {
    timeZone,
    hour12: true,
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  };
  return new Date().toLocaleTimeString('en-US', options);
}

// Event listeners
searchBtn.addEventListener('click', handleSearch);
clearBtn.addEventListener('click', clearResults);

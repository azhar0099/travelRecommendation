// Show/Hide pages
function showPage(pageId) {
    document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");
  }
  
  // Fetch JSON and search
  async function search() {
    const input = document.getElementById("searchInput").value.trim().toLowerCase();
    if (!input) return;
  
    const res = await fetch("travel_recommendation_api.json");
    const data = await res.json();
  
    let results = [];
  
    if (input.includes("beach")) {
      results = data.beaches;
    } else if (input.includes("temple")) {
      results = data.temples;
    } else {
      // Match country names
      const country = data.countries.find((c) => c.name.toLowerCase().includes(input));
      if (country) results = country.cities;
    }
  
    displayResults(results, input);
  }
  
  // Display results + local time
  function displayResults(list, keyword) {
    const container = document.getElementById("results");
    container.innerHTML = "";
  
    if (!list || list.length === 0) {
      container.innerHTML = "<p>No results found.</p>";
      return;
    }
  
    list.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add("result-card");
  
      const timeZone = getTimeZone(item.name);
      const localTime = getLocalTime(timeZone);
  
      card.innerHTML = `
        <img src="${item.imageUrl}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <p class="time-info">🕒 Local Time: ${localTime}</p>
      `;
      container.appendChild(card);
    });
  }
  
  // Clear results
  function clearResults() {
    document.getElementById("searchInput").value = "";
    document.getElementById("results").innerHTML = "";
  }
  
  // Map common cities/countries → time zones
  function getTimeZone(name) {
    name = name.toLowerCase();
    if (name.includes("tokyo")) return "Asia/Tokyo";
    if (name.includes("kyoto")) return "Asia/Tokyo";
    if (name.includes("australia") || name.includes("sydney"))
      return "Australia/Sydney";
    if (name.includes("melbourne")) return "Australia/Melbourne";
    if (name.includes("brazil") || name.includes("rio") || name.includes("são paulo"))
      return "America/Sao_Paulo";
    if (name.includes("cambodia")) return "Asia/Phnom_Penh";
    if (name.includes("india") || name.includes("taj"))
      return "Asia/Kolkata";
    if (name.includes("bora bora") || name.includes("french polynesia"))
      return "Pacific/Tahiti";
    return "UTC"; // fallback
  }
  
  // Get formatted time string
  function getLocalTime(timeZone) {
    const options = {
      timeZone,
      hour12: true,
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    };
    return new Date().toLocaleTimeString("en-US", options);
  }
  
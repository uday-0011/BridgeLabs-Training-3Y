const BASE_URL = "http://localhost:3004";

async function loadDashboard() {
  const endpoints = [
    { key: "users", url: BASE_URL + "/users" },
    { key: "orders", url: BASE_URL + "/orders" },
    { key: "products", url: BASE_URL + "/products" }
  ];

  // Promise.all starts all three fetch requests concurrently.
  const results = await Promise.all(endpoints.map(async function (endpoint) {
    try {
      const response = await fetch(endpoint.url);
      if (!response.ok) throw new Error("Request failed");
      const data = await response.json();
      return { key: endpoint.key, count: data.length, ok: true };
    } catch (error) {
      return { key: endpoint.key, count: "Unavailable", ok: false };
    }
  }));

  let anyFailed = false;
  results.forEach(function (result) {
    const element = document.getElementById(result.key);
    element.textContent = result.count;
    element.classList.remove("skeleton");
    if (!result.ok) anyFailed = true;
  });

  if (anyFailed) {
    document.getElementById("warning").textContent = "Some data could not be loaded.";
  }
}

loadDashboard().catch(function () {
  document.getElementById("warning").textContent = "Some data could not be loaded.";
});

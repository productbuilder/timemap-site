const API_URL =
  "https://raw.githubusercontent.com/productbuilder/timemap-data/refs/heads/main/collection.json";

async function getCollection() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch collection");
  }

  const data = await response.json();
  return data;
}

// Example usage
getCollection().then(data => {
  console.log("Collection:", data);
});
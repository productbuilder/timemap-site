const API_URL =
  "https://raw.githubusercontent.com/productbuilder/timemap-data/refs/heads/main/collection.json";

class TimemapAPI {
  static async request() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("API request failed");
    return res.json();
  }

  static async get(endpoint) {
    const data = await this.request();

    switch (endpoint) {
      case "/collection":
        return data;

      default:
        throw new Error("Unknown endpoint");
    }
  }
}

// usage
const collection = await TimemapAPI.get("/collection");

console.log(collection);
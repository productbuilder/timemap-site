const TimemapAPI = {
  url: "https://raw.githubusercontent.com/productbuilder/timemap-data/refs/heads/main/collection.json",

  async getAll() {
    const res = await fetch(this.url);
    return res.json();
  },

  async getById(id) {
    const data = await this.getAll();
    return data.find(item => item.id === id);
  },

  async search(query) {
    const data = await this.getAll();
    return data.filter(item =>
      JSON.stringify(item).toLowerCase().includes(query.toLowerCase())
    );
  }
};

// usage
const items = await TimemapAPI.getAll();
console.log(items);

const item = await TimemapAPI.getById(3);
console.log(item);

class Store {
  constructor() {
    this.data = new Map();
  }

  set(key, value) {
    this.data.set(key, value);
    return 'OK';
  }

  get(key) {
    return this.data.get(key) || null;
  }

  del(key) {
    const existed = this.data.delete(key);
    return existed ? 1 : 0;
  }
}

module.exports = new Store();

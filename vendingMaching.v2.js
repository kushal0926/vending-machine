// product class
class Product {
  constructor(id, name, price, quantity = 1) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }
}

// inventory class
class Inventory {
  constructor() {
    this.products = new Map();
  }

  addProduct(product) {
    if (this.products.has(product.id)) {
      this.products.get(product.id).quantity += product.quantity;
    } else {
      this.products.set(product.id, product);
    }
  }

  getProduct(id) {
    return this.products.get(id);
  }

  removeProduct(id) {
    const product = this.products.get(id);

    if (!product || product.quantity === 0) {
      return false;
    }

    product.quantity -= 1;

    if (product.quantity === 0) {
      this.products.delete(id);
    }

    return true;
  }

  listProducts() {
    return [...this.products.values()];
  }
}

// payment class
class Payment {
  constructor() {
    this.balance = 0;
    this.denoms = [1000, 500, 100, 50, 20, 10, 5, 2, 1];
  }

  insertCash(amount) {
    if (!Number.isInteger(amount) || amount <= 0) {
      throw new Error("Invalid cash");
    }

    this.balance += amount;
  }

  returnChange(price) {
    let remaining = this.balance - price;
    const coins = [];

    for (const d of this.denoms) {
      while (remaining >= d) {
        coins.push(d);
        remaining -= d;
      }
    }

    this.balance = 0;
    return coins;
  }
}

// vending machine class
class VendingMachine {
  constructor() {
    this.inventory = new Inventory();
    this.payment = new Payment();
    this.selectedProduct = null;
  }

  restock(product) {
    this.inventory.addProduct(product);
  }

  selectProduct(id) {
    const product = this.inventory.getProduct(id);

    if (!product) {
      throw new Error("Product not found");
    }

    this.selectedProduct = product;

    return `Selected ${product.name}. Price: ${product.price}`;
  }

  insertCash(amount) {
    if (!this.selectedProduct) {
      throw new Error("Select product first");
    }

    this.payment.insertCash(amount);

    if (this.payment.balance < this.selectedProduct.price) {
      return `Insert more ${this.selectedProduct.price - this.payment.balance}`;
    }

    return this.dispense();
  }

  dispense() {
    const product = this.selectedProduct;

    const removed = this.inventory.removeProduct(product.id);

    if (!removed) {
      throw new Error("Out of stock");
    }

    const change = this.payment.returnChange(product.price);

    this.selectedProduct = null;

    return {
      product: product.name,
      change,
    };
  }
}

const vm = new VendingMachine();

vm.restock(new Product(1, "Water", 20, 5));
vm.restock(new Product(2, "Sprite", 75, 3));
vm.restock(new Product(3, "Pepsi", 80, 4));

console.log(vm.inventory.listProducts());

console.log(vm.selectProduct(2));

console.log(vm.insertCash(50));
console.log(vm.insertCash(50));

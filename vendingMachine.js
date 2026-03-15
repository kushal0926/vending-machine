//  makiing a vending machin system using the oop(object oriented programming) in JavaScript

class VendingMachine {
  constructor() {
    this.denoms = [1000, 500, 100, 50, 20, 10, 5, 2, 1];

    this.products = [
      {
        id: 1,
        name: "water",
        price: 20,
      },
    ];

    this.selectedProduct = null;
    this.balance = 0;
  }

  // method
  restock(product) {
    const isOccupied = this.products.find((item) => item.id === product.id);

    if (isOccupied) {
      return {
        statement: false,
        message: "given slot is full or busy, choose another slot",
      };
    }
    this.products.push(product);

    return {
      statement: true,
      message: "product restocked successfully",
    };
  }

  selectProduct(id) {
    const product = this.products.find((item) => item.id === id);

    if (!product) {
      return {
        statement: false,
        message: "unknown product",
      };
    }

    this.selectedProduct = product;

    return {
      statement: true,
      message: "please insert the coins",
    };
  }

  insertCash(cash) {
    if (!this.selectedProduct) {
      return {
        statement: false,
        message: "please select a product first",
      };
    }

    if (!Number.isInteger(cash) || cash <= 0) {
      return {
        statement: false,
        message: "invalid cash",
      };
    }

    this.balance += cash;

    if (this.balance < this.selectedProduct.price) {
      return {
        statement: true,
        message: `insert more ${this.selectProduct.price - this.balance}`,
      };
    }

    return this.dispense(this.selectedProduct);
  }

  dispense(product) {
    this.products = this.products.filter((item) => item.id !== product.id);

    const cashToReturn = this.returnChange();

    // resetting the balance and products
    this.balance = 0;
    this.selectedProduct = null;

    return {
      statement: true,
      message: `product despensed. Change returned: ${cashToReturn.join(", ")}`,
    };
  }

  // using the change making problem algorithm (greedy algorithm)
  returnChange() {
    const coins = [];

    let remainingCash = this.balance - this.selectedProduct.price;

    for (const cash of this.denoms) {
      while (remainingCash >= cash) {
        coins.push(cash);
        remainingCash -= cash;
      }
    }

    return coins;
  }
}

const vm = new VendingMachine();

// restocking new products
vm.restock({
  id: 2,
  name: "sprite",
  price: 75,
});

vm.restock({
  id: 3,
  name: "pepsi",
  price: 80,
});

// products check
// console.log(vm.products);

const selectProduct = vm.selectProduct(2);
if (!selectProduct.statement) {
  throw new Error(selectProduct.message);
}
vm.insertCash(50);
console.log(vm.insertCash(50));

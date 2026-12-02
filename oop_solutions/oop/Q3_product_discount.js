// Q3. Product Discount System (Constructor Function + Prototype)

function Product(name, price) {
    this.name = name;
    this.price = price;
}

// Shared prototype method: all Product objects can use this method.
Product.prototype.applyDiscount = function (percent) {
    if (percent < 0 || percent > 100) {
        throw new Error("Discount must be between 0 and 100.");
    }

    return this.price - (this.price * percent / 100);
};

const products = [
    new Product("Laptop", 60000),
    new Product("Headphones", 3000),
    new Product("Keyboard", 2000)
];

const discounts = [10, 20, 15];

products.forEach((product, index) => {
    const finalPrice = product.applyDiscount(discounts[index]);
    console.log(
        `${product.name}: Original = Rs.${product.price}, Discount = ${discounts[index]}%, Final = Rs.${finalPrice}`
    );
});

// Abstraction: the caller only uses applyDiscount(percent).
// The discount calculation is hidden inside the method; the caller does not
// need to repeat or understand the calculation each time.

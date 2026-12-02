// Q2. Online Food Ordering (map + reduce + Error Handling)

const menu = [
    { name: "Pizza", price: 250 },
    { name: "Burger", price: 120 },
    { name: "Pasta", price: 180 },
    { name: "Sandwich", price: 100 }
];

function calculateBill(orderItems) {
    // Find each ordered item and create a list of its prices.
    const priceList = orderItems.map(itemName => {
        const menuItem = menu.find(item => item.name.toLowerCase() === itemName.toLowerCase());

        if (!menuItem) {
            throw new Error(`"${itemName}" is not available on the menu.`);
        }

        return menuItem.price;
    });

    return priceList.reduce((total, price) => total + price, 0);
}

try {
    const order = ["Pizza", "Burger", "Pasta"];
    console.log("Your total bill is: Rs.", calculateBill(order));

    // Try an invalid item:
    console.log("Second bill:", calculateBill(["Pizza", "Sushi"]));
} catch (error) {
    console.log("Unable to place order:", error.message);
}

// Q8. Movie Ticket Booking (Inheritance + Prototype Chain)

class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }
}

// Add a method to MovieTicket.prototype.
MovieTicket.prototype.printTicket = function () {
    console.log(
        `Movie: ${this.movieName} | Seat: ${this.seatNo} | Ticket price: Rs.${this.price}`
    );
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);
        this.convenienceFee = convenienceFee;
    }

    getTotalAmount() {
        return this.price + this.convenienceFee;
    }
}

const ticket1 = new OnlineTicket("Dune", "A10", 250, 30);
const ticket2 = new OnlineTicket("Interstellar", "B05", 300, 35);

ticket1.printTicket(); // Inherited from MovieTicket.prototype.
console.log("Total amount: Rs.", ticket1.getTotalAmount());

ticket2.printTicket();
console.log("Total amount: Rs.", ticket2.getTotalAmount());

console.log(
    "Prototype chain works:",
    MovieTicket.prototype.isPrototypeOf(OnlineTicket.prototype)
); // true

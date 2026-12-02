// Q5. Ride-Sharing Application

class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle, vehicleNumber) {
        super(name, rating);
        this.vehicle = vehicle;
        this.vehicleNumber = vehicleNumber;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance === null || this.distance === "") {
            throw new Error("Trip distance must be provided.");
        }

        if (typeof this.distance !== "number" || !Number.isFinite(this.distance) || this.distance < 0) {
            throw new Error("Trip distance must be a valid non-negative number.");
        }

        const baseFare = 50;
        const ratePerKm = 12;
        return baseFare + this.distance * ratePerKm;
    }
}

const rider = new User("Aman", 4.8);
const driver = new Driver("Rohit", 4.9, "Car", "UP16AB1234");

console.log(`Rider: ${rider.name}`);
console.log(`Driver: ${driver.name}, Vehicle: ${driver.vehicle} (${driver.vehicleNumber})`);

const trips = [
    new Trip("GLA University", "Mathura Junction", 12),
    new Trip("Mathura", "Vrindavan", -5),
    new Trip("Station", "Home", undefined)
];

trips.forEach(trip => {
    try {
        console.log(
            `${trip.fromLocation} to ${trip.toLocation}: Fare = Rs.${trip.calculateFare()}`
        );
    } catch (error) {
        console.log("Unable to calculate fare:", error.message);
    }
});

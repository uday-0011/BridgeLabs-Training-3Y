// Q4. Employee Inheritance + Runtime Polymorphism

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        return `${this.name} is performing general ${this.department} work.`;
    }
}

class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }

    // Overrides Employee's work() method.
    work() {
        return `${this.name} is managing a team of ${this.teamSize} in ${this.department}.`;
    }
}

const employees = [
    new Employee("Aman", "Development"),
    new Manager("Riya", "Engineering", 8),
    new Employee("Kabir", "Testing"),
    new Manager("Sara", "Sales", 5)
];

// Same method call, different behavior depending on the actual object.
employees.forEach(person => console.log(person.work()));
// This is runtime polymorphism: JavaScript selects the overridden method
// according to the object's actual class at runtime.

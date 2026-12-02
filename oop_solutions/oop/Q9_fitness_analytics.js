// Q9. Fitness App Analytics (filter + reduce + map)

class FitnessAnalytics {
    constructor(workoutData) {
        this.workoutData = workoutData;
    }

    validateData() {
        if (!Array.isArray(this.workoutData) || this.workoutData.length === 0) {
            throw new Error("Workout dataset is empty or invalid.");
        }
    }

    getActiveUsers() {
        this.validateData();
        return this.workoutData.filter(record => record.steps > 7000);
    }

    getAverageCalories() {
        this.validateData();

        const totalCalories = this.workoutData.reduce(
            (total, record) => total + record.calories,
            0
        );

        return totalCalories / this.workoutData.length;
    }

    getUserSummary() {
        this.validateData();

        return this.workoutData.map(record =>
            `${record.user} walked ${record.steps} steps and burned ${record.calories} calories.`
        );
    }
}

const workoutData = [
    { user: "A", steps: 8000, calories: 300 },
    { user: "B", steps: 12000, calories: 500 },
    { user: "C", steps: 4000, calories: 200 }
];

try {
    const analytics = new FitnessAnalytics(workoutData);

    console.log("Active users:", analytics.getActiveUsers());
    console.log("Average calories:", analytics.getAverageCalories());
    console.log("User summaries:", analytics.getUserSummary());
} catch (error) {
    console.log("Analytics error:", error.message);
}

import { Cacher } from "./cache/cache.decorator";

export class SomeService {
    private users;
    constructor() {
        this.users = [
            { id: 1, name: "Alice", email: "alice@example.com" },
            { id: 2, name: "Bob", email: "bob@example.com" }
        ];
    }

    @Cacher({duration : '10s'})
    async getAll(input:string) {
        // Simulate async operation
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("-> Simulating database fetch complete.");
                resolve(this.users);
            }, 10000);
        });
    }
}
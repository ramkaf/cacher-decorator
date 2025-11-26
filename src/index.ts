import { log } from "console";
import { SomeService } from "./service";
// import { Cacher } from "./cache/cache.decorator"; // Assuming this is imported

async function main() {
    const someService = new SomeService();

    // 1. First call: Cache Miss
    console.log("--- First Call (Cache Miss) ---");
    const startTime1 = Date.now(); // Start timer
    
    // The original 'getAll' method runs, simulating a slow operation (e.g., 500ms database fetch).
    await someService.getAll("ramin");
    
    const endTime1 = Date.now(); // End timer
    const duration1 = endTime1 - startTime1;
    console.log(`Execution Time 1: ${duration1}ms`);
    console.log("Result 1 received.");
    
    console.log("-------------------------------");

    // 2. Second call: Cache Hit
    console.log("--- Second Call (Cache Hit) ---");
    const startTime2 = Date.now(); // Start timer

    // The result is immediately returned from the cache, skipping the 500ms delay.
    await someService.getAll("ramin")

    const endTime2 = Date.now(); // End timer
    const duration2 = endTime2 - startTime2;
    console.log(`Execution Time 2: ${duration2}ms`);
    console.log("Result 2 received (from cache).");
    console.log("-------------------------------");
}

main();
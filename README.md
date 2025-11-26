@Cacher - Asynchronous Method Caching DecoratorA robust and simple TypeScript method decorator designed to prevent redundant executions of asynchronous methods by caching their results based on input arguments and class context.✨ FeaturesAutomatic Caching: Automatically stores the return value of an async method on the first execution.Input Hashing: Generates a unique cache key based on the method name, class name, and all input arguments.Time-To-Live (TTL) Support: Configurable cache expiry using a human-readable string format (e.g., '1h', '1d').2Framework Agnostic: Can be used in any Node.js/TypeScript environment (e.g., Express, NestJS, plain classes).🛠️ Installation and SetupAssuming you have reflect-metadata installed and configured for TypeScript decorators:Bashnpm install reflect-metadata # If not already installed
(Note: You would typically publish your caching logic as a package, but for this example, we assume local files.)💡 Usage ExampleApply the @Cacher decorator to any async class method.TypeScriptimport { Cacher } from "./cache/cache.decorator"; // Your decorator file

export class DataService {
    // ... setup code ...

    /**
     * This method will execute only once per call until the cache expires.
     * TTL is set to 5 minutes.
     */
    @Cacher({ ttl: '5m' }) 
    async getUsers(region: string, limit: number) {
        // Simulates a slow, expensive operation
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log(`[SLOW]: Fetching users for ${region} with limit ${limit}`);
                resolve([{ id: 1, name: "Data" }]);
            }, 500);
        });
    }
}
⏳ Supported TTL FormatsThe ttl option accepts numbers (in milliseconds) or a string followed by a time unit:FormatExampleDescriptionSeconds'5s'5 secondsMinutes'30m'30 minutesHours'1h'1 hourDays'1d'1 dayWeeks'2w'2 weeksMilliseconds6000060,000 milliseconds (1 minute)🔍 How It Works (Conceptual Flow)Method Call: service.getUsers("EU", 10) is called.Key Generation: @Cacher intercepts the call and generates a unique key (e.g., DataService:getUsers:{"EU",10}).Cache Check: It checks the internal cache for this key.Cache Hit (Valid): Returns the stored result immediately. Original function is skipped.Cache Miss (or Expired): Calls the original getUsers function.Execution & Storage: Once the original function resolves, the result is stored in the cache with the defined TTL, and then the result is returned to the caller.# cacher-decorator
# cacher-decorator
